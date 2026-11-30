import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [nume, setNume] = useState("");
  const [telefon, setTelefon] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Parolele nu coincid.");
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("vlog_it_users") || "[]");
    if (savedUsers.some((u) => u.email === email)) {
      setError("Există deja un cont cu acest e-mail.");
      return;
    }

    const newUser = {
      id: "1",
      nume,
      telefon,
      email,
      password,
    };

    localStorage.setItem("vlog_it_users", JSON.stringify([...savedUsers, newUser]));
    navigate("/login");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Register</h2>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input
              type="text"
              placeholder="Nume"
              value={nume}
              onChange={(e) => setNume(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <span className="input-icon">📞</span>
            <input
              type="tel"
              placeholder="Telefon"
              value={telefon}
              onChange={(e) => setTelefon(e.target.value)}
              required
            />
          </div>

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

          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Register
          </button>
        </form>

        <div className="auth-links">
          <p className="switch-auth-text">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}