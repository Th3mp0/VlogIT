import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) return;

    const res = await forgotPassword(email);
    if (res.success) {
      setSent(true);
    } else {
      setError(res.message || "Nu exista niciun cont asociat acestui e-mail.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Reset Password</h2>
        {error && <p className="auth-error">{error}</p>}

        {sent ? (
          <p className="auth-success">
            Un link de resetare a parolei a fost trimis catre <strong>{email}</strong>.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <span className="input-icon">✉</span>
              <input
                type="email"
                placeholder="Introdu adresa de e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="auth-submit-btn">
              Trimite link
            </button>
          </form>
        )}

        <div className="auth-links">
          <p className="switch-auth-text">
            Inapoi la <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}