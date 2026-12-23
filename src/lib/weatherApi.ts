// src/lib/weatherApi.ts

export interface HourlyPoint {
  time: string;      // ISO
  hourLabel: string; // مثلاً "15:00"
  temp: number;
  code: number;
  humidity: number;
}

export interface DailyForecast {
  date: string;
  dayLabel: string;
  code: number;
  max: number;
  min: number;
  humidity: number;
  wind: number;
}

export interface OfficialWeather {
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  pressure: number;
  code: number;
  daily: DailyForecast[];
  hourly: HourlyPoint[]; // ← جدید: ۴۸ ساعت آینده
}

const WEEKDAYS = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];

export function codeToCondition(code: number): {
  condition: "sunny" | "partly" | "cloudy" | "rain" | "storm" | "snow";
  text: string;
} {
  if (code === 0) return { condition: "sunny", text: "آفتابی" };
  if (code <= 2) return { condition: "partly", text: "کمی‌ابری" };
  if (code === 3) return { condition: "cloudy", text: "ابری" };
  if (code >= 51 && code <= 67) return { condition: "rain", text: "بارانی" };
  if (code >= 71 && code <= 77) return { condition: "snow", text: "برفی" };
  if (code >= 80 && code <= 82) return { condition: "rain", text: "رگبار" };
  if (code >= 95) return { condition: "storm", text: "رعدوبرق" };
  return { condition: "cloudy", text: "ابری" };
}

export async function fetchOfficialWeather(
  lat: number,
  lon: number
): Promise<OfficialWeather | null> {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure` +
      `&hourly=temperature_2m,weather_code,relative_humidity_2m` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_max` +
      `&timezone=auto&forecast_days=7`;

    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) return null;
    const data = await res.json();

    const daily: DailyForecast[] = (data.daily?.time ?? []).map(
      (d: string, i: number) => {
        const date = new Date(d);
        return {
          date: d,
          dayLabel: i === 0 ? "امروز" : WEEKDAYS[date.getDay()],
          code: data.daily.weather_code[i],
          max: Math.round(data.daily.temperature_2m_max[i]),
          min: Math.round(data.daily.temperature_2m_min[i]),
          humidity: Math.round(data.daily.relative_humidity_2m_mean[i] ?? 0),
          wind: Math.round(data.daily.wind_speed_10m_max[i] ?? 0),
        };
      }
    );

    // ۴۸ ساعت آینده رو به HourlyPoint تبدیل کن
    const hourly: HourlyPoint[] = [];
    const times: string[] = data.hourly?.time ?? [];
    const temps: number[] = data.hourly?.temperature_2m ?? [];
    const codes: number[] = data.hourly?.weather_code ?? [];
    const hums: number[] = data.hourly?.relative_humidity_2m ?? [];

    const now = new Date();
    for (let i = 0; i < times.length; i++) {
      const t = new Date(times[i]);
      if (t.getTime() < now.getTime() - 3600_000) continue; // از یک ساعت قبل
      if (hourly.length >= 48) break;
      const hh = String(t.getHours()).padStart(2, "0");
      hourly.push({
        time: times[i],
        hourLabel: `${hh}:00`,
        temp: Math.round(temps[i]),
        code: codes[i],
        humidity: Math.round(hums[i] ?? 0),
      });
    }

    return {
      temp: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      wind: Math.round(data.current.wind_speed_10m),
      pressure: Math.round(data.current.surface_pressure),
      code: data.current.weather_code,
      daily,
      hourly,
    };
  } catch {
    return null;
  }
}