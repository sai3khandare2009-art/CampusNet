import "./StudentDashboard.css";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <main className="student-shell">
      <div className="student-frame">
        {/* Top navigation */}
        <Navbar />

        {/* Hero section */}
        <section className="student-hero">
          <div className="student-orb" />

          <div className="student-hero-copy">
            <p className="student-eyebrow">YOUR DIGITAL CAMPUS EXPERIENCE</p>

            <h1>
              Stay
              <br />
              <span>connected.</span>
              <br />
              Stay ahead.
            </h1>

            <p className="student-intro">
              Welcome back, {user.name || "Student"}.
              <br />
              Explore your campus network from one place.
            </p>
          </div>

          <div className="student-network-badge">
            <span>NETWORK STATUS</span>
            <strong>AWAITING DATA</strong>
            <small>Live monitoring will appear here.</small>
          </div>
        </section>

        {/* Main feature section */}
        <section className="student-content">
          <div className="student-feature-card">
            <p className="student-eyebrow">01 / NETWORK OVERVIEW</p>

            <h2>
              Your campus.
              <br />
              Your connection.
            </h2>

            <p>
              Discover network performance, explore campus coverage and keep
              track of your connectivity.
            </p>

            <div className="student-feature-bottom">
              <span>MONITOR YOUR CONNECTION</span>
              <span>↗</span>
            </div>
          </div>

          <div className="student-info-grid">
            <Link to="/network-map" className="student-info-card">
              <span className="student-card-number">01</span>
              <span className="student-card-icon">⌖</span>
              <div>
                <small>EXPLORE</small>
                <h3>Campus map</h3>
                <p>Discover network coverage.</p>
              </div>
              <span className="student-card-arrow">↗</span>
            </Link>

            <Link to="/network-history" className="student-info-card">
              <span className="student-card-number">02</span>
              <span className="student-card-icon">◷</span>
              <div>
                <small>YOUR ACTIVITY</small>
                <h3>Network history</h3>
                <p>Review previous measurements.</p>
              </div>
              <span className="student-card-arrow">↗</span>
            </Link>

            <Link to="/reports" className="student-info-card">
              <span className="student-card-number">03</span>
              <span className="student-card-icon">↗</span>
              <div>
                <small>FEEDBACK</small>
                <h3>Report an issue</h3>
                <p>Tell us about connection problems.</p>
              </div>
              <span className="student-card-arrow">↗</span>
            </Link>
          </div>
        </section>

        
      </div>
    </main>
  );
}

export default StudentDashboard;
