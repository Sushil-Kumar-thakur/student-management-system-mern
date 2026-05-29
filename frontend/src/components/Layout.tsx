import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="rgba(255,255,255,0.2)" />
            <path d="M8 24V12l8-4 8 4v12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <h1>SMS Portal</h1>
            <span>Student Management</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Dashboard
          </NavLink>
          <NavLink to="/students" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Students
          </NavLink>
          {isAdmin && (
            <NavLink to="/users" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              Users
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <strong>{user?.name}</strong>
            <span className={`role-badge role-badge-${user?.role}`}>{user?.role}</span>
            <span className="user-email">{user?.email}</span>
          </div>
          <button className="btn btn-outline" style={{ width: "100%", color: "black", borderColor: "rgba(255,255,255,0.3)" }} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
