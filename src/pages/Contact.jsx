export default function Contact() {
  return (
    <div className="container inner-page contact-page">
      <section className="page-heading"><span className="section-kicker">LET'S CONNECT</span><h1>Have a question?<br /><span className="gradient-text">Let's talk.</span></h1><p>For academic collaboration, project discussions, or opportunities to learn, you can reach me through the links below.</p></section>
      <section className="contact-grid">
        <a className="contact-card" href="mailto:202310862@gordoncollege.edu.ph"><span className="contact-label">EMAIL</span><span className="contact-main">202310862@gordoncollege.edu.ph</span><span className="contact-arrow">↗</span><span className="contact-sub">Send me an email</span></a>
        <a className="contact-card" href="https://github.com/Uniquednd" target="_blank" rel="noreferrer"><span className="contact-label">GITHUB</span><span className="contact-main">@Uniquednd</span><span className="contact-arrow">↗</span><span className="contact-sub">Explore my repositories</span></a>
      </section>
      <div className="contact-bottom"><div className="contact-orb">✳</div><div><span className="section-kicker">THANKS FOR STOPPING BY</span><h2>Every good connection<br />starts with a hello.</h2></div></div>
    </div>
  );
}