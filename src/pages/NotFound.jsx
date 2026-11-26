import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="container not-found"><span className="section-kicker">ERROR 404</span><h1>Well, this is<br /><span className="gradient-text">a dead end.</span></h1><p>The page you're looking for doesn't exist or may have moved. Let's get you back on track.</p><Link className="button button-primary" to="/">Back to home <span aria-hidden="true">↗</span></Link></section>;
}