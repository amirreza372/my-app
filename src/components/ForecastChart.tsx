// src/components/ForecastChart.tsx
"use client";

import { useMemo, useState } from "react";
import { type DailyForecast, type HourlyPoint, codeToCondition } from "@/lib/weatherApi";
import WeatherIcon from "./WeatherIcon";

interface Props {
  daily: DailyForecast[];
  hourly: HourlyPoint[];
  cityName?: string;
}

export default function ForecastChart({ daily, hourly, cityName }: Props) {
  // روز انتخاب‌شده؛ پیش‌فرض: امروز (index 0)
  const [selectedDay, setSelectedDay] = useState(0);

  if (!daily || daily.length === 0) return null;

  // اگر امروز انتخاب شده باشد، داده‌های ساعتی همان روز را نشان بده
  const selectedDate = daily[selectedDay]?.date;

  const hourlyForDay = useMemo(() => {
    if (!selectedDate) return [];
    // فقط ۲۴ ساعتِ روزِ انتخاب‌شده
    return hourly.filter((h) => h.time.startsWith(selectedDate));
  }, [hourly, selectedDate]);

  // نمودار: برای امروز/فردا اگر داده ساعتی هست از ساعتی استفاده کن،
  // وگرنه فقط نقطه‌های daily (بیشینه/کمینه) را نمایش بده
  const hasHourly = hourlyForDay.length >= 4;

  // ساخت نقاط نمودار
  const points = useMemo(() => {
    if (hasHourly) {
      // هر ۲ ساعت یک نقطه برای خوانایی
      return hourlyForDay
        .filter((_, i) => i % 2 === 0)
        .map((h) => ({
          label: h.hourLabel,
          value: h.temp,
          code: h.code,
          humidity: h.humidity,
        }));
    }
    // روزهای دور: دو نقطه (بیشینه و کمینه) یا یک نقطه
    const d = daily[selectedDay];
    return [
      { label: "کمینه", value: d.min, code: d.code, humidity: d.humidity },
      { label: "بیشینه", value: d.max, code: d.code, humidity: d.humidity },
    ];
  }, [hasHourly, hourlyForDay, daily, selectedDay]);

  const W = 640;
  const H = 200;
  const padX = 28;
  const padY = 32;

  const values = points.map((p) => p.value);
  const minT = Math.min(...values);
  const maxT = Math.max(...values);
  const range = Math.max(maxT - minT, 1);

  const x = (i: number) =>
    points.length > 1
      ? padX + (i * (W - padX * 2)) / (points.length - 1)
      : W / 2;
  const y = (t: number) => padY + ((maxT - t) / range) * (H - padY * 2);

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(p.value)}`)
    .join(" ");

  const selected = daily[selectedDay];
  const selectedCond = codeToCondition(selected.code);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 anim-scale-in shine-card">
      {/* هدر */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-medium text-white">
          پیش‌بینی هفت روز آینده
          {cityName && <span className="text-sky-300/80 text-sm mr-2">— {cityName}</span>}
        </h3>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-sky-400" />
          {hasHourly ? "ساعتی" : "روزانه"}
        </div>
      </div>

      {/* تب‌های روز هفته */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-4">
        {daily.map((d, i) => {
          const cond = codeToCondition(d.code);
          const active = i === selectedDay;
          return (
            <button
              key={d.date}
              onClick={() => setSelectedDay(i)}
              className={`flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-xl border transition-all duration-200 ${
                active
                  ? "border-sky-400/60 bg-sky-500/15 text-white"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200"
              }`}
            >
              <span className="text-[11px] font-medium">{d.dayLabel}</span>
              <WeatherIcon condition={cond.condition} className="w-4 h-4" />
              <span className="text-[11px] tabular-nums">{d.max}°</span>
            </button>
          );
        })}
      </div>

      {/* نمودار */}
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-500">
            {hasHourly ? "دما بر اساس ساعت (امروز)" : "بیشینه و کمینه روز"}
          </span>
          <span className="text-xs text-slate-400">
            {selected.dayLabel} — {selectedCond.text}
          </span>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          {[0, 0.5, 1].map((p, i) => (
            <line
              key={i}
              x1={padX}
              x2={W - padX}
              y1={padY + p * (H - padY * 2)}
              y2={padY + p * (H - padY * 2)}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}

          <path
            d={linePath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 1200,
              strokeDashoffset: 1200,
              animation: "dashDraw 1.2s ease forwards",
            }}
          />

          {points.map((p, i) => (
            <g
              key={`${p.label}-${i}`}
              style={{ opacity: 0, animation: `dotPop 0.4s ${0.2 + i * 0.05}s ease forwards` }}
            >
              <circle cx={x(i)} cy={y(p.value)} r="4" fill="#38bdf8" />
              <text
                x={x(i)}
                y={y(p.value) - 10}
                textAnchor="middle"
                style={{ fontSize: 11, fontWeight: 600 }}
                className="fill-sky-300"
              >
                {p.value}°
              </text>
            </g>
          ))}
        </svg>

        {/* برچسب‌های زیر نمودار: ساعت یا روز */}
        <div
          className="grid mt-1"
          style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}
        >
          {points.map((p, i) => (
            <div key={i} className="text-center">
              <p className="text-[11px] text-slate-400">{p.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* خلاصه روز انتخاب‌شده */}
      <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-slate-500 mb-1">بیشینه</p>
          <p className="text-lg font-medium text-sky-300">{selected.max}°</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">کمینه</p>
          <p className="text-lg font-medium text-indigo-300">{selected.min}°</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">رطوبت</p>
          <p className="text-lg font-medium text-slate-100">{selected.humidity}%</p>
        </div>
      </div>
    </div>
  );
}