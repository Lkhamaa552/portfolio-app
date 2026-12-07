import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { GITHUB_USER } from '../data';

const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`;

function ProjectCard({ repo }) {
  return (
    <article className="project-card">
      <h2>{repo.name}</h2>
      <p>{repo.description || 'No description yet.'}</p>
      <div className="repo-meta">
        {repo.language && <span className="lang-badge">{repo.language}</span>}
        <span>★ {repo.stargazers_count}</span>
        <span>⑂ {repo.forks_count}</span>
      </div>
      {repo.topics?.length > 0 && (
        <ul className="stack">{repo.topics.map((t) => <li key={t}>{t}</li>)}</ul>
      )}
      <div className="card-links">
        <Link to={`/projects/${repo.name}`} className="more">Details →</Link>
        <a href={repo.html_url} target="_blank" rel="noopener">GitHub ↗</a>
        {repo.homepage && <a href={repo.homepage} target="_blank" rel="noopener">Live ↗</a>}
      </div>
    </article>
  );
}

function Projects() {
  const { data: repos, loading, error } = useFetch(REPOS_URL);
  const [filter, setFilter] = useState('All');

  if (loading) return <p className="loading">Loading my repositories…</p>;
  if (error) return <p className="error-box">Could not load repositories. {error}</p>;

  // language buttons are built from the real data
  const languages = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const visible = filter === 'All' ? repos : repos.filter((r) => r.language === filter);

  return (
    <>
      <h1 className="page-title">Projects</h1>
      <p className="muted">Live data from the GitHub API ({repos.length} public repositories).</p>
      <div className="filters" role="group" aria-label="Filter by language">
        {languages.map((lang) => (
          <button key={lang} type="button" className={lang === filter ? 'filter active' : 'filter'}
            aria-pressed={lang === filter} onClick={() => setFilter(lang)}>
            {lang}
          </button>
        ))}
      </div>
      <p className="muted">Showing {visible.length} of {repos.length}</p>
      <div className="project-grid">
        {visible.map((repo) => <ProjectCard key={repo.id} repo={repo} />)}
      </div>
    </>
  );
}

export default Projects;