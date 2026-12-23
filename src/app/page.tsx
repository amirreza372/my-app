// src/app/page.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CurrentWeather from "@/components/CurrentWeather";
import ForecastChart from "@/components/ForecastChart";
import CityCard from "@/components/CityCard";
import { CITIES, type City } from "@/lib/cities";
import { fetchOfficialWeather, type OfficialWeather } from "@/lib/weatherApi";

export default function HomePage() {
  const [selected, setSelected] = useState<City>(
    CITIES.find((c) => c.id === "tehran")!
  );
  const [official, setOfficial] = useState<OfficialWeather | null>(null);
  const [loading, setLoading] = useState(false);
  const forecastRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setOfficial(null);

    fetchOfficialWeather(selected.lat, selected.lon).then((data) => {
      if (!cancelled) {
        setOfficial(data);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selected]);

  const handleSelect = (city: City) => {
    setSelected(city);
    // اسکرول نرم به بخش نمودار
    setTimeout(() => {
      forecastRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const iranCities = CITIES.filter((c) => c.isIran);
  const worldCities = CITIES.filter((c) => !c.isIran);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* ابرهای متحرک پس‌زمینه */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute top-[15%] right-[10%] w-72 h-24 rounded-full bg-sky-400/[0.04] blur-2xl"
          style={{ animation: "cloudDrift 22s ease-in-out infinite alternate" }}
        />
        <div
          className="absolute top-[45%] left-[5%] w-96 h-28 rounded-full bg-blue-400/[0.04] blur-3xl"
          style={{ animation: "cloudDriftRev 28s ease-in-out infinite alternate" }}
        />
        <div
          className="absolute bottom-[10%] right-[25%] w-64 h-20 rounded-full bg-indigo-400/[0.04] blur-2xl"
          style={{ animation: "cloudDrift 34s ease-in-out infinite alternate" }}
        />
      </div>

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

        {/* کارت اصلی */}
        <div className="mt-10">
          <CurrentWeather city={selected} official={official} />
        </div>

        {/* نمودار هفتگی */}
        <section id="forecast" ref={forecastRef} className="mt-8">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 h-80 animate-pulse">
              <div className="h-4 w-40 bg-white/10 rounded mb-6" />
              <div className="h-48 bg-white/5 rounded-2xl" />
            </div>
          ) : official?.daily && official.daily.length > 0 ? (
            <ForecastChart daily={official.daily} cityName={selected.name} />
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-sm text-slate-500">
              نمودار پیش‌بینی برای این شهر در دسترس نیست — اتصال اینترنت یا API را بررسی کنید.
            </div>
          )}
        </section>

        {/* شهرهای ایران */}
        <section id="iran" className="mt-14">
          <div className="flex items-center justify-between mb-5 anim-fade-up">
            <h3 className="text-lg font-medium text-white">شهرهای ایران</h3>
            <span className="text-xs text-slate-500">{iranCities.length} شهر</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
            {iranCities.map((c) => (
              <CityCard key={c.id} city={c} onSelect={handleSelect} active={c.id === selected.id} />
            ))}
          </div>
        </section>

        {/* شهرهای جهان */}
        <section id="world" className="mt-14">
          <div className="flex items-center justify-between mb-5 anim-fade-up">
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