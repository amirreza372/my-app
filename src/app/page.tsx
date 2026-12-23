// src/app/page.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CurrentWeather from "@/components/CurrentWeather";
import ForecastChart from "@/components/ForecastChart";
import CityCard from "@/components/CityCard";
import WeatherEffects from "@/components/WeatherEffects";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CITIES, type City } from "@/lib/cities";
import { fetchOfficialWeather, type OfficialWeather, codeToCondition } from "@/lib/weatherApi";

export default function HomePage() {
  const [selected, setSelected] = useState<City>(
    CITIES.find((c) => c.id === "tehran")!
  );
  const [official, setOfficial] = useState<OfficialWeather | null>(null);
  const [loading, setLoading] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const forecastRef = useRef<HTMLElement>(null);

  // وضعیت فعلی هوا برای پس‌زمینه
  const currentCondition = official
    ? codeToCondition(official.code).condition
    : selected.condition;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setOfficial(null);

    fetchOfficialWeather(selected.lat, selected.lon).then((data) => {
      if (!cancelled) {
        setOfficial(data);
        setLoading(false);
        setTransitionKey((k) => k + 1);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selected]);

  const handleSelect = (city: City) => {
    if (city.id === selected.id) return;
    setSelected(city);
    setTimeout(() => {
      forecastRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const iranCities = CITIES.filter((c) => c.isIran);
  const worldCities = CITIES.filter((c) => !c.isIran);

  // Scroll reveal برای بخش‌ها
  const iranSection = useScrollReveal<HTMLElement>();
  const worldSection = useScrollReveal<HTMLElement>();

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* پس‌زمینه داینامیک بر اساس وضعیت هوا */}
      <WeatherEffects condition={currentCondition} />

      <Header />

      <div className="max-w-6xl mx-auto px-6 pt-14 pb-20">
        {/* Hero */}
        <div className="text-center mb-10 anim-fade-up">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3 title-gradient">
            آب‌وهوای هر نقطه، در یک نگاه
          </h1>
          <p className="text-slate-400 anim-fade-up" style={{ animationDelay: "0.15s" }}>
            پیش‌بینی دقیق برای شهرهای ایران و سراسر جهان
          </p>
        </div>

        <div className="anim-fade-up" style={{ animationDelay: "0.25s" }}>
          <SearchBar onSelect={handleSelect} />
        </div>

        {/* کارت اصلی با transition نرم */}
        <div className="mt-10" key={transitionKey}>
          <CurrentWeather city={selected} official={official} />
        </div>

        {/* نمودار هفتگی */}
        <section id="forecast" ref={forecastRef} className="mt-8">
          {loading ? (
            // Shimmer loading حرفه‌ای
            <div className="rounded-3xl border border-white/10 p-6">
              <div className="shimmer h-4 w-48 rounded mb-6" />
              <div className="flex gap-2 mb-4">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="shimmer h-16 flex-1 rounded-xl" />
                ))}
              </div>
              <div className="shimmer h-48 rounded-2xl" />
            </div>
          ) : official?.daily && official.daily.length > 0 ? (
            <ForecastChart
              daily={official.daily}
              hourly={official.hourly}
              cityName={selected.name}
            />
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-sm text-slate-500">
              نمودار پیش‌بینی برای این شهر در دسترس نیست — اتصال اینترنت یا API را بررسی کنید.
            </div>
          )}
        </section>

        {/* شهرهای ایران با Scroll Reveal */}
        <section
          id="iran"
          ref={iranSection.ref}
          className={`mt-14 reveal ${iranSection.visible ? "visible" : ""}`}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-medium text-white">شهرهای ایران</h3>
            <span className="text-xs text-slate-500">{iranCities.length} شهر</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
            {iranCities.map((c) => (
              <CityCard key={c.id} city={c} onSelect={handleSelect} active={c.id === selected.id} />
            ))}
          </div>
        </section>

        {/* شهرهای جهان با Scroll Reveal */}
        <section
          id="world"
          ref={worldSection.ref}
          className={`mt-14 reveal ${worldSection.visible ? "visible" : ""}`}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-medium text-white">شهرهای جهان</h3>
            <span className="text-xs text-slate-500">{worldCities.length} شهر</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
            {worldCities.map((c) => (
              <CityCard key={c.id} city={c} onSelect={handleSelect} active={c.id === selected.id} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}