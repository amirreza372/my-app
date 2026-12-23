// src/components/Header.tsx
"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "خانه", href: "#" },
    { label: "ایران", href: "#iran" },
    { label: "جهان", href: "#world" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* لوگو */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:shadow-sky-500/50 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M3 15a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 14 19H7a4 4 0 0 1-4-4z" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-base font-semibold text-white tracking-tight">هوایار</span>
            <span className="block text-[10px] text-slate-500">پیش‌بینی هوشمند</span>
          </div>
        </a>

        {/* منو */}
        <nav className="hidden md:flex items-center gap-1 anim-fade-down">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="group relative px-4 py-2 text-sm rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              {l.label}
              <span className="absolute bottom-0 right-1/2 translate-x-1/2 h-0.5 w-0 rounded-full bg-sky-400 transition-all duration-300 group-hover:w-6" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}