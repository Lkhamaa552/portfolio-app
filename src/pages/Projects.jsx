import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <ul className="stack">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      {/* Each card links to its own detail page: /projects/1, /projects/2, ... */}
      <Link to={`/projects/${project.id}`} className="more">View details →</Link>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const options = ['All', ...new Set(projects.flatMap((p) => p.tech))];
  const visible = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <>
      <h1 className="page-title">Projects</h1>
      <div className="filters" role="group" aria-label="Filter by technology">
        {options.map((o) => (
          <button key={o} type="button" className={o === filter ? 'filter active' : 'filter'}
            aria-pressed={o === filter} onClick={() => setFilter(o)}>
            {o}
          </button>
        ))}
      </div>
      <p className="muted">Showing {visible.length} of {projects.length} projects</p>
      <div className="project-grid">
        {visible.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </>
  );
}

export default Projects;