export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className={`project-art project-art-${index + 1}`} role="img" aria-label={project.imageAlt}>
        <div className="art-window"><div className="art-window-bar"><i></i><i></i><i></i><span>{project.artLabel}</span></div><div className="art-window-content"></div></div>
        <span className="art-index">0{index + 1}</span>
      </div>
      <div className="project-card-body">
        <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
        <h2>{project.title}</h2><p>{project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">View project <span aria-hidden="true">↗</span></a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>}
          {project.note && <span className="project-note">{project.note}</span>}
        </div>
      </div>
    </article>
  );
}