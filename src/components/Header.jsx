import { Bell, Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
    return (
        <header className="sticky top-0 z-20 border-white/10 bg-neutral-950/80 backdrop-blur">
            <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className='h-6 w-6 rounded bg-gradient-to-br from-purple via-blue-500 to-pink-500' />
                    <span className="font semi-bold text-white">TechCorp</span>
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex ml-6 gap-4 text-sm">
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-white" : "text-gray-400 hover:text-white"}>Dashboard</NavLink>
                    <NavLink to="/tools" className={({ isActive }) => isActive ? "text-white" : "text-gray-400 hover:text-white"}>Tools</NavLink>
                    <NavLink to="/analytics" className={({ isActive }) => isActive ? "text-white" : "text-gray-400 hover:text-white"}>Analytics</NavLink>
                </nav>

                {/* Barre de recherche */}
                <input
                    className="ml-auto hidden md:block -72 px-3 py-2 rounded-md bg-white/5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
                    placeholder="Search in"
                />

                {/* Notifications */}
                <button className="relative p-2 rounded-md hover:bg-white/5 text-gray-200">
                    <Bell size={18} />
                    <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded bg-pink-500 text-white">3</span>
                </button>


                {/* Avatar */}
                <img
                    alt="avatar"
                    className="h-8 w-8 rounded-full ring-1 ring-white/10"
                    src="https://avatars.githubusercontent.com/u/1?v=4"
                    />

            </div>
        </header>
    )
}
