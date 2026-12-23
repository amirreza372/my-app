// components/CityCard.tsx
"use client";

import { type City } from "@/lib/cities";
import WeatherIcon from "./WeatherIcon";

interface Props {
  city: City;
  onSelect: (city: City) => void;
}

export default function CityCard({ city, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(city)}
      className="group text-right w-full rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-sky-400/30 p-5 transition-all hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-medium text-slate-100">{city.name}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{city.country}</p>
        </div>
        <div className="text-sky-300/80 group-hover:text-sky-300 transition">
          <WeatherIcon condition={city.condition} className="w-8 h-8" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-light text-white">{city.temp}°</span>
        <span className="text-xs text-slate-500">{city.conditionText}</span>
      </div>
    </button>
  );
}