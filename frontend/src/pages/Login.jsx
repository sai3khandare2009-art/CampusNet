import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      // Save authentication details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/student-dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to connect to the server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-left">
        <div className="login-brand">
          <span className="brand-symbol">C.</span>
          <span>CAMPUSNET</span>
        </div>

        <div className="login-content">
          <span className="eyebrow">CAMPUS NETWORK INTELLIGENCE</span>

          <h1>
            CONNECTED
            <br />
            <span>BY DESIGN.</span>
          </h1>

          <p>
            One platform to monitor, understand and improve your campus internet
            experience.
          </p>

          <div className="login-bottom">
            <span className="status-dot"></span>
            SMART CAMPUS. SMARTER CONNECTIVITY.
          </div>
        </div>

        <div className="login-decoration">CN.</div>
      </section>

      <section className="login-right">
        <div className="login-top">
          <span>WELCOME BACK</span>
          <span className="login-version">CAMPUSNET / 01</span>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <span className="form-label">YOUR ACCOUNT</span>
            <h2>Sign in.</h2>
            <p>Enter your credentials to access your dashboard.</p>
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              type="email"
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">PASSWORD</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {successMessage && (
            <p role="status" style={{ color: "#999" }}>
              {successMessage}
            </p>
          )}

          {error && (
            <p role="alert" style={{ color: "#ff7777" }}>
              {error}
            </p>
          )}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "SIGNING IN..." : "SIGN IN"}
            <span>↗</span>
          </button>

          <div className="login-footer">
            <span>SECURE CAMPUS ACCESS</span>
            <span>© CAMPUSNET 2026</span>
          </div>

          <p className="register-link">
            New to CampusNet? <a href="/register">Create an account</a>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
