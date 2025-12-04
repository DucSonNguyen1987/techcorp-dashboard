// Import des modules necessaires
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";

// Import des pages
import Dashboard from './pages/Dashboard.jsx';
import Tools from './pages/Tools.jsx';
import Analytics from './pages/Analytics.jsx';
import Settings from './pages/Settings.jsx';

// Composant principal de l'application
// Configure le router et définit les routes vers chaque page
export default function App() {

  return (
    <Router>
      <Routes>
        {/* Route vers Dashboard */}
        <Route path="/" element={<Dashboard/>} />
        {/* Route vers Tools */}
        <Route path="/tools" element={<Tools/>} />
        {/* Route vers Analytics */}
        <Route path="/analytics" element={<Analytics/>} />
        {/* Route vers Settings */}
        <Route path="/settings" element={<Settings/>} />

      </Routes>
    </Router>

  );
}

