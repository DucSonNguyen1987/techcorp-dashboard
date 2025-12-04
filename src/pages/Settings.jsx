import { useState } from "react";
import Layout from "../components/Layout";

export default function Settings() {
  const [theme, setTheme] = useState("light");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [notifications, setNotifications] = useState(true);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Settings
      </h1>

      <div className="space-y-6 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-md">
        
        {/* Appearance */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Appearance
          </h2>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="px-3 py-2 border rounded bg-gray-50 dark:bg-neutral-700 dark:text-white"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Pagination */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Pagination
          </h2>
          <select
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            className="px-3 py-2 border rounded bg-gray-50 dark:bg-neutral-700 dark:text-white"
          >
            <option value={5}>5 items</option>
            <option value={10}>10 items</option>
            <option value={20}>20 items</option>
          </select>
        </div>

        {/* Notifications */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Notifications
          </h2>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="h-4 w-4"
            />
            <span className="text-gray-700 dark:text-gray-300">
              Enable notifications
            </span>
          </label>
        </div>

        {/* Account */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Account
          </h2>
          <button
            onClick={() => console.log("Logout clicked")}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </Layout>
  );
}
