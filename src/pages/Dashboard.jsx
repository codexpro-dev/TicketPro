import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../utils/auth";
import { useToast } from "../context/ToastContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [stats, setStats] = useState({ total: 0, open: 0, in_progress: 0, closed: 0 });

  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem("tickets") || "[]");

    const totals = {
      total: savedTickets.length,
      open: savedTickets.filter((t) => t.status === "open").length,
      in_progress: savedTickets.filter((t) => t.status === "in_progress").length,
      closed: savedTickets.filter((t) => t.status === "closed").length,
    };
    setStats(totals);
  }, []);

  function handleLogout() {
    clearSession();
    showToast("✅ Logged out successfully", "success");
    navigate("/auth/login", { replace: true });
  }

  const handleTicketsClick = () => {
    const session = getSession();
    if (session?.role === "admin") {
      navigate("/admin/tickets");
    } else {
      navigate("/tickets");
    }
  };

  return (
    <main className="container dashboard-page" style={{ maxWidth: "1440px", margin: "0 auto" }}>
      <header className="dashboard-header">
        <h1>🎟️ Dashboard</h1>
        <button onClick={handleLogout} className="btn btn-outline">
          Logout
        </button>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <p>{stats.total}</p>
        </div>

        <div className="stat-card open">
          <h3>Open</h3>
          <p>{stats.open}</p>
        </div>

        <div className="stat-card in-progress">
          <h3>In Progress</h3>
          <p>{stats.in_progress}</p>
        </div>

        <div className="stat-card closed">
          <h3>Closed</h3>
          <p>{stats.closed}</p>
        </div>
      </section>

      <section className="tickets-link">
        <button onClick={handleTicketsClick} className="btn">
          Manage Tickets
        </button>
      </section>
    </main>
  );
}
