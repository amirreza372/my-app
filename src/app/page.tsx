// app/page.tsx
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CurrentWeather from "@/components/CurrentWeather";
import Forecast from "@/components/Forecast";
import CityCard from "@/components/CityCard";
import Footer from "@/components/Footer";

const iranCities = [
  { name: "تهران", country: "ایران", temp: 24, icon: "☀️", condition: "آفتابی" },
  { name: "مشهد", country: "ایران", temp: 22, icon: "⛅", condition: "نیمه‌ابری" },
  { name: "اصفهان", country: "ایران", temp: 26, icon: "☀️", condition: "آفتابی" },
  { name: "شیراز", country: "ایران", temp: 27, icon: "🌤️", condition: "کمی ابری" },
  { name: "تبریز", country: "ایران", temp: 18, icon: "🌧️", condition: "بارانی" },
  { name: "اهواز", country: "ایران", temp: 32, icon: "☀️", condition: "داغ" },
  { name: "رشت", country: "ایران", temp: 19, icon: "🌧️", condition: "بارانی" },
  { name: "کرمان", country: "ایران", temp: 28, icon: "☀️", condition: "آفتابی" },
];

const worldCities = [
  { name: "لندن", country: "بریتانیا", temp: 14, icon: "🌧️", condition: "بارانی" },
  { name: "پاریس", country: "فرانسه", temp: 16, icon: "⛅", condition: "نیمه‌ابری" },
  { name: "نیویورک", country: "آمریکا", temp: 12, icon: "🌤️", condition: "کمی ابری" },
  { name: "توکیو", country: "ژاپن", temp: 20, icon: "☀️", condition: "آفتابی" },
  { name: "دبی", country: "امارات", temp: 34, icon: "☀️", condition: "آفتابی" },
  { name: "مسکو", country: "روسیه", temp: 5, icon: "❄️", condition: "برفی" },
  { name: "سیدنی", country: "استرالیا", temp: 22, icon: "🌤️", condition: "کمی ابری" },
  { name: "استانبول", country: "ترکیه", temp: 18, icon: "⛅", condition: "نیمه‌ابری" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* افکت‌های پس‌زمینه */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl" />
        <div className="absolute top-40 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
              <span className="bg-gradient-to-l from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                پیش‌بینی هوا در یک نگاه
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              اطلاعات لحظه‌ای و پیش‌بینی دقیق آب و هوا برای شهرهای ایران و سراسر
              جهان — ساده، سریع و هوشمند
            </p>
          </div>

          <SearchBar />
        </div>
      </section>

      {/* محتوای اصلی */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-12">
        {/* آب و هوای فعلی */}
        <CurrentWeather />

        {/* پیش‌بینی هفتگی */}
        <Forecast />

        {/* شهرهای ایران */}
        <section id="iran-cities">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🇮🇷</span>
              شهرهای ایران
            </h3>
            <a
              href="#"
              className="text-sm text-sky-400 hover:text-sky-300 transition"
            >
              مشاهده همه →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {iranCities.map((city) => (
              <CityCard key={city.name} {...city} isIranian />
            ))}
          </div>
        </section>

        {/* شهرهای جهان */}
        <section id="world-cities">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              شهرهای جهان
            </h3>
            <a
              href="#"
              className="text-sm text-sky-400 hover:text-sky-300 transition"
            >
              مشاهده همه →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {worldCities.map((city) => (
              <CityCard key={city.name} {...city} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}