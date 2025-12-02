import Layout from "../components/Layout";
import KpiCard from "../components/KpiCard";

// Données dynamiques pour les KPI Cards
const kpis = [
  {
    label: "Monthly Budget",
    value: "€28,750 / €30k",
    sub: "+12% from last month",
    gradient: "from-pink-500 via-purple-500 to-blue-500",
  },
  {
    label: "Active Tools",
    value: "12 / 15",
    sub: "3 pending updates",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    label: "Departments",
    value: "8",
    sub: "HR, Finance, Tech, Sales...",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    label: "Cost per User",
    value: "€120",
    sub: "Down 5% this quarter",
    gradient: "from-blue-500 to-cyan-500",
  },
];

// Données dynamiques pour le tableau des outils
const tools = [
  { name: "Slack", department: "Communication", status: "Active", cost: "€500" },
  { name: "Jira", department: "Tech", status: "Active", cost: "€750" },
  { name: "Salesforce", department: "Sales", status: "Pending Update", cost: "€1,200" },
  { name: "Workday", department: "HR", status: "Active", cost: "€900" },
];

export default function Dashboard() {
  return (
    <Layout>
      {/* Titre principal */}
      <h1 className="text-2xl font-semibold text-white mb-6">
        Internal Tools Dashboard
      </h1>

      {/* Section KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi, index) => (
          <KpiCard
            key={index}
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
