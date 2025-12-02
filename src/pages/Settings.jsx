import Layout from '../components/Layout';

// Page Settings : permet de gérer les préférences et configurations

export default function Settings () {
    return (
        <Layout>
            {/* Titre Principal */}
            <h1 className='text-2xl font-semibold text-white mb-6'>
                Settings
            </h1>

            {/* Section des préférences */}
            <div className='space-y-6'>
                {/* Préférence : Thème */}
                <div className='rounded-xl border border-white/10 bg-white/5 p-4'>
                    <h2 className='text-sm font-medium text-gray-300 mb-2'>
                        Thème
                    </h2>
                    <select className='px-3 py-2 rounded-md bg-white/5 text-sm text-white focus:ring-1 focus:ring-white/20'>
                        <option>Dark</option>
                        <option>Light</option>
                        <option>System</option>
                    </select>
                </div>

                {/* Préférence: Notifications */}
                <div className='rounded-xl border border-white/10 bg-white/5 p-4'>
                    <h2 className='text-sm font-medium text-gray-300 mb-2'>
                        Notifications
                    </h2>
                    <label className='fle items-center gap-2 text-sm test-gray-300'>
                        <input type='checkbox' className='rounded bg-white/5' defaultChecked />
                        Enabled email notifications
                    </label>
                    <label className='flex items-center gap-2 text-sm text-gray-300 mt-2'>
                        <input type='checkbox' className='rounded bg-white/5' />
                        Enable push notifications
                    </label>
                </div>

                {/* Préférence: Langue */}
                <div className='rounded-xl border border-white/10 bg-white/5 p-4'>
                    <h2 className='text-sm font-medium text-gray-300 mb-2'>
                        language
                    </h2>
                    <select className='px-3 py-2 rounded-md bg-white/5 text-sm text-white focus: outline-none focus: ring-1 focus:ring-white/20'>
                        <option>English</option>
                        <option>Français</option>
                        <option>Deutsch</option>
                        <option>Español</option>
                    </select>
                </div>
            </div>
        </Layout>
    );
}
