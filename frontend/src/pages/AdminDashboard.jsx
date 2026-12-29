
import "./AdminDashboard.css";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
function AdminDashboard() {
 

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  
  const metrics = [
    {
      number: "01",
      title: "Connected devices",
      value: "--",
      unit: "DEVICES",
      description: "Campus connection overview",
      icon: "◉"
    },
    {
      number: "02",
      title: "Network performance",
      value: "--",
      unit: "SCORE",
      description: "Overall campus performance",
      icon: "⌁"
    },
    {
      number: "03",
      title: "Active reports",
      value: "--",
      unit: "REPORTS",
      description: "Student-reported issues",
      icon: "↗"
    },
    {
      number: "04",
      title: "Campus coverage",
      value: "--",
      unit: "AREAS",
      description: "Monitored campus locations",
      icon: "⌖"
    }
  ];

  return (
    <main className="admin-shell">
      <div className="admin-frame">

       <Navbar />

        {/* Hero */}
        <section className="admin-hero">
          <div className="admin-orb" />

          <div className="admin-hero-copy">
            <p className="admin-eyebrow">
              CAMPUS NETWORK CONTROL / 001
            </p>

            <h1>
              Control
              <br />
              <span>the network.</span>
              <br />
              Own the overview.
            </h1>

            <p className="admin-intro">
              Welcome back, {user.name || "Administrator"}.
              <br />
              Monitor your campus connectivity from one command center.
            </p>
          </div>

          <div className="admin-live-card">
            <span>SYSTEM OVERVIEW</span>
            <strong>AWAITING DATA</strong>
            <small>Monitoring services will appear here.</small>
          </div>
        </section>

        {/* Metrics */}
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <p className="admin-eyebrow">01 / CAMPUS INTELLIGENCE</p>
              <h2>Network overview.</h2>
            </div>

            <span className="admin-section-tag">
              LIVE DATA PENDING
            </span>
          </div>

          <div className="admin-metrics-grid">
            {metrics.map((metric) => (
              <article className="admin-metric-card" key={metric.number}>
                <div className="admin-metric-top">
                  <span>{metric.number} / 04</span>
                  <span className="admin-metric-icon">
                    {metric.icon}
                  </span>
                </div>

                <div>
                  <p>{metric.title}</p>

                  <div className="admin-metric-value">
                    {metric.value}
                    <small>{metric.unit}</small>
                  </div>

                  <span className="admin-metric-description">
                    {metric.description}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Management */}
        <section className="admin-management">
          <div className="admin-management-main">
            <p className="admin-eyebrow">
              02 / CONTROL PANEL
            </p>

            <h2>
              Manage your
              <br />
              campus network.
            </h2>

            <p>
              Access campus coverage, inspect network history
              and manage student-reported connectivity issues.
            </p>

            <Link to="/network-map" className="admin-main-link">
              EXPLORE CAMPUS ↗
            </Link>
          </div>

          <div className="admin-action-grid">

            <Link to="/network-map" className="admin-action-card">
              <span>01</span>
              <strong>Campus map</strong>
              <small>Buildings, floors and coverage</small>
              <b>↗</b>
            </Link>

            <Link to="/network-history" className="admin-action-card">
              <span>02</span>
              <strong>Network analytics</strong>
              <small>Measurements and performance</small>
              <b>↗</b>
            </Link>

            <Link to="/reports" className="admin-action-card">
              <span>03</span>
              <strong>Issue management</strong>
              <small>Review connectivity reports</small>
              <b>↗</b>
            </Link>

            <Link to="/profile" className="admin-action-card">
              <span>04</span>
              <strong>Admin profile</strong>
              <small>Account information</small>
              <b>↗</b>
            </Link>

          </div>
        </section>

       
        

      </div>
    </main>
  );
}

export default AdminDashboard;
