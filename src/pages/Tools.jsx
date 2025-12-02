import Layout from '../components/Layout';
import { useEffect, useState } from 'react';

// Page Tools : liste détaillée des outils internes avec recherche et filtres
export default function Tools() {
  // Etat local pour stocker les outils récupérés depuis l'API
  const [tools, setTools] = useState([]);

  // Chargement des datas au montage du composant
  useEffect(()=>{
    fetch("https://tt-jsonserver-01.alt-tools.tech/tools")
    .then((res)=> res.json())
    .then((data)=> setTools(data))
    .catch((err)=> console.log("Erreur de chargement:", err));
  }, []);


  return (
    <Layout>
      {/* Titre principal */}
      <h1 className="text-2xl font-semibold text-white mb-6">
        Internal Tools
      </h1>

      {/* Barre de recherche et filtres */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search tools..."
          className="w-full md:w-72 px-3 py-2 rounded-md bg-white/5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
        />
        <select className="px-3 py-2 rounded-md bg-white/5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-white/20">
          <option>All Departments</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Tech</option>
          <option>Sales</option>
        </select>
      </div>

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
