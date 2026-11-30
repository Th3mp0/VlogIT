import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="home-brand-row">
          <h1 className="home-title">Vlog</h1>
          <img src="/logo-mare.png" alt="IT" className="home-logo-big" />
        </div>

        <p className="home-subtitle">
          {isAuthenticated
            ? `Bine ai revenit, ${user?.nume || "Vlogger"}! Descoperă cele mai noi vloguri IT sau postează chiar tu.`
            : "Platforma oficială de vloguri a departamentului de IT. Urmărește, apreciază și postează cele mai tari momente!"}
        </p>

        <div className="home-cta-group">
          <Link to="/search" className="home-btn-primary">
            Explorează Vloguri
          </Link>

          {!isAuthenticated ? (
            <Link to="/login" className="home-btn-secondary">
              Log in / Register
            </Link>
          ) : (
            <Link to="/profile" className="home-btn-secondary">
              Profilul Meu
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}