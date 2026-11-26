const skills = [
  { title: "Web fundamentals", items: "HTML · CSS · JavaScript" },
  { title: "Frontend", items: "React · Responsive layouts" },
  { title: "Programming", items: "C / C++ · Java · Problem solving" },
  { title: "IT foundations", items: "Networking · IP addressing · Subnetting" },
];

export default function About() {
  return (
    <div className="container inner-page">
      <section className="page-heading"><span className="section-kicker">A LITTLE CONTEXT</span><h1>About <span className="gradient-text">me.</span></h1><p>Student today, developer in progress — learning through curiosity, practice, and projects.</p></section>
      <section className="about-grid">
        <div className="about-story"><div className="story-number">01 / WHO I AM</div><h2>Learning the craft,<br />one challenge at a time.</h2><p>I'm Bryzen Alquizar, a Bachelor of Science in Information Technology student. My studies have introduced me to programming, web technologies, and computer networking, and I'm continuing to develop those skills through hands-on exercises and academic projects.</p><p>I enjoy understanding how things work and turning what I learn into practical results. I'm especially interested in frontend development, where thoughtful design and functional code come together to create a clear user experience.</p><div className="about-values"><span>Curiosity</span><span>Consistency</span><span>Problem solving</span></div></div>
        <aside className="about-aside"><div className="aside-symbol">BA<span>.</span></div><p className="aside-quote">“Good work comes from asking questions, staying patient, and being willing to improve.”</p><span className="aside-caption">A principle I bring to learning and building.</span></aside>
      </section>
      <section className="skills-section"><div className="section-heading-row"><div><span className="section-kicker">TOOLS & FOUNDATIONS</span><h2>Skills I'm developing</h2></div><p>My current toolkit, built through coursework and practice.</p></div><div className="skills-grid">{skills.map((skill, i) => <article className="skill-card" key={skill.title}><span>0{i + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p></article>)}</div></section>
      <section className="learning-note"><span className="section-kicker">WHAT'S NEXT</span><h2>Keep learning.<br /><span className="muted-heading">Keep making things.</span></h2><p>I'm focused on strengthening my fundamentals, improving the quality of my projects, and becoming a more thoughtful developer.</p></section>
    </div>
  );
}