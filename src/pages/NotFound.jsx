import { Link } from "react-router-dom";
import "../assets/NotFound.css";

export default function NotFound() {
  return (
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <h2 className="notfound-subtitle">Page introuvable</h2>

      <p className="notfound-text">
        La page que vous cherchez n’existe pas ou a été déplacée.
      </p>

      <Link to="/" className="notfound-link">
        Retour à l’accueil
      </Link>
    </div>
  );
}