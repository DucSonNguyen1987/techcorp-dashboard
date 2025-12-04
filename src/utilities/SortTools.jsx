// utilitaire générique pour trier les outils
export function sortTools(tools, sortConfig) {
  if (!sortConfig || !sortConfig.key) return tools;

  return [...tools].sort((a, b) => {
    const valA = a[sortConfig.key];
    const valB = b[sortConfig.key];

    if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
    if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });
}
