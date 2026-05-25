import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        CineVerse
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites ❤️</Link>
      </div>
    </nav>
  );
}

export default Navbar;