// components/SearchBar.tsx
"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { searchCities, type City } from "@/lib/cities";

interface Props {
  onSelect: (city: City) => void;
}

export default function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchCities(query), [query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pick = (city: City) => {
    onSelect(city);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={boxRef} className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="جستجوی شهر... مثلاً تهران یا London"
          className="w-full bg-white/[0.04] border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/50 focus:bg-white/[0.06] transition"
        />
      </div>

      {open && query.trim() && (
        <div className="absolute z-30 mt-2 w-full bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">شهری با این نام یافت نشد</p>
          ) : (
            <ul>
              {results.map((city, i) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(city)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-right transition ${
                      i === active ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-slate-100">{city.name}</span>
                      <span className="text-xs text-slate-500">{city.country}</span>
                    </span>
                    <span className="text-sm text-slate-400">{city.temp}°</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}