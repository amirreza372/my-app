// src/components/ForecastChart.tsx
"use client";

import { type DailyForecast, codeToCondition } from "@/lib/weatherApi";
import WeatherIcon from "./WeatherIcon";

interface Props {
  daily: DailyForecast[];
  cityName?: string;
}

export default function ForecastChart({ daily, cityName }: Props) {
  if (!daily || daily.length === 0) return null;

  const W = 640;
  const H = 200;
  const padX = 28;
  const padY = 32;

  const temps = daily.flatMap((d) => [d.max, d.min]);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const range = Math.max(maxT - minT, 1);

  const x = (i: number) => padX + (i * (W - padX * 2)) / (daily.length - 1);
  const y = (t: number) => padY + ((maxT - t) / range) * (H - padY * 2);

  const maxPath = daily.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d.max)}`).join(" ");
  const minPath = daily.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d.min)}`).join(" ");

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 anim-scale-in shine-card">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-medium text-white">
          پیش‌بینی هفت روز آینده
          {cityName && <span className="text-sky-300/80 text-sm mr-2">— {cityName}</span>}
        </h3>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-sky-400 rounded" /> بیشینه
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-indigo-400 rounded" /> کمینه
          </span>
        </div>
      </div>

      <div className="relative">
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
            d={maxPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1200, strokeDashoffset: 1200, animation: "dashDraw 1.6s ease forwards" }}
          />
          <path
            d={minPath}
            fill="none"
            stroke="#818cf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1200, strokeDashoffset: 1200, animation: "dashDraw 1.6s 0.25s ease forwards" }}
          />

          {daily.map((d, i) => (
            <g key={d.date} style={{ opacity: 0, animation: `dotPop 0.5s ${0.4 + i * 0.08}s ease forwards` }}>
              <circle cx={x(i)} cy={y(d.max)} r="4" fill="#38bdf8" />
              <circle cx={x(i)} cy={y(d.min)} r="4" fill="#818cf8" />
              <text
                x={x(i)} y={y(d.max) - 10} textAnchor="middle"
                style={{ fontSize: 11, fontWeight: 600 }} className="fill-sky-300"
              >
                {d.max}°
              </text>
              <text
                x={x(i)} y={y(d.min) + 18} textAnchor="middle"
                style={{ fontSize: 11, fontWeight: 600 }} className="fill-indigo-300"
              >
                {d.min}°
              </text>
            </g>
          ))}
        </svg>

        <div className="grid mt-1" style={{ gridTemplateColumns: `repeat(${daily.length}, minmax(0, 1fr))` }}>
          {daily.map((d, i) => {
            const { condition, text } = codeToCondition(d.code);
            return (
              <div
                key={d.date}
                className="text-center transition-transform duration-300 hover:scale-110"
                style={{ opacity: 0, animation: `fadeUp 0.5s ${0.5 + i * 0.06}s ease forwards` }}
              >
                <div className="text-sky-300/80 flex justify-center mb-1">
                  <WeatherIcon condition={condition} className="w-5 h-5" />
                </div>
                <p className="text-[11px] text-slate-400">{d.dayLabel}</p>
                <p className="text-[10px] text-slate-500 hidden sm:block">{text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-white/10">
        <p className="text-xs text-slate-500 mb-3">میانگین رطوبت روزانه (%)</p>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${daily.length}, minmax(0, 1fr))` }}>
          {daily.map((d, i) => (
            <div key={d.date} className="flex flex-col items-center gap-1">
              <div className="h-16 w-full flex items-end justify-center">
                <div
                  className="w-2.5 rounded-full bg-gradient-to-t from-sky-500/60 to-sky-300 origin-bottom transition-all duration-700"
                  style={{
                    height: `${Math.max(d.humidity, 8)}%`,
                    animation: `barGrow 0.7s ${0.6 + i * 0.07}s cubic-bezier(0.22, 1, 0.36, 1) both`,
                  }}
                />
              </div>
              <span className="text-[10px] text-slate-400">{d.humidity}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}