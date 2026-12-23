// app/page.tsx
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CurrentWeather from "@/components/CurrentWeather";
import CityCard from "@/components/CityCard";
import { CITIES, type City } from "@/lib/cities";

export default function HomePage() {
  const [selected, setSelected] = useState<City>(
    CITIES.find((c) => c.id === "tehran")!
  );

  const iranCities = CITIES.filter((c) => c.isIran && c.id !== selected.id);
  const worldCities = CITIES.filter((c) => !c.isIran && c.id !== selected.id);

  return (
    <main className="min-h-screen">
      <Header />

      <div className="max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-3">
            آب‌وهوای هر نقطه، در یک نگاه
          </h1>
          <p className="text-slate-400">
            پیش‌بینی دقیق برای شهرهای ایران و سراسر جهان
          </p>
        </div>

        <SearchBar onSelect={setSelected} />

        <div className="mt-10">
          <CurrentWeather city={selected} />
        </div>

        <section id="iran" className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-medium text-white">شهرهای ایران</h3>
            <span className="text-xs text-slate-500">
              {iranCities.length} شهر
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {iranCities.map((c) => (
              <CityCard key={c.id} city={c} onSelect={setSelected} />
            ))}
          </div>
        </section>

        <section id="world" className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-medium text-white">شهرهای جهان</h3>
            <span className="text-xs text-slate-500">
              {worldCities.length} شهر
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {worldCities.map((c) => (
              <CityCard key={c.id} city={c} onSelect={setSelected} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}