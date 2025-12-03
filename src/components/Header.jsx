import { Link, NavLink } from "react-router-dom";
import { Bell, Sun, Settings, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="mt-4 sticky top-0 z-20 border-white/10 bg-neutral-950/80 backdrop-blur px-[5%]">
      <div className="max-w-7xl py-3 grid grid-cols-3 items-center gap-12">

        {/* Gauche : Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center">
              ⚡
            </div>
            <span className="font-semibold text-white">TechCorp</span>
          </Link>
        </div>

        {/* Centre : Navigation desktop */}
        <div className="hidden md:flex items-center justify-between gap-8 min-w-0">
          <nav className="flex space-x-8 text-sm font-medium text-white">
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/tools">Tools</NavLink>
            <NavLink to="/analytics">Analytics</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
          <input
            className="w-72 max-w-full px-3 py-2 rounded-md bg-white/5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-white/20"
            placeholder="Search tools..."
          />
        </div>

        {/* Centre : Burger mobile */}
        <div className="flex md:hidden justify-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-md hover:bg-white/5 text-gray-200"
          >
            ☰
          </button>
        </div>

        {/* Droite : Actions */}
        <div className="flex items-center gap-4 justify-end">
          <button className="p-2 rounded-md hover:bg-white/5 text-gray-200">
            <Sun size={20} />
          </button>
          <NavLink to="/settings" className="p-2 rounded-md hover:bg-white/5 text-gray-200">
            <Settings size={20} />
          </NavLink>
          <button className="relative p-2 rounded-md hover:bg-white/5 text-gray-200">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500" />
          </button>
          <div className="flex items-center gap-1">
            <img
              alt="avatar"
              src="https://avatars.githubusercontent.com/u/1?v=4"
              className="h-6 w-6 rounded-full object-cover ring-1 ring-white/10"
            />
            <ChevronDown size={20} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Menu mobile vertical avec animation */}
      <div
        className={`md:hidden bg-neutral-900 overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-4 p-4 text-white items-center">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/tools" onClick={() => setMenuOpen(false)}>Tools</NavLink>
          <NavLink to="/analytics" onClick={() => setMenuOpen(false)}>Analytics</NavLink>
          <NavLink to="/settings" onClick={() => setMenuOpen(false)}>Settings</NavLink>
        </div>
      </div>
    </header>
  );
}
