import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useSettings } from "../hooks/useSettings";   // ✅ on importe le hook
import ActionDropdown from "../utilities/ActionDropdown";
import { sortTools } from "../utilities/SortTools";
import Pagination from "../utilities/Pagination";

export default function Tools() {
  const { itemsPerPage } = useSettings();   // ✅ récupère la valeur globale
  console.log("Items per page from context:", itemsPerPage);


  const [tools, setTools] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

    console.log("Tools:", tools);

  // Fetch des données
  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
      .then((res) => res.json())
      .then((data) => setTools(data))
      .catch((err) => console.error("Error fetching tools:", err));
  }, []);

  // Tri
  const sortedTools = sortTools(tools, sortConfig);

  console.log("Sorted tools:", sortedTools);
console.log("Sorted tools length:", sortedTools.length);

  /// Pagination dynamique
  const safeItemsPerPage = itemsPerPage || 5; // valeur fallback
  const startIndex = (currentPage - 1) * safeItemsPerPage;
  const paginatedTools = sortedTools.slice(startIndex, startIndex + safeItemsPerPage);
  const totalPages = Math.ceil(sortedTools.length / safeItemsPerPage);


  // Gestion du tri
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Tools
      </h1>

      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-md">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-white/10">
          <thead className="bg-gray-50 dark:bg-neutral-800">
            <tr>
              <th onClick={() => handleSort("name")} className="px-6 py-3 text-left cursor-pointer">Tool</th>
              <th onClick={() => handleSort("owner_department")} className="px-6 py-3 text-left cursor-pointer">Department</th>
              <th onClick={() => handleSort("active_users_count")} className="px-6 py-3 text-left cursor-pointer">Users</th>
              <th onClick={() => handleSort("monthly_cost")} className="px-6 py-3 text-left cursor-pointer">Monthly Cost</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            {paginatedTools.map((tool) => (
              <tr key={tool.id}>
                <td className="px-6 py-4">{tool.name}</td>
                <td className="px-6 py-4">{tool.owner_department}</td>
                <td className="px-6 py-4">{tool.active_users_count}</td>
                <td className="px-6 py-4">${tool.monthly_cost}</td>
                <td className="px-6 py-4">
                  <ActionDropdown toolId={tool.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={sortedTools.length}
        itemsPerPage={itemsPerPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </Layout>
  );
}
