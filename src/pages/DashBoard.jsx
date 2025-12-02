import Layout from "../components/Layout";
import KpiCard from "../components/KpiCard";
import { useEffect, useState } from "react";

export default function Dashboard() {
  // Etat local pour stocker les KPI et les outils
  const [kpis, setKpis] = useState([]);
  const [tools, setTools]= useState([]);

  // Chargement des datas au montage
  useEffect(()=>{
    // Récupération des KPIs
    fetch("https://tt-jsonserver-01.alt-tools.tech/kpis")
    .then((res)=> res.json())
    .then((data)=> setKpis(data))
    .catch((err)=> console.log("Erreur KPI:", err));

    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
    .then((res)=> res.json())
    .then((data)=> setTools(data))
    .catch((err)=> console.log("Erreur Tools:", err));
  }, []);

  return (
    <Layout>
      {/* Titre principal */}
      <h1 className="text-2xl font-semibold text-white mb-6">
        Internal Tools Dashboard
      </h1>

      {/* Section KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={kpi.value}
            sub={kpi.sub}
            gradient={kpi.gradient}
          />
        ))}
      </div>

      {/* Tableau des outils internes */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <table className="w-full text-sm">
          <thead className="bg-white/10 text-gray-300">
            <tr>
              <th className="px-4 py-2 text-left">Tool</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Monthly Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {tools.map((tool, index) => (
              <tr key={index}>
                <td className="px-4 py-2 text-white">{tool.name}</td>
                <td className="px-4 py-2">{tool.department}</td>
                <td className="px-4 py-2">{tool.status}</td>
                <td className="px-4 py-2">{tool.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
