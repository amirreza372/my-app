// components/Header.tsx
"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "خانه", href: "#", active: true },
    { label: "شهرهای ایران", href: "#iran-cities" },
    { label: "شهرهای جهان", href: "#world-cities" },
    { label: "پیش‌بینی هفتگی", href: "#forecast" },
    { label: "درباره ما", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/70 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* لوگو */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-2xl animate-float">
              ⛅
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-l from-sky-400 to-blue-500 bg-clip-text text-transparent">
                هوایار
              </h1>
              <p className="text-xs text-slate-400">پیش‌بینی هوشمند هوا</p>
            </div>
          </div>

          {/* منوی دسکتاپ */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  item.active
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* دکمه منوی موبایل */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-700/50"
            aria-label="منو"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* منوی موبایل */}
        {menuOpen && (
          <nav className="md:hidden pb-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  item.active
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-slate-300 hover:bg-slate-700/50"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}