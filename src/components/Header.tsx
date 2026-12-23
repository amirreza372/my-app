// components/Header.tsx
"use client";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-slate-950/60 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 14 19H7a4 4 0 0 1-4-4z" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-white tracking-tight">هوایار</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#" className="text-slate-100">خانه</a>
          <a href="#iran" className="hover:text-slate-100 transition">ایران</a>
          <a href="#world" className="hover:text-slate-100 transition">جهان</a>
        </nav>
      </div>
    </header>
  );
}