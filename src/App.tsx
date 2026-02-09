import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import Today from "./pages/Today";
import PillBox from "./pages/PillBox";
import History from "./pages/History";
import Account from "./pages/Account";

function NavIconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function NavIconPill() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.5 10.5L13.5 13.5" />
      <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
      <path d="M8 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
    </svg>
  );
}

function NavIconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function NavIconUser() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function BottomNav() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bottom-nav" role="navigation">
      <NavLink to="/" className={`nav-link ${isActive("/") ? "active" : ""}`} end>
        <NavIconCalendar />
        Today
      </NavLink>
      <NavLink to="/pillbox" className={`nav-link ${isActive("/pillbox") ? "active" : ""}`}>
        <NavIconPill />
        PillBox
      </NavLink>
      <NavLink to="/history" className={`nav-link ${isActive("/history") ? "active" : ""}`}>
        <NavIconClock />
        History
      </NavLink>
      <NavLink to="/account" className={`nav-link ${isActive("/account") ? "active" : ""}`}>
        <NavIconUser />
        Account
      </NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Today />} />
            <Route path="/pillbox" element={<PillBox />} />
            <Route path="/history" element={<History />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
