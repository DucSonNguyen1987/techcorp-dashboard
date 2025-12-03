import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import KpiCard from "../components/KpiCard";
import StatusBadge from "../components/StatusBadge";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [tools, setTools] = useState([]);

  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/analytics")
      .then((res) => res.json())
      .then((data) => setAnalytics(data))
      .catch((err) => console.error("Erreur Analytics :", err));

    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
      .then((res) => res.json())
      .then((data) => setTools(data))
      .catch((err) => console.error("Erreur Tools :", err));
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-white mb-6">
        Internal Tools Dashboard
      </h1>

      {/* KPI Cards */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KpiCard
            label="Monthly Budget"
            value={`€${analytics.budget_overview.current_month_total.toLocaleString()} / €${analytics.budget_overview.monthly_limit.toLocaleString()}`}
            sub={`Change from last month: ${analytics.kpi_trends.budget_change}`}
            gradient="from-pink-500 via-purple-500 to-blue-500"
          />
          <KpiCard
            label="Active Tools"
            value={analytics.kpi_trends.tools_change}
            sub="Pending Updates: 9"
            gradient="from-green-500 to-emerald-500"
          />
          <KpiCard
            label="Departments"
            value="8"
            sub={`HR, Finance, Tech, Sales... (${analytics.kpi_trends.departments_change})`}
            gradient="from-yellow-500 to-orange-500"
          />
          <KpiCard
            label="Cost per User"
            value={`€${analytics.cost_analytics.cost_per_user}`}
            sub={`Cost Trend: ${analytics.kpi_trends.cost_per_user_change}`}
            gradient="from-blue-500 to-cyan-500"
          />
        </div>
      )}

      {/* Tableau des outils */}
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
            {tools.map((tool) => (
              <tr key={tool.id}>
                <td className="px-4 py-2 text-white">{tool.name}</td>
                <td className="px-4 py-2">{tool.department}</td>
                <td className="px-4 py-2">
                  <StatusBadge status={tool.status} />
                </td>
                <td className="px-4 py-2">{tool.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
