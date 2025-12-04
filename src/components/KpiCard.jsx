import { TrendingUp, Building2, Users, Wrench } from "lucide-react";

const icons = {
  budget: TrendingUp,
  tools: Wrench,
  departments: Building2,
  cost: Users,
};

const gradients = {
  budget: "from-green-500 to-emerald-500",
  tools: "from-green-500 to-emerald-500",
  departments: "from-yellow-500 to-orange-500",
  cost: "from-blue-500 to-cyan-500",
};

export default function KpiCard({ label, value, sub, iconKey }) {
  const Icon = icons[iconKey] || TrendingUp;
  const gradient = gradients[iconKey] || "from-gray-500 to-gray-700";

  // Extraire valeur numérique pour la barre
  let progressValue = 0;
  if (typeof sub === "string") {
    const match = sub.match(/[-+]?[€]?\d+(\.\d+)?/);
    if (match) {
      progressValue = parseFloat(match[0].replace("€", "").replace("+", "").replace("-", ""));
    }
  }
  if (progressValue > 100) progressValue = 100;

  return (
    <div className="rounded-xl bg-white/5 border border-white/10 p-5 shadow-md text-white flex flex-col justify-between hover:scale-[1.02] transition duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-300">{label}</h3>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-r ${gradient}`}>
          <Icon size={18} />
        </div>
      </div>

      {/* Value */}
      <div className="text-3xl font-bold mb-3">{value}</div>

      {/* Progress bar */}
      <div className="relative h-4 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`absolute left-0 top-0 h-4 bg-gradient-to-r ${gradient} transition-all duration-500`}
          style={{ width: `${progressValue}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white z-10">
          {sub || "—"}
        </span>
      </div>
    </div>
  );
}
