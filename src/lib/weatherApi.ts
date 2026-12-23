// lib/weatherApi.ts
// Open-Meteo: رایگان، بدون کلید، داده‌ی رسمی هواشناسی
// https://open-meteo.com

export interface DailyForecast {
  date: string;      // YYYY-MM-DD
  dayLabel: string;  // دوشنبه و...
  code: number;      // کد وضعیت هوا
  max: number;
  min: number;
  humidity: number;  // میانگین رطوبت روز
  wind: number;      // بیشینه باد
}

export interface OfficialWeather {
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  pressure: number;
  code: number;
  daily: DailyForecast[];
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
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_max` +
      `&timezone=auto&forecast_days=7`;

    const res = await fetch(url, { next: { revalidate: 1800 } }); // کش نیم‌ساعته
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

    return {
      temp: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      wind: Math.round(data.current.wind_speed_10m),
      pressure: Math.round(data.current.surface_pressure),
      code: data.current.weather_code,
      daily,
    };
  } catch {
    return null;
  }
}