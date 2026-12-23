// lib/cities.ts
export type Condition = "sunny" | "partly" | "cloudy" | "rain" | "storm" | "snow";

export interface City {
  id: string;
  name: string;        // فارسی
  nameEn: string;      // انگلیسی (برای جستجو)
  country: string;
  countryEn: string;
  isIran: boolean;
  temp: number;
  condition: Condition;
  conditionText: string;
  high: number;
  low: number;
  humidity: number;
  wind: number;
  feelsLike: number;
  pressure: number;
  lat: number;         // برای Open-Meteo
  lon: number;
}

export const CITIES: City[] = [
  { id: "tehran", name: "تهران", nameEn: "Tehran", country: "ایران", countryEn: "Iran", isIran: true, temp: 24, condition: "sunny", conditionText: "آفتابی", high: 28, low: 17, humidity: 35, wind: 12, feelsLike: 23, pressure: 1013, lat: 35.6892, lon: 51.389 },
  { id: "mashhad", name: "مشهد", nameEn: "Mashhad", country: "ایران", countryEn: "Iran", isIran: true, temp: 22, condition: "partly", conditionText: "نیمه‌ابری", high: 25, low: 14, humidity: 42, wind: 9, feelsLike: 21, pressure: 1015, lat: 36.2605, lon: 59.6168 },
  { id: "isfahan", name: "اصفهان", nameEn: "Isfahan", country: "ایران", countryEn: "Iran", isIran: true, temp: 26, condition: "sunny", conditionText: "آفتابی", high: 30, low: 15, humidity: 28, wind: 10, feelsLike: 25, pressure: 1012, lat: 32.6546, lon: 51.668 },
  { id: "shiraz", name: "شیراز", nameEn: "Shiraz", country: "ایران", countryEn: "Iran", isIran: true, temp: 27, condition: "partly", conditionText: "کمی‌ابری", high: 30, low: 16, humidity: 32, wind: 8, feelsLike: 26, pressure: 1014, lat: 29.5918, lon: 52.5837 },
  { id: "tabriz", name: "تبریز", nameEn: "Tabriz", country: "ایران", countryEn: "Iran", isIran: true, temp: 18, condition: "rain", conditionText: "بارانی", high: 20, low: 12, humidity: 68, wind: 15, feelsLike: 17, pressure: 1010, lat: 38.0962, lon: 46.2738 },
  { id: "ahvaz", name: "اهواز", nameEn: "Ahvaz", country: "ایران", countryEn: "Iran", isIran: true, temp: 32, condition: "sunny", conditionText: "داغ", high: 36, low: 24, humidity: 22, wind: 7, feelsLike: 34, pressure: 1009, lat: 31.3183, lon: 48.6706 },
  { id: "rasht", name: "رشت", nameEn: "Rasht", country: "ایران", countryEn: "Iran", isIran: true, temp: 19, condition: "rain", conditionText: "بارانی", high: 21, low: 15, humidity: 82, wind: 11, feelsLike: 18, pressure: 1011, lat: 37.2808, lon: 49.5832 },
  { id: "kerman", name: "کرمان", nameEn: "Kerman", country: "ایران", countryEn: "Iran", isIran: true, temp: 28, condition: "sunny", conditionText: "آفتابی", high: 32, low: 16, humidity: 25, wind: 14, feelsLike: 27, pressure: 1013, lat: 30.2839, lon: 57.0834 },
  { id: "qom", name: "قم", nameEn: "Qom", country: "ایران", countryEn: "Iran", isIran: true, temp: 25, condition: "sunny", conditionText: "آفتابی", high: 29, low: 16, humidity: 30, wind: 9, feelsLike: 24, pressure: 1014, lat: 34.6416, lon: 50.8746 },
  { id: "kish", name: "کیش", nameEn: "Kish", country: "ایران", countryEn: "Iran", isIran: true, temp: 31, condition: "sunny", conditionText: "آفتابی", high: 34, low: 26, humidity: 55, wind: 10, feelsLike: 33, pressure: 1010, lat: 26.5578, lon: 53.9805 },
  { id: "yazd", name: "یزد", nameEn: "Yazd", country: "ایران", countryEn: "Iran", isIran: true, temp: 29, condition: "sunny", conditionText: "آفتابی", high: 33, low: 18, humidity: 20, wind: 8, feelsLike: 28, pressure: 1012, lat: 31.8974, lon: 54.3569 },
  { id: "bandar-abbas", name: "بندرعباس", nameEn: "Bandar Abbas", country: "ایران", countryEn: "Iran", isIran: true, temp: 33, condition: "partly", conditionText: "نیمه‌ابری", high: 36, low: 27, humidity: 60, wind: 13, feelsLike: 36, pressure: 1008, lat: 27.1832, lon: 56.2666 },

  { id: "london", name: "لندن", nameEn: "London", country: "بریتانیا", countryEn: "United Kingdom", isIran: false, temp: 14, condition: "rain", conditionText: "بارانی", high: 16, low: 9, humidity: 78, wind: 18, feelsLike: 12, pressure: 1005, lat: 51.5074, lon: -0.1278 },
  { id: "paris", name: "پاریس", nameEn: "Paris", country: "فرانسه", countryEn: "France", isIran: false, temp: 16, condition: "cloudy", conditionText: "ابری", high: 19, low: 10, humidity: 65, wind: 12, feelsLike: 15, pressure: 1008, lat: 48.8566, lon: 2.3522 },
  { id: "newyork", name: "نیویورک", nameEn: "New York", country: "آمریکا", countryEn: "United States", isIran: false, temp: 12, condition: "partly", conditionText: "کمی‌ابری", high: 15, low: 7, humidity: 58, wind: 14, feelsLike: 11, pressure: 1010, lat: 40.7128, lon: -74.006 },
  { id: "tokyo", name: "توکیو", nameEn: "Tokyo", country: "ژاپن", countryEn: "Japan", isIran: false, temp: 20, condition: "sunny", conditionText: "آفتابی", high: 23, low: 14, humidity: 50, wind: 9, feelsLike: 20, pressure: 1015, lat: 35.6762, lon: 139.6503 },
  { id: "dubai", name: "دبی", nameEn: "Dubai", country: "امارات", countryEn: "United Arab Emirates", isIran: false, temp: 34, condition: "sunny", conditionText: "آفتابی", high: 37, low: 28, humidity: 45, wind: 11, feelsLike: 37, pressure: 1007, lat: 25.2048, lon: 55.2708 },
  { id: "moscow", name: "مسکو", nameEn: "Moscow", country: "روسیه", countryEn: "Russia", isIran: false, temp: 5, condition: "snow", conditionText: "برفی", high: 7, low: -2, humidity: 80, wind: 16, feelsLike: 2, pressure: 1002, lat: 55.7558, lon: 37.6173 },
  { id: "sydney", name: "سیدنی", nameEn: "Sydney", country: "استرالیا", countryEn: "Australia", isIran: false, temp: 22, condition: "partly", conditionText: "کمی‌ابری", high: 25, low: 15, humidity: 60, wind: 13, feelsLike: 22, pressure: 1013, lat: -33.8688, lon: 151.2093 },
  { id: "istanbul", name: "استانبول", nameEn: "Istanbul", country: "ترکیه", countryEn: "Turkey", isIran: false, temp: 18, condition: "cloudy", conditionText: "ابری", high: 21, low: 12, humidity: 70, wind: 15, feelsLike: 17, pressure: 1009, lat: 41.0082, lon: 28.9784 },
];

export function searchCities(query: string): City[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.nameEn.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      c.countryEn.toLowerCase().includes(q)
  ).slice(0, 6);
}

export function getCityById(id: string): City | undefined {
  return CITIES.find((c) => c.id === id);
}