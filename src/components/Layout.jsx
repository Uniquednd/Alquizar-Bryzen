import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

const titles = { "/": "Home", "/about": "About", "/projects": "Projects", "/contact": "Contact" };

export default function Layout() {
  const location = useLocation();
  useEffect(() => {
    document.title = `${titles[location.pathname] || "Page not found"} | Bryzen Alquizar`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" className="main-content"><Outlet /></main><Footer /></div>;
}