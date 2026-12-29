
import "./Navbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const isAdmin = user.role === "admin";

  const links = [
    {
      label: "OVERVIEW",
      path: isAdmin ? "/admin-dashboard" : "/student-dashboard"
    },
    { label: "CAMPUS MAP", path: "/network-map" },
    { label: isAdmin ? "ANALYTICS" : "HISTORY", path: "/network-history" },
    { label: isAdmin ? "ISSUES" : "REPORTS", path: "/reports" },
    { label: "PROFILE", path: "/profile" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <header className="cn-navbar">
      <Link
        className="cn-nav-logo"
        to={isAdmin ? "/admin-dashboard" : "/student-dashboard"}
      >
        CAMPUSNET<span>.</span>
      </Link>

      <nav className="cn-nav-links">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path
                ? "cn-nav-link active"
                : "cn-nav-link"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button className="cn-nav-logout" onClick={handleLogout}>
        LOG OUT ↗
      </button>
    </header>
  );
}

export default Navbar;
