import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import ActionDropdown from "../utilities/ActionDropdown";   

export default function Tools() {
  const [tools, setTools] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
      .then((res) => res.json())
      .then((data) => setTools(data))
      .catch((err) => console.error("Erreur Tools :", err));
  }, []);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sortedTools = [...tools].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];
    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTools = sortedTools.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Tools
      </h1>

      <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 shadow-md transition hover:scale-[1.02] duration-300">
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
            {paginatedTools.map((tool) => (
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

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-4 py-2 border rounded text-sm disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-white/10"
          >
            ← Précédent
          </button>
          <span className="text-sm font-medium">
            Page {currentPage} / {Math.ceil(sortedTools.length / itemsPerPage)}
          </span>
          <button
            disabled={startIndex + itemsPerPage >= sortedTools.length}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-4 py-2 border rounded text-sm disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-white/10"
          >
            Suivant →
          </button>
        </div>
      </div>
    </Layout>
  );
}
