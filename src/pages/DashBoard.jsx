import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import KpiCard from "../components/KpiCard";
import StatusBadge from "../components/StatusBadge";
import ActionDropdown from "../utilities/ActionDropdown";
import Pagination from "../utilities/Pagination";
import { sortTools } from "../utilities/sortTools";
//import { variationPercentage } from "../utilities/variationPercentage";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [recentTools, setRecentTools] = useState([]);
  const [expensiveTools, setExpensiveTools] = useState([]);
  const [departments, setDepartments]= useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/analytics")
      .then((res) => res.json())
      .then((data) => setAnalytics(data));

    fetch("https://tt-jsonserver-01.alt-tools.tech/tools?_sort=updated_at&_order=desc&_limit=8")
      .then((res) => res.json())
      .then((data) => setRecentTools(data));

    fetch("https://tt-jsonserver-01.alt-tools.tech/tools?_sort=monthly_cost&_order=desc")
      .then((res) => res.json())
      .then((data) => setExpensiveTools(data));

      fetch("https://tt-jsonserver-01.alt-tools.tech/departments")
    .then((res) => res.json())
    .then((data) => setDepartments(data))
    .catch((err) => console.error("Erreur Departments :", err));

  }, []);

  const sortedExpensiveTools = sortTools(expensiveTools, sortConfig);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedExpensiveTools = sortedExpensiveTools.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  console.log("Analytics:", analytics);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Internal Tools Dashboard
      </h1>

      {/* KPI Cards */}
        {analytics && (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    {/* Budget KPI */}
    <KpiCard
      label="Monthly Budget"
      iconKey="budget"
      value={`€${analytics.budget_overview.current_month_total.toLocaleString()} / €${analytics.budget_overview.monthly_limit.toLocaleString()}`}
      sub={analytics.kpi_trends.budget_change}
    />

    {/* Active Users KPI */}
    <KpiCard
      label="Active Users"
      iconKey="tools"
      value={analytics.cost_analytics.total_users}   // ✅ total_users
      sub={`Change: ${analytics.kpi_trends.tools_change}`}
    />

    {/* Departments KPI */}
    <KpiCard
      label="Departments"
      iconKey="departments"
      value={departments.length} // ✅ length du tableau
      sub={`Change: ${analytics.kpi_trends.departments_change}`}
    />

    {/* Cost per User KPI */}
    <KpiCard
      label="Cost per User"
      iconKey="cost"
      value={`€${analytics.cost_analytics.cost_per_user}`}
      sub={`Change: ${analytics.kpi_trends.cost_per_user_change}`}
    />
  </div>
)}


      {/* Tableau 1 : 8 derniers outils */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white px-4 py-2">
          Recent Tools (last 8 updated)
        </h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
            <tr>
              <th className="px-4 py-2 text-left">Tool</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Users</th>
              <th className="px-4 py-2 text-left">Monthly Cost</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/5">
            {recentTools.map((tool) => (
              <tr key={tool.id} className="hover:bg-gray-50 dark:hover:bg-white/10 transition-colors duration-200">
                <td className="px-4 py-2">{tool.name}</td>
                <td className="px-4 py-2">{tool.owner_department}</td>
                <td className="px-4 py-2">{tool.active_users_count}</td>
                <td className="px-4 py-2">€ {tool.monthly_cost}</td>
                <td className="px-4 py-2">
                  <StatusBadge status={tool.status} />
                </td>
                <td className="px-4 py-2">
                  <ActionDropdown />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tableau 2 : Outils par coût décroissant */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white px-4 py-2">
          Tools by descending monthly cost
        </h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
            <tr>
              <th onClick={() => handleSort("name")} className="px-4 py-2 text-left cursor-pointer">
                Tool {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
              </th>
              <th onClick={() => handleSort("owner_department")} className="px-4 py-2 text-left cursor-pointer">
                Department {sortConfig.key === "owner_department" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
              </th>
              <th onClick={() => handleSort("active_users_count")} className="px-4 py-2 text-left cursor-pointer">
                Users {sortConfig.key === "active_users_count" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
              </th>
              <th onClick={() => handleSort("monthly_cost")} className="px-4 py-2 text-left cursor-pointer">
                Monthly Cost {sortConfig.key === "monthly_cost" ? (sortConfig.direction === "asc" ? "↑" : "↓") : ""}
              </th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/5">
            {paginatedExpensiveTools.map((tool) => (
              <tr key={tool.id} className="hover:bg-gray-50 dark:hover:bg-white/10 transition-colors duration-200">
                <td className="px-4 py-2">{tool.name}</td>
                <td className="px-4 py-2">{tool.owner_department}</td>
                <td className="px-4 py-2">{tool.active_users_count}</td>
                <td className="px-4 py-2">€ {tool.monthly_cost}</td>
                <td className="px-4 py-2">
                  <StatusBadge status={tool.status} />
                </td>
                <td className="px-4 py-2">
                  <ActionDropdown />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination controls */}
        <Pagination
          currentPage={currentPage}
          totalItems={expensiveTools.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </Layout>
  );
}
