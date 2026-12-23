// src/components/CityCard.tsx
"use client";

import { type City } from "@/lib/cities";
import WeatherIcon from "./WeatherIcon";

interface Props {
  city: City;
  onSelect: (city: City) => void;
  active?: boolean;
}

export default function CityCard({ city, onSelect, active }: Props) {
  return (
    <button
      onClick={() => onSelect(city)}
      className={`shine-card group text-right w-full rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sky-500/10 ${
        active
          ? "border-sky-400/60 bg-sky-500/10"
          : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-sky-400/40"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-medium text-slate-100 group-hover:text-white transition">{city.name}</h4>
          <p className="text-xs text-slate-500 mt-0.5" dir="ltr">{city.nameEn}</p>
        </div>
        <div className="text-sky-300/80 group-hover:text-sky-300 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6">
          <WeatherIcon condition={city.condition} className="w-8 h-8" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-light text-white tabular-nums">{city.temp}°</span>
        <span className="text-xs text-slate-500 group-hover:text-slate-300 transition">{city.conditionText}</span>
      </div>
    </button>
  );
}