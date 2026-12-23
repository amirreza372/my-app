// components/CurrentWeather.tsx
import { type City } from "@/lib/cities";
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeather({ city }: { city: City }) {
  const stats = [
    { label: "دمای محسوس", value: `${city.feelsLike}°` },
    { label: "رطوبت", value: `${city.humidity}%` },
    { label: "باد", value: `${city.wind} km/h` },
    { label: "فشار", value: `${city.pressure} hPa` },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl p-8">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
            {city.isIran ? "ایران" : city.country}
          </p>
          <h2 className="text-3xl font-bold text-white mb-1">{city.name}</h2>
          <p className="text-slate-400 text-sm">{city.conditionText}</p>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-6xl font-light text-white leading-none">
              {city.temp}°
            </span>
            <div className="text-sm text-slate-400 pb-2">
              <span>بیشینه {city.high}°</span>
              <span className="mx-2 text-slate-600">·</span>
              <span>کمینه {city.low}°</span>
            </div>
          </div>
        </div>

        <div className="text-sky-300/90">
          <WeatherIcon condition={city.condition} className="w-24 h-24" />
        </div>
      </div>

      <div className="relative mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-xs text-slate-500 mb-1">{s.label}</p>
            <p className="text-lg font-medium text-slate-100">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}