import { useParams, useNavigate, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { GITHUB_USER } from '../data';

function ProjectDetail() {
  const { name } = useParams();          // "/projects/weather-dashboard" → name = "weather-dashboard"
  const navigate = useNavigate();
  const base = `https://api.github.com/repos/${GITHUB_USER}/${name}`;

  const { data: repo, loading, error } = useFetch(base);
  const { data: commits, loading: commitsLoading } = useFetch(`${base}/commits?per_page=3`);

  if (loading) return <p className="loading">Loading {name}…</p>;
  if (error) {
    return (
      <section className="card">
        <h1 className="page-title">Project not found</h1>
        <p>I could not load "{name}". {error}</p>
        <Link to="/projects" className="btn primary">Back to projects</Link>
      </section>
    );
  }

  return (
    <article className="card detail">
      <button type="button" className="btn ghost back" onClick={() => navigate(-1)}>← Back</button>
      <h1 className="page-title">{repo.name}</h1>
      <p className="lead">{repo.description || 'No description yet.'}</p>

      <div className="repo-meta">
        {repo.language && <span className="lang-badge">{repo.language}</span>}
        <span>★ {repo.stargazers_count} stars</span>
        <span>⑂ {repo.forks_count} forks</span>
        <span>Updated {new Date(repo.pushed_at).toLocaleDateString()}</span>
      </div>

      <h2>Last 3 commits</h2>
      {commitsLoading && <p className="loading">Loading commits…</p>}
      <ul className="commits">
        {Array.isArray(commits) && commits.map((c) => (
          <li key={c.sha}>
            <code>{c.sha.slice(0, 7)}</code>
            <span>{c.commit.message.split('\n')[0]}</span>
            <small className="muted">{new Date(c.commit.author.date).toLocaleDateString()}</small>
          </li>
        ))}
      </ul>

      <div className="actions">
        <a href={repo.html_url} target="_blank" rel="noopener" className="btn ghost">Repository ↗</a>
        {repo.homepage && <a href={repo.homepage} target="_blank" rel="noopener" className="btn primary">Live site ↗</a>}
      </div>
    </article>
  );
}

export default ProjectDetail;