// lib/cities.ts
export type Condition = "sunny" | "partly" | "cloudy" | "rain" | "storm" | "snow";

export interface City {
  id: string;
  name: string;
  country: string;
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
}

export const CITIES: City[] = [
  // ایران
  { id: "tehran", name: "تهران", country: "ایران", isIran: true, temp: 24, condition: "sunny", conditionText: "آفتابی", high: 28, low: 17, humidity: 35, wind: 12, feelsLike: 23, pressure: 1013 },
  { id: "mashhad", name: "مشهد", country: "ایران", isIran: true, temp: 22, condition: "partly", conditionText: "نیمه‌ابری", high: 25, low: 14, humidity: 42, wind: 9, feelsLike: 21, pressure: 1015 },
  { id: "isfahan", name: "اصفهان", country: "ایران", isIran: true, temp: 26, condition: "sunny", conditionText: "آفتابی", high: 30, low: 15, humidity: 28, wind: 10, feelsLike: 25, pressure: 1012 },
  { id: "shiraz", name: "شیراز", country: "ایران", isIran: true, temp: 27, condition: "partly", conditionText: "کمی‌ابری", high: 30, low: 16, humidity: 32, wind: 8, feelsLike: 26, pressure: 1014 },
  { id: "tabriz", name: "تبریز", country: "ایران", isIran: true, temp: 18, condition: "rain", conditionText: "بارانی", high: 20, low: 12, humidity: 68, wind: 15, feelsLike: 17, pressure: 1010 },
  { id: "ahvaz", name: "اهواز", country: "ایران", isIran: true, temp: 32, condition: "sunny", conditionText: "داغ", high: 36, low: 24, humidity: 22, wind: 7, feelsLike: 34, pressure: 1009 },
  { id: "rasht", name: "رشت", country: "ایران", isIran: true, temp: 19, condition: "rain", conditionText: "بارانی", high: 21, low: 15, humidity: 82, wind: 11, feelsLike: 18, pressure: 1011 },
  { id: "kerman", name: "کرمان", country: "ایران", isIran: true, temp: 28, condition: "sunny", conditionText: "آفتابی", high: 32, low: 16, humidity: 25, wind: 14, feelsLike: 27, pressure: 1013 },
  { id: "qom", name: "قم", country: "ایران", isIran: true, temp: 25, condition: "sunny", conditionText: "آفتابی", high: 29, low: 16, humidity: 30, wind: 9, feelsLike: 24, pressure: 1014 },
  { id: "kish", name: "کیش", country: "ایران", isIran: true, temp: 31, condition: "sunny", conditionText: "آفتابی", high: 34, low: 26, humidity: 55, wind: 10, feelsLike: 33, pressure: 1010 },
  { id: "yazd", name: "یزد", country: "ایران", isIran: true, temp: 29, condition: "sunny", conditionText: "آفتابی", high: 33, low: 18, humidity: 20, wind: 8, feelsLike: 28, pressure: 1012 },
  { id: "bandar-abbas", name: "بندرعباس", country: "ایران", isIran: true, temp: 33, condition: "partly", conditionText: "نیمه‌ابری", high: 36, low: 27, humidity: 60, wind: 13, feelsLike: 36, pressure: 1008 },

  // جهان
  { id: "london", name: "لندن", country: "بریتانیا", isIran: false, temp: 14, condition: "rain", conditionText: "بارانی", high: 16, low: 9, humidity: 78, wind: 18, feelsLike: 12, pressure: 1005 },
  { id: "paris", name: "پاریس", country: "فرانسه", isIran: false, temp: 16, condition: "cloudy", conditionText: "ابری", high: 19, low: 10, humidity: 65, wind: 12, feelsLike: 15, pressure: 1008 },
  { id: "newyork", name: "نیویورک", country: "آمریکا", isIran: false, temp: 12, condition: "partly", conditionText: "کمی‌ابری", high: 15, low: 7, humidity: 58, wind: 14, feelsLike: 11, pressure: 1010 },
  { id: "tokyo", name: "توکیو", country: "ژاپن", isIran: false, temp: 20, condition: "sunny", conditionText: "آفتابی", high: 23, low: 14, humidity: 50, wind: 9, feelsLike: 20, pressure: 1015 },
  { id: "dubai", name: "دبی", country: "امارات", isIran: false, temp: 34, condition: "sunny", conditionText: "آفتابی", high: 37, low: 28, humidity: 45, wind: 11, feelsLike: 37, pressure: 1007 },
  { id: "moscow", name: "مسکو", country: "روسیه", isIran: false, temp: 5, condition: "snow", conditionText: "برفی", high: 7, low: -2, humidity: 80, wind: 16, feelsLike: 2, pressure: 1002 },
  { id: "sydney", name: "سیدنی", country: "استرالیا", isIran: false, temp: 22, condition: "partly", conditionText: "کمی‌ابری", high: 25, low: 15, humidity: 60, wind: 13, feelsLike: 22, pressure: 1013 },
  { id: "istanbul", name: "استانبول", country: "ترکیه", isIran: false, temp: 18, condition: "cloudy", conditionText: "ابری", high: 21, low: 12, humidity: 70, wind: 15, feelsLike: 17, pressure: 1009 },
];

export function searchCities(query: string): City[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q)
  ).slice(0, 6);
}