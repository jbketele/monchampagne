import { Link } from "react-router-dom";
import "../assets/menu.css";
import logo from "../assets/champ-logo.png";

export default function Menu() {
  return (
    <nav className="menu">
      <ul className="menu-links">
        <li><Link to="/">
        <img className="logo" src={logo} alt="Logo Champagne" />
        </Link></li>        
        <li><Link to="/qui-sommmes-nous">Qui sommes-nous</Link></li>
        <li><Link to="/nos-champagnes">Nos Champagnes</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}