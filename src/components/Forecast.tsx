// components/Forecast.tsx
export default function Forecast() {
  const days = [
    { day: "امروز", icon: "☀️", high: 28, low: 17, condition: "آفتابی" },
    { day: "دوشنبه", icon: "⛅", high: 26, low: 16, condition: "نیمه‌ابری" },
    { day: "سه‌شنبه", icon: "🌧️", high: 22, low: 14, condition: "بارانی" },
    { day: "چهارشنبه", icon: "⛈️", high: 20, low: 13, condition: "رعدوبرق" },
    { day: "پنجشنبه", icon: "🌤️", high: 25, low: 15, condition: "کمی ابری" },
    { day: "جمعه", icon: "☀️", high: 27, low: 16, condition: "آفتابی" },
    { day: "شنبه", icon: "⛅", high: 26, low: 17, condition: "نیمه‌ابری" },
  ];

  return (
    <section id="forecast" className="mt-12">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-2xl">📅</span>
          پیش‌بینی هفت روز آینده
        </h3>
        <span className="text-xs text-slate-400">تهران</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {days.map((d) => (
          <div
            key={d.day}
            className="rounded-2xl bg-slate-800/60 border border-slate-700/50 p-4 text-center hover:bg-slate-700/60 hover:border-sky-500/40 transition-all hover:-translate-y-1"
          >
            <p className="text-sm font-medium text-slate-300 mb-2">{d.day}</p>
            <div className="text-3xl mb-2">{d.icon}</div>
            <p className="text-xs text-slate-400 mb-2">{d.condition}</p>
            <div className="flex items-center justify-center gap-2 text-sm">
              <span className="font-bold text-white">{d.high}°</span>
              <span className="text-slate-500">{d.low}°</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}