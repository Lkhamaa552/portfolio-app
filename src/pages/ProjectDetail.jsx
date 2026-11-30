import { useParams, useNavigate, Link } from 'react-router-dom';
import { projects } from '../data';

function ProjectDetail() {
  const { id } = useParams();            // "/projects/2" → id = "2" (a string)
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <section className="card">
        <h1 className="page-title">Project not found</h1>
        <p>There is no project with id "{id}".</p>
        <Link to="/projects" className="btn primary">Back to projects</Link>
      </section>
    );
  }

  return (
    <article className="card detail">
      <button type="button" className="btn ghost back" onClick={() => navigate(-1)}>← Back</button>
      <h1 className="page-title">{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <p>{project.details}</p>
      <p className="muted"><strong>My role:</strong> {project.role}</p>
      <ul className="stack">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="actions">
        <a href={project.live} target="_blank" rel="noopener" className="btn primary">Live site ↗</a>
        <a href={project.repo} target="_blank" rel="noopener" className="btn ghost">Repository ↗</a>
      </div>
    </article>
  );
}

export default ProjectDetail;