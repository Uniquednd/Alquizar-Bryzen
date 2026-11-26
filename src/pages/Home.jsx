import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page-home">
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> BSIT STUDENT · ASPIRING DEVELOPER</div>
          <h1>Building ideas<br />into <span className="gradient-text">something useful.</span></h1>
          <p className="hero-intro">Hi, I'm <strong>Bryzen Alquizar</strong> — an Information Technology student exploring web development, programming, and the ways technology can make everyday tasks easier.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link><Link className="button button-secondary" to="/contact">Get in touch</Link></div>
          <div className="hero-footnote"><span>BA</span><p>Curious by nature.<br />Always learning by building.</p></div>
        </div>
        <div className="hero-visual" aria-label="Decorative abstract portfolio artwork">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="visual-glow"></div>
          <div className="visual-card visual-card-main"><span className="code-label">A LITTLE ABOUT MY APPROACH</span><div className="code-lines"><i></i><i></i><i></i><i></i><i></i></div><div className="visual-card-bottom"><span>Curiosity</span><span>→</span><span>Creation</span></div></div>
          <div className="floating-chip chip-top">&lt; code /&gt;</div><div className="floating-chip chip-bottom"><span className="status-dot"></span> Open to learning</div><div className="visual-star star-one">✳</div><div className="visual-star star-two">✦</div>
        </div>
      </section>
      <section className="intro-strip"><div className="container strip-inner"><span>WHAT I'M INTO</span><p>Frontend development <b>·</b> Programming <b>·</b> UI thinking <b>·</b> Problem solving</p></div></section>
      <section className="home-next container"><div><span className="section-kicker">A QUICK INTRODUCTION</span><h2>Technology is more than code.<br /><span className="muted-heading">It's a way to solve problems.</span></h2></div><div className="next-copy"><p>I'm building my foundation through coursework and practical projects. I value clear design, understandable code, and steady improvement.</p><Link className="text-link" to="/about">More about me <span aria-hidden="true">→</span></Link></div></section>
    </div>
  );
}