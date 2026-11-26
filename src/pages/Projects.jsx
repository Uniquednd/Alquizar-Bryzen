import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <div className="container inner-page">
      <section className="page-heading"><span className="section-kicker">SELECTED WORK & PRACTICE</span><h1>Projects<span className="gradient-text">.</span></h1><p>A selection of academic work and practical exercises that reflect what I've been learning.</p></section>
      <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
      <div className="projects-foot"><span className="status-dot"></span><p>Project artwork is illustrative where original screenshots are not available. More work will be added as I continue building.</p></div>
    </div>
  );
}