import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const savedUsers = JSON.parse(localStorage.getItem("vlog_it_users") || "[]");
    const foundUser = savedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const { password: _, ...safeUser } = foundUser;
      login(safeUser, "demo-jwt-token-" + Date.now());
      navigate("/");
      return;
    }

    if (email === "it@vlogit.ro" && password === "123456") {
      login(
        {
          id: "1",
          nume: "xXxL0rDm4k3rxXx",
          email: "it@vlogit.ro",
          telefon: "0712345678",
        },
        "demo-jwt-token-default"
      );
      navigate("/");
      return;
    }

    setError("Email sau parolă incorectă. (Cont demo: it@vlogit.ro / 123456)");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Log in</h2>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <span className="input-icon">✉</span>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Log in
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot-password" className="forgot-link">
            Forgot password?
          </Link>
          <p className="switch-auth-text">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}