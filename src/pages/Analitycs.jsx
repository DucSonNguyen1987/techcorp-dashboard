import Layout from "../components/Layout";

// Page Analytics : affichage de statistiques et graphiques

export default function Analytics() {
    return (
        <Layout>
            {/* Titre Principal */}
            <h1 className="text-2xl font-semibold text-hite mb-6">
                Analytics
            </h1>

            {/* Section des graphiques */}
            <div className="grid grid-cols-1 md:gird-cols-2 gap-6">
                {/* Carte graphique 1 */}
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h2 className="text-sm font-medium text-gray-300 mb-2">
                        Monthly Expenses Trend
                    </h2>
                    <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
                        {/* Ici viendra un graphique 1 */}
                        Chart Placeholder
                    </div>
                </div>

                 {/* Carte graphique 2 */}
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <h2 className="text-sm font-medium text-gray-300 mb-2">
                        Tools usage Distibution
                    </h2>
                    <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
                        {/* Ici viendra un graphique 2 */}
                        Chart Placeholder
                    </div>
                </div>

                 {/* Carte graphique 3 */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <h2 className="text-sm font-medium text-gray-300 mb-2">
            Department Costs Comparison
          </h2>
          <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
            {/* Ici viendra un graphique 3 */}
            Chart placeholder
          </div>
        </div>

        {/* Carte graphique 4 */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <h2 className="text-sm font-medium text-gray-300 mb-2">
            User Growth
          </h2>
          <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
            {/* Ici viendra un graphique 4 */}
            Chart placeholder
          </div>
        </div>

            </div>
        </Layout>
    )
}