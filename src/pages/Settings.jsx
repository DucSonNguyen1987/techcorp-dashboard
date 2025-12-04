import Layout from "../components/Layout";
import { useSettings } from "../hooks/useSettings";

export default function Settings() {
  const { theme, setTheme, itemsPerPage, setItemsPerPage, notifications, setNotifications } = useSettings();

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      <div className="space-y-6 p-6 border rounded-xl shadow-md">
        {/* Appearance */}
        <div>
          <h2 className="text-lg font-medium mb-2">Appearance</h2>
          <select value={theme} onChange={(e) => setTheme(e.target.value)} className="px-3 py-2 border rounded">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Pagination */}
        <div>
          <h2 className="text-lg font-medium mb-2">Pagination</h2>
          <select value={itemsPerPage} onChange={(e) => setItemsPerPage(Number(e.target.value))} className="px-3 py-2 border rounded">
            <option value={5}>5 items</option>
            <option value={10}>10 items</option>
            <option value={20}>20 items</option>
          </select>
        </div>

        {/* Notifications */}
        <div>
          <h2 className="text-lg font-medium mb-2">Notifications</h2>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
            <span>Enable notifications</span>
          </label>
        </div>

        {/* Account */}
        <div>
          <h2 className="text-lg font-medium mb-2">Account</h2>
          <button onClick={() => console.log("Logout clicked")} className="px-4 py-2 bg-red-500 text-white rounded">
            Logout
          </button>
        </div>
      </div>
    </Layout>
  );
}
