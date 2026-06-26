import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span>
          SkillPath <span className="gradient-text">AI</span>
        </span>
      </Link>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <Link to="/home" className="nav-btn-home">
          home
        </Link>
        <br></br>
        <Link to="/about" className="nav-btn-About">
          About
        </Link>
        <br></br>
        <Link to="/Contact" className="nav-btn-Contact">
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;