import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const openMenu = () => setMenuOpen(true);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 850) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="navHeader">
      <div className="container nav">
        <Link to="/" className="navLogo">
          shifra
        </Link>

        <nav className="navLinks">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/mypath">My Path</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="navActions">
          <NavLink to="/login" className="navLogin">
            Login
          </NavLink>
          <NavLink to="/signup" className="navBtn">
            Sign Up
          </NavLink>

          <button
            type="button"
            className="navMenuIcon"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={openMenu}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>

      <div
        className={`navOverlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      ></div>

      <div className={`mobileMenu ${menuOpen ? "show" : ""}`}>
        <div className="mobileMenuTop">
          <Link to="/" className="mobileMenuLogo" onClick={closeMenu}>
            shifra
          </Link>

          <button
            type="button"
            className="closeMenu"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <nav className="mobileMenuLinks">
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/courses" onClick={closeMenu}>
            Courses
          </NavLink>
          <NavLink to="/mypath" onClick={closeMenu}>
            My Path
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>

        <div className="mobileMenuActions">
          <NavLink to="/login" className="mobileLogin" onClick={closeMenu}>
            Login
          </NavLink>
          <NavLink to="/signup" className="mobileBtn" onClick={closeMenu}>
            Sign Up
          </NavLink>
        </div>
      </div>
    </header>
  );
}