import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSent(true);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Reset Password</h2>

        {sent ? (
          <p className="auth-success">
            Un link de resetare a parolei a fost trimis către <strong>{email}</strong>.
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
            Înapoi la <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}