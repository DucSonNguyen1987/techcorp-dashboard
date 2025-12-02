// Composant KPI Card : affiche un indicateur clé avec un label, une valeur et éventuellement un sous-texte.
// La prop "gradient" permet de définir un fond décoratif en dégradé derrière la carte.
export default function KpiCard({ label, value, sub, gradient }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4">
      
      {/* Cercle décoratif en arrière-plan avec un dégradé */}
      <div
        className={`absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${gradient} opacity-20`}
      />

      {/* Contenu principal de la carte */}
      <div className="relative">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 text-xl font-semibold text-white">{value}</p>
        {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  );
}
