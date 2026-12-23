// components/CityCard.tsx
interface CityCardProps {
  name: string;
  country: string;
  temp: number;
  icon: string;
  condition: string;
  isIranian?: boolean;
}

export default function CityCard({
  name,
  country,
  temp,
  icon,
  condition,
  isIranian,
}: CityCardProps) {
  return (
    <div className="group rounded-2xl bg-slate-800/60 border border-slate-700/50 p-4 hover:bg-gradient-to-br hover:from-sky-500/10 hover:to-blue-600/10 hover:border-sky-500/40 transition-all cursor-pointer hover:-translate-y-1">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold text-white flex items-center gap-2">
            {name}
            {isIranian && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-green-500/20 text-green-300">
                ایران
              </span>
            )}
          </h4>
          <p className="text-xs text-slate-400">{country}</p>
        </div>
        <div className="text-3xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-black text-white">{temp}°</span>
        <span className="text-xs text-slate-300">{condition}</span>
      </div>
    </div>
  );
}