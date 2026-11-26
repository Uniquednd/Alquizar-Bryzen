import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div><Link className="footer-brand" to="/">Bryzen Alquizar<span>.</span></Link><p>Learning, building, and getting better one project at a time.</p></div>
        <div className="footer-links"><a href="https://github.com/Uniquednd" target="_blank" rel="noreferrer">GitHub ↗</a><a href="mailto:202310862@gordoncollege.edu.ph">Email ↗</a></div>
        <p className="copyright">© {new Date().getFullYear()} Bryzen Alquizar</p>
      </div>
    </footer>
  );
}