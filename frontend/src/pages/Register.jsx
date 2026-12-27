
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Register() {
  const navigate = useNavigate();

  const [step, setStep] = useState("register");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // STEP 1: Register student
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      setStep("verify");

      setMessage(
        response.data.message ||
          "OTP sent to your email. Please verify your account."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/verify-email", {
        email,
        otp,
      });

      setMessage(
        response.data.message ||
          "Email verified successfully!"
      );

      setTimeout(() => {
        navigate("/login", {
          state: {
            message: "Email verified! You can now sign in.",
          },
        });
      }, 1200);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Resend OTP
  const handleResend = async () => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/resend-otp", {
        email,
      });

      setMessage(
        response.data.message ||
          "A new OTP has been sent."
      );

      setOtp("");

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to resend OTP."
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
          <span className="eyebrow">
            CAMPUS NETWORK INTELLIGENCE
          </span>

          <h1>
            {step === "register" ? (
              <>
                JOIN THE
                <br />
                <span>NETWORK.</span>
              </>
            ) : (
              <>
                VERIFY
                <br />
                <span>YOUR EMAIL.</span>
              </>
            )}
          </h1>

          <p>
            {step === "register"
              ? "Create your student account and experience smarter campus connectivity."
              : "One final step. Verify your email address to activate your CampusNet account."}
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
          <span>
            {step === "register"
              ? "NEW ACCOUNT"
              : "EMAIL VERIFICATION"}
          </span>

          <span className="login-version">
            CAMPUSNET / 02
          </span>
        </div>

        {step === "register" ? (
          <form
            className="login-form"
            onSubmit={handleRegister}
          >
            <div>
              <span className="form-label">
                STUDENT REGISTRATION
              </span>

              <h2>Create account.</h2>

              <p>Enter your details to join CampusNet.</p>
            </div>

            <div className="form-group">
              <label htmlFor="name">FULL NAME</label>

              <input
                id="name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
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
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            {error && (
              <p role="alert" style={{ color: "#ff7777" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "SENDING OTP..." : "CONTINUE"}
              <span>↗</span>
            </button>

            <p className="register-link">
              Already registered?{" "}
              <Link to="/login">Sign in</Link>
            </p>

            <div className="login-footer">
              <span>SECURE CAMPUS ACCESS</span>
              <span>© CAMPUSNET 2026</span>
            </div>
          </form>
        ) : (
          <form
            className="login-form"
            onSubmit={handleVerify}
          >
            <div>
              <span className="form-label">
                ONE-TIME PASSWORD
              </span>

              <h2>Verify email.</h2>

              <p>
                Enter the six-digit OTP sent to:
                <br />
                <strong>{email}</strong>
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="otp">ENTER OTP</label>

              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                maxLength={6}
                required
              />
            </div>

            {error && (
              <p role="alert" style={{ color: "#ff7777" }}>
                {error}
              </p>
            )}

            {message && (
              <p role="status" style={{ color: "#999" }}>
                {message}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading || otp.length !== 6}
            >
              {loading ? "VERIFYING..." : "VERIFY EMAIL"}
              <span>↗</span>
            </button>

            <button
              type="button"
              className="login-button"
              onClick={handleResend}
              disabled={loading}
            >
              RESEND OTP
            </button>

            <p className="register-link">
              Wrong email?{" "}
              <button
                type="button"
                onClick={() => {
                  setStep("register");
                  setOtp("");
                  setError("");
                  setMessage("");
                }}
              >
                Go back
              </button>
            </p>

            <div className="login-footer">
              <span>SECURE CAMPUS ACCESS</span>
              <span>© CAMPUSNET 2026</span>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

export default Register;
