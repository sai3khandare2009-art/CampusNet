
import "./Profile.css";
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

 let user;

try {
  user = JSON.parse(localStorage.getItem("user") || "{}");
} catch {
  user = {};
}

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <main className="profile-shell">
      <div className="profile-frame">

        <header className="profile-header">
          <Link to={user.role === "admin" ? "/admin-dashboard" : "/student-dashboard"}>
            CAMPUSNET<span>.</span>
          </Link>

          <button onClick={handleLogout}>LOG OUT ↗</button>
        </header>

        <section className="profile-hero">
          <p className="profile-eyebrow">CAMPUSNET / ACCOUNT</p>
          <h1>Personal<br /><span>space.</span></h1>
          <p>Manage your account information and profile.</p>
        </section>

        <section className="profile-card">
          <div className="profile-avatar">
            {(user.name || "U").charAt(0).toUpperCase()}
          </div>

          <div className="profile-details">
            <p className="profile-eyebrow">ACCOUNT INFORMATION</p>
            <h2>{user.name || "User"}</h2>

            <div className="profile-detail-row">
              <span>FULL NAME</span>
              <strong>{user.name || "Not available"}</strong>
            </div>

            <div className="profile-detail-row">
              <span>EMAIL ADDRESS</span>
              <strong>{user.email || "Not available"}</strong>
            </div>

            <div className="profile-detail-row">
              <span>ACCOUNT ROLE</span>
              <strong>{user.role || "Not available"}</strong>
            </div>
          </div>
        </section>

        <footer className="profile-footer">
          <Link to={user.role === "admin" ? "/admin-dashboard" : "/student-dashboard"}>
            ← BACK TO DASHBOARD
          </Link>
          <span>© CAMPUSNET 2026</span>
        </footer>

      </div>
    </main>
  );
}

export default Profile;
