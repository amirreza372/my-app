// components/CurrentWeather.tsx
export default function CurrentWeather() {
  const weather = {
    city: "تهران",
    country: "ایران",
    temp: 24,
    condition: "آفتابی",
    icon: "☀️",
    high: 28,
    low: 17,
    humidity: 35,
    wind: 12,
    feelsLike: 23,
    pressure: 1013,
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500/20 via-blue-600/20 to-indigo-600/20 border border-sky-400/30 backdrop-blur-xl p-6 sm:p-8">
      {/* افکت پس‌زمینه */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-sky-400/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="relative">
        {/* هدر کارت */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{weather.city}</h2>
            <p className="text-sm text-slate-300">{weather.country}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-xs font-medium">
            به‌روزرسانی: الان
          </span>
        </div>

        {/* دمای اصلی */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-7xl sm:text-8xl font-black bg-gradient-to-b from-white to-sky-200 bg-clip-text text-transparent">
            {weather.temp}°
          </div>
          <div className="text-center">
            <div className="text-7xl sm:text-8xl animate-float">{weather.icon}</div>
            <p className="text-lg font-medium text-sky-200 mt-2">{weather.condition}</p>
          </div>
        </div>

        {/* جزئیات */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "دمای بیشینه", value: `${weather.high}°`, icon: "🔺" },
            { label: "دمای کمینه", value: `${weather.low}°`, icon: "🔻" },
            { label: "رطوبت", value: `${weather.humidity}%`, icon: "💧" },
            { label: "سرعت باد", value: `${weather.wind} km/h`, icon: "🌬️" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-slate-800/50 border border-slate-700/50 p-3 text-center"
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="text-sm font-bold text-white mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}