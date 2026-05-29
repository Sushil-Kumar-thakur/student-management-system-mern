import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStats } from "../api/students";
import { Stats } from "../types";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (!stats) return <div className="empty-state">Failed to load dashboard</div>;

  const maxDept = Math.max(...stats.byDepartment.map((d) => d.count), 1);

  return (
    <>
      <div className={`role-banner role-banner-${user?.role}`}>
        <div>
          <strong>{isAdmin ? "Admin Panel" : "Teacher Panel"}</strong>
          <p>
            {isAdmin
              ? "Full access: manage students, delete records, and user accounts."
              : "You can view, add, and edit students. Deleting students and managing users requires admin access."}
          </p>
        </div>
        {isAdmin && (
          <Link to="/users" className="btn btn-outline btn-sm">Manage Users</Link>
        )}
      </div>

      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>Overview of student records and enrollment statistics</p>
        </div>
        <Link to="/students" className="btn btn-primary">Manage Students</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <div className="value">{stats.total}</div>
        </div>
        <div className="stat-card success">
          <h3>Active</h3>
          <div className="value">{stats.active}</div>
        </div>
        <div className="stat-card warning">
          <h3>Inactive</h3>
          <div className="value">{stats.inactive}</div>
        </div>
        <div className="stat-card danger">
          <h3>Graduated</h3>
          <div className="value">{stats.graduated}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Students by Department</h3>
        </div>
        <div className="dept-chart">
          {stats.byDepartment.length === 0 ? (
            <div className="empty-state">No department data yet</div>
          ) : (
            stats.byDepartment.map((dept) => (
              <div key={dept._id} className="dept-bar">
                <span>{dept._id}</span>
                <div className="dept-bar-track">
                  <div className="dept-bar-fill" style={{ width: `${(dept.count / maxDept) * 100}%` }} />
                </div>
                <span>{dept.count}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
