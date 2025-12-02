import Layout from '../components/Layout';
import KpiCard from '../components/KpiCard';


// Page Dashboard : affiche les KPI Cards et le tableau des outils internes

export default function Dashboard() {
    return (
        <Layout>
            {/* Titre principal */}
            <h1 className='text-2xl font-semibold text-white mb-6'>
                Internal Tools Dashboard
            </h1>

            {/* Section KPI Cards */}
            {/* Grille responsive: 1 col sur mobile, 2 sur tablette, 4 sur desktop */}

            <div className='grid grid-cols-1 md:grid-cols-2 lg: grid-cols-4 gap-4 mb-8'>
                <KpiCard
                    label="Monthly Budget"
                    value="€28,750 / €30k"
                    sub="+12% from last month"
                    gradient="from-pink-500 via-purple-500 to-blue-500"
                />
                <KpiCard
                    label="Active Tools"
                    value="12 / 15"
                    sub="3 pending updates"
                    gradient="from-green-500 to-emerald-500"
                />
                <KpiCard
                    label="Departments"
                    value="8"
                    sub="HR, Finance, Tech, Sales..."
                    gradient="from-yellow-500 to-orange-500"
                />
                <KpiCard
                    label="Cost per User"
                    value="€120"
                    sub="Down 5% this quarter"
                    gradient="from-blue-500 to-cyan-500"
                />
            </div>

            {/* Tableau des outils internes */}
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
            <tr>
              <td className="px-4 py-2 text-white">Slack</td>
              <td className="px-4 py-2">Communication</td>
              <td className="px-4 py-2">Active</td>
              <td className="px-4 py-2">€500</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-white">Jira</td>
              <td className="px-4 py-2">Tech</td>
              <td className="px-4 py-2">Active</td>
              <td className="px-4 py-2">€750</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-white">Salesforce</td>
              <td className="px-4 py-2">Sales</td>
              <td className="px-4 py-2">Pending Update</td>
              <td className="px-4 py-2">€1,200</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-white">Workday</td>
              <td className="px-4 py-2">HR</td>
              <td className="px-4 py-2">Active</td>
              <td className="px-4 py-2">€900</td>
            </tr>
          </tbody>
        </table>
      </div>

        </Layout>
    )
}