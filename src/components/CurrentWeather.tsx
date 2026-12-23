// src/components/CurrentWeather.tsx
"use client";

import { useEffect, useState } from "react";
import { type City } from "@/lib/cities";
import { type OfficialWeather, codeToCondition } from "@/lib/weatherApi";
import WeatherIcon from "./WeatherIcon";

interface Props {
  city: City;
  official: OfficialWeather | null;
}

function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const from = value;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return value;
}

export default function CurrentWeather({ city, official }: Props) {
  const temp = official?.temp ?? city.temp;
  const feelsLike = official?.feelsLike ?? city.feelsLike;
  const humidity = official?.humidity ?? city.humidity;
  const wind = official?.wind ?? city.wind;
  const pressure = official?.pressure ?? city.pressure;

  const { condition, text } = official
    ? codeToCondition(official.code)
    : { condition: city.condition, text: city.conditionText };

  const high = official?.daily?.[0]?.max ?? city.high;
  const low = official?.daily?.[0]?.min ?? city.low;

  const animatedTemp = useCountUp(temp);

  const stats = [
    { label: "دمای محسوس", value: `${feelsLike}°` },
    { label: "رطوبت", value: `${humidity}%` },
    { label: "باد", value: `${wind} km/h` },
    { label: "فشار هوا", value: `${pressure} hPa` },
  ];

  return (
    <div
      key={city.id}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08]
       to-white/[0.02] backdrop-blur-xl p-8 anim-scale-in shine-card"style={{ animation: "cityEnter 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none anim-glow" />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-slate-400">
            {city.isIran ? "ایران" : city.country}
          </span>
          <h2 className="text-3xl font-bold text-white mb-1 mt-2">{city.name}</h2>
          <p className="text-slate-400 text-sm">{text}</p>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-6xl font-light text-white leading-none tabular-nums">
              {animatedTemp}°
            </span>
            <div className="text-sm text-slate-400 pb-2">
              <span>بیشینه {high}°</span>
              <span className="mx-2 text-slate-600">·</span>
              <span>کمینه {low}°</span>
            </div>
          </div>
        </div>

        <div className="text-sky-300/90 anim-float-icon">
          <WeatherIcon condition={condition} className="w-24 h-24" />
        </div>
      </div>

      <div className="relative mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 stagger">
        {stats.map((s) => (
          <div key={s.label} className="hover:scale-105 transition-transform duration-300">
            <p className="text-xs text-slate-500 mb-1">{s.label}</p>
            <p className="text-lg font-medium text-slate-100">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}