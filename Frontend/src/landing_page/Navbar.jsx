import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Css/Navbar.css";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    ["About", "/about"],
    ["Products", "/products"],
    ["Pricing", "/pricing"],
    ["Support", "/support"],
    ["Signup", "/signup"],
    ["login", "/login"],
  ];
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom fixed-top site-navbar">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={() => setMenuOpen(false)}>
          <img className="logo" src='./public/media/Images/logo.svg' alt="Company logo" />
        </Link>
        <button
          className={`navbar-toggler menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="main-navigation"
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
        >
          <ul className="navbar-nav ms-lg-auto">
            {navLinks.map(([label, path]) => (
              <li className="nav-item" key={path}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to={path}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;