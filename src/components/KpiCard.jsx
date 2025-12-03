// Composant KPI Card : affiche un indicateur clé avec un label, une valeur et éventuellement un sous-texte.
// La prop "gradient" permet de définir un fond décoratif en dégradé derrière la carte.
export default function KpiCard({ label, value, sub, gradient }) {
  // Déterminer la couleur du texte de variation
  const isPositive = sub?.includes("+");
  const isNegative = sub?.includes("-");

  const subColor = isPositive
    ? "text-green-400"
    : isNegative
    ? "text-red-400"
    : "text-gray-400";

  return (
    <div className={`rounded-xl p-4 bg-gradient-to-br ${gradient} shadow-lg`}>
      {/* Label */}
      <p className="text-sm font-medium text-white/80">{label}</p>

      {/* Valeur principale */}
      <h2 className="text-2xl font-bold text-white mt-1">{value}</h2>

      {/* Variation / sous-texte */}
      {sub && <p className={`text-xs mt-1 ${subColor}`}>{sub}</p>}
    </div>
  );
}

