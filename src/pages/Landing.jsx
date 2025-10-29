import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Landing() {
  return (
    <main className="landing">
      <header className="landing-header">
        <Navbar />
      </header>

      <section className="hero">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>

        <div className="container hero-content">
          <div className="hero-text">
            <h1 id="hero-title">Smart Ticket Management</h1>
            <p className="tagline">
              Track, resolve, and manage your support tickets in one powerful
              dashboard — fast, simple, and secure.
            </p>
            <div className="cta">
              <Link to="/auth/signup" className="btn">
                Get Started
              </Link>
              <Link to="/auth/login" className="btn btn-outline">
                Login
              </Link>
            </div>
          </div>
        </div>

        <svg
          className="hero-wave"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#0b0b0b"
            fillOpacity="1"
            d="M0,192L80,165.3C160,139,320,85,480,90.7C640,96,800,160,960,186.7C1120,213,1280,203,1360,197.3L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>
      </section>

      <section className="features">
        <div className="container">
          <article className="feature-card">
            <h3>🎟️ Ticket Creation</h3>
            <p>
              Open new support tickets in seconds with validation and live
              feedback.
            </p>
          </article>

          <article className="feature-card">
            <h3>📊 Dashboard Insights</h3>
            <p>
              Get instant visibility into open, in-progress, and closed tickets.
            </p>
          </article>

          <article className="feature-card">
            <h3>🔐 Secure Access</h3>
            <p>
              Protect your workflow with secure session tokens and restricted
              routes.
            </p>
          </article>
        </div>
      </section>

    </main>
  );
}
