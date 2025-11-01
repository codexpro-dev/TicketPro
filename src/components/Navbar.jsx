import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getSession, clearSession } from "../utils/auth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const session = getSession();
  const role = session?.role || "user";

  const handleLogout = () => {
    clearSession();
    navigate("/landing");
  };

  const handleLogIn = () => {
    clearSession();
    navigate("/auth/login");
  };

  const handleTicketsClick = () => {
    navigate(role === "admin" ? "/admin/tickets" : "/tickets");
    setMenuOpen(false);
  };

  return (
    <nav className="app-navbar">
      <div className="container nav-inner">
        <h1 className="nav-logo">
          <Link to="/">TicketPro</Link>
        </h1>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </NavLink>
          <button onClick={handleTicketsClick} className="link-button">
            Tickets
          </button>
          <button onClick={session ? handleLogout : handleLogIn} className="btn btn-outline small">
            {session ? 'Logout' : 'Login'}
          </button>
        </div>
      </div>
    </nav>
  );
}
