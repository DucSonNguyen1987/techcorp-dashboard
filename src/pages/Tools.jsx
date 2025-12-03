import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";

export default function Tools() {
  // État local pour stocker la liste des outils
  const [tools, setTools] = useState([]);

  // Charger les données depuis l'API au montage du composant
  useEffect(() => {
    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
      .then((res) => res.json())
      .then((data) => setTools(data)) // Mettre à jour l'état avec les données reçues
      .catch((err) => console.error("Erreur Tools :", err));
  }, []);

  return (
    <Layout>
      {/* Titre de la page */}
      <h1 className="text-2xl font-semibold text-white mb-6">Tools</h1>

      {/* Tableau des outils */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
        <table className="w-full text-sm">
          {/* En-tête du tableau */}
          <thead className="bg-white/10 text-gray-300">
            <tr>
              <th className="px-4 py-2 text-left">Tool</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Users</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Monthly Cost</th>
            </tr>
          </thead>

          {/* Corps du tableau */}
          <tbody className="divide-y divide-white/5">
            {tools.map((tool) => (
              <tr key={tool.id}>
                {/* Nom de l'outil */}
                <td className="px-4 py-2 text-white">{tool.name}</td>

                {/* Département associé */}
                <td className="px-4 py-2">{tool.department}</td>

                {/* Nombre d'utilisateurs */}
                <td className="px-4 py-2">{tool.users}</td>

                {/* Statut avec badge coloré */}
                <td className="px-4 py-2">
                  <StatusBadge status={tool.status} />
                </td>

                {/* Coût mensuel */}
                <td className="px-4 py-2">{tool.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
