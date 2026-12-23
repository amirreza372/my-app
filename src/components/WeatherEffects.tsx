// src/components/WeatherEffects.tsx
"use client";

import { useMemo } from "react";
import { type Condition } from "@/lib/cities";

interface Props {
  condition: Condition;
}

export default function WeatherEffects({ condition }: Props) {
  // تعداد ذرات بر اساس نوع هوا
  const rainDrops = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.6 + Math.random() * 0.6,
        opacity: 0.15 + Math.random() * 0.35,
      })),
    []
  );

  const snowFlakes = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 6,
        size: 2 + Math.random() * 4,
        drift: (Math.random() - 0.5) * 60,
      })),
    []
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 60,
        delay: Math.random() * 4,
        size: 1 + Math.random() * 2,
      })),
    []
  );

  const isRainy = condition === "rain" || condition === "storm";
  const isSnowy = condition === "snow";
  const isSunny = condition === "sunny" || condition === "partly";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* === نور آفتاب === */}
      {isSunny && (
        <>
          <div
            className="absolute -top-32 right-[15%] w-[500px] h-[500px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(251,191,36,0.12) 0%, rgba(251,191,36,0.04) 40%, transparent 70%)",
              animation: "sunPulse 6s ease-in-out infinite",
            }}
          />
          <div
            className="absolute top-[10%] left-[20%] w-3 h-3 rounded-full bg-amber-300/40"
            style={{ animation: "floatY 7s ease-in-out infinite" }}
          />
          <div
            className="absolute top-[25%] right-[35%] w-2 h-2 rounded-full bg-amber-200/30"
            style={{ animation: "floatY 9s 1s ease-in-out infinite" }}
          />
        </>
      )}

      {/* === ستاره‌ها برای شب/ابری === */}
      {(condition === "cloudy" || condition === "storm") && (
        <>
          {stars.map((s) => (
            <div
              key={s.id}
              className="absolute rounded-full bg-white"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                opacity: 0.3,
                animation: `twinkle 3s ${s.delay}s ease-in-out infinite`,
              }}
            />
          ))}
        </>
      )}

      {/* === باران === */}
      {isRainy && (
        <>
          {/* ابرهای تیره */}
          <div
            className="absolute top-0 left-0 right-0 h-48"
            style={{
              background:
                "linear-gradient(to bottom, rgba(30,41,59,0.5), transparent)",
            }}
          />
          {/* قطرات باران */}
          {rainDrops.map((d) => (
            <div
              key={d.id}
              className="absolute top-0"
              style={{
                left: `${d.left}%`,
                width: "1.5px",
                height: "18px",
                background:
                  "linear-gradient(to bottom, transparent, rgba(125,211,252,0.7))",
                opacity: d.opacity,
                animation: `rainFall ${d.duration}s ${d.delay}s linear infinite`,
              }}
            />
          ))}
          {/* رعد و برق برای طوفان */}
          {condition === "storm" && (
            <div
              className="absolute inset-0 bg-white"
              style={{
                animation: "lightning 7s infinite",
                mixBlendMode: "screen",
              }}
            />
          )}
        </>
      )}

      {/* === برف === */}
      {isSnowy && (
        <>
          {snowFlakes.map((f) => (
            <div
              key={f.id}
              className="absolute rounded-full bg-white/70"
              style={{
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                filter: "blur(0.5px)",
                animation: `snowFall ${f.duration}s ${f.delay}s linear infinite`,
                // حرکت افقی با CSS variable
                ["--drift" as string]: `${f.drift}px`,
              }}
            />
          ))}
        </>
      )}

      {/* === ابرهای شناور عمومی === */}
      {(condition === "partly" || condition === "cloudy") && (
        <>
          <div
            className="absolute top-[20%] right-[10%] w-80 h-24 rounded-full bg-slate-400/[0.06] blur-2xl"
            style={{ animation: "cloudDrift 26s ease-in-out infinite alternate" }}
          />
          <div
            className="absolute top-[50%] left-[5%] w-96 h-28 rounded-full bg-slate-400/[0.05] blur-3xl"
            style={{ animation: "cloudDriftRev 32s ease-in-out infinite alternate" }}
          />
        </>
      )}
    </div>
  );
}