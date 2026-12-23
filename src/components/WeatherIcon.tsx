// components/WeatherIcon.tsx
interface Props {
  condition: "sunny" | "partly" | "cloudy" | "rain" | "storm" | "snow";
  className?: string;
}

export default function WeatherIcon({ condition, className = "w-8 h-8" }: Props) {
  const stroke = "currentColor";
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (condition) {
    case "sunny":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      );
    case "partly":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <circle cx="8" cy="8" r="3" />
          <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.76 3.76l1.06 1.06M11.18 11.18l1.06 1.06M3.76 12.24l1.06-1.06" />
          <path d="M9 17a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 20 21H9a3.5 3.5 0 0 1 0-7z" />
        </svg>
      );
    case "cloudy":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <path d="M7 18a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 18 22H7a3.5 3.5 0 0 1 0-7z" />
        </svg>
      );
    case "rain":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <path d="M7 15a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 18 19H7a3.5 3.5 0 0 1 0-7z" />
          <path d="M9 21l-1 2M13 21l-1 2M17 21l-1 2" />
        </svg>
      );
    case "storm":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <path d="M7 15a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 18 19H7a3.5 3.5 0 0 1 0-7z" />
          <path d="M12 17l-1.5 3h2L11 23" />
        </svg>
      );
    case "snow":
      return (
        <svg viewBox="0 0 24 24" className={className} {...common}>
          <path d="M7 15a4 4 0 0 1 4-4 4.5 4.5 0 0 1 8.5 1.5A3.5 3.5 0 0 1 18 19H7a3.5 3.5 0 0 1 0-7z" />
          <path d="M9 21v1M13 21v1M17 21v1" />
        </svg>
      );
  }
}