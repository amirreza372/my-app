// components/SearchBar.tsx
"use client";

import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // TODO: اتصال به API یا ریدایرکت به صفحه شهر
      console.log("جستجو برای:", query);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="نام شهر را وارد کنید... (مثلاً تهران، مشهد، لندن)"
        className="w-full px-6 py-4 pr-14 rounded-2xl bg-slate-800/80 border border-slate-600/50 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all text-right"
      />
      <button
        type="submit"
        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 flex items-center justify-center transition-all hover:scale-105"
        aria-label="جستجو"
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </form>
  );
}