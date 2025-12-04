import { Link, NavLink } from "react-router-dom";
import { Settings, ChevronDown } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "../utilities/ThemeToggle";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="mt-4 sticky top-0 z-20 border-b border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-neutral-950/80 backdrop-blur px-[5%] transition-colors duration-300">
      <div className="max-w-7xl py-3 flex items-center justify-between">
        {/* Gauche : Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center">
            ⚡
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">
            TechCorp
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex space-x-8 text-sm font-medium text-gray-900 dark:text-white">
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/tools">Tools</NavLink>
            <NavLink to="/analytics">Analytics</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
          <input
            className="w-72 max-w-full px-3 py-2 rounded-md bg-gray-200 dark:bg-white/5 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 dark:focus:ring-white/20"
            placeholder="Search tools..."
          />
        </div>

        {/* Actions (desktop + mobile) */}
        <div className="flex items-center gap-4">
          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-white/5 text-gray-800 dark:text-gray-200"
          >
            ☰
          </button>

          {/* Dark/Light toggle */}
          <ThemeToggle />

          {/* Avatar + settings (desktop only) */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink
              to="/settings"
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-white/5 text-gray-800 dark:text-gray-200"
            >
              <Settings size={20} />
            </NavLink>
            <img
              alt="avatar"
              src="https://avatars.githubusercontent.com/u/1?v=4"
              className="h-6 w-6 rounded-full object-cover ring-1 ring-gray-300 dark:ring-white/10"
            />
            <ChevronDown size={20} className="text-gray-500 dark:text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-gray-200 dark:bg-neutral-900 overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-4 p-4 text-gray-900 dark:text-white items-center">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/tools" onClick={() => setMenuOpen(false)}>Tools</NavLink>
          <NavLink to="/analytics" onClick={() => setMenuOpen(false)}>Analytics</NavLink>
          <NavLink to="/settings" onClick={() => setMenuOpen(false)}>Settings</NavLink>
          {/* Dark/Light toggle aussi dans le menu mobile */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
