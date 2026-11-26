import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  function closeMenu() { setMenuOpen(false); }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/" aria-label="Bryzen Alquizar, home" onClick={closeMenu}>
          <span className="brand-mark">BA</span><span>Bryzen<span className="brand-dot">.</span></span>
        </NavLink>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span></span><span></span><span></span>
        </button>
        <nav id="primary-navigation" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} end={link.end} onClick={closeMenu}>{link.label}</NavLink>)}
          <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Let's talk <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  );
}