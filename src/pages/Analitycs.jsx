import { useEffect, useState } from "react";
import Layout from "../components/Layout";
// Import des composants Recharts pour les graphiques
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Analytics() {
  // État local pour stocker les données analytics
  const [analytics, setAnalytics] = useState(null);

  // Charger les données depuis l'API au montage du composant
  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/analytics")
      .then((res) => res.json())
      .then((data) => setAnalytics(data)) // Mettre à jour l'état avec les données reçues
      .catch((err) => console.error("Erreur Analytics :", err));
  }, []);

  // Palette de couleurs pour les graphiques
  const COLORS = ["#82ca9d", "#8884d8", "#ffc658", "#ff7f50", "#00c49f"];

  return (
    <Layout>
      {/* Titre de la page */}
      <h1 className="text-2xl font-semibold text-white mb-6">Analytics</h1>

      {/* Affichage conditionnel : message si les données ne sont pas encore chargées */}
      {!analytics ? (
        <p className="text-gray-400">Chargement des données...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Carte 1 : Graphique des dépenses mensuelles */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <h2 className="text-sm font-medium text-gray-300 mb-2">
              Monthly Expenses Trend
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={[
                    {
                      month: "Previous",
                      cost: analytics.budget_overview.previous_month_total,
                    },
                    {
                      month: "Current",
                      cost: analytics.budget_overview.current_month_total,
                    },
                  ]}
                >
                  {/* Grille */}
                  <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                  {/* Axe X */}
                  <XAxis dataKey="month" stroke="#ccc" />
                  {/* Axe Y */}
                  <YAxis stroke="#ccc" />
                  {/* Info-bulle */}
                  <Tooltip />
                  {/* Ligne représentant les coûts */}
                  <Line
                    type="monotone"
                    dataKey="cost"
                    stroke="#82ca9d"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Carte 2 : Graphique répartition des utilisateurs actifs vs inactifs */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <h2 className="text-sm font-medium text-gray-300 mb-2">
              Active vs Total Users
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      {
                        name: "Active Users",
                        value: analytics.cost_analytics.active_users,
                      },
                      {
                        name: "Inactive Users",
                        value:
                          analytics.cost_analytics.total_users -
                          analytics.cost_analytics.active_users,
                      },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {/* Couleurs des parts du camembert */}
                    {[
                      analytics.cost_analytics.active_users,
                      analytics.cost_analytics.total_users -
                        analytics.cost_analytics.active_users,
                    ].map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
