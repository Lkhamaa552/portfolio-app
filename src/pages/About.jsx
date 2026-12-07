import useFetch from '../hooks/useFetch';
import { profile, education, skills, languages, GITHUB_USER } from '../data';

// Small card with my live GitHub profile (avatar, bio, followers)
function GitHubProfile() {
  const { data: user, loading, error } = useFetch(`https://api.github.com/users/${GITHUB_USER}`);

  if (loading) return <section className="card"><p className="loading">Loading GitHub profile…</p></section>;
  if (error) return <section className="card"><p className="error-box">GitHub profile unavailable. {error}</p></section>;

  return (
    <section className="card gh-profile">
      <img src={user.avatar_url} alt={'GitHub avatar of ' + (user.name || user.login)} width="88" height="88" />
      <div>
        <h2>{user.name || user.login}</h2>
        <p>{user.bio || 'Computer Engineering student at Gachon University.'}</p>
        <p className="muted">
          {user.followers} followers · {user.following} following · {user.public_repos} public repos
        </p>
        <a href={user.html_url} target="_blank" rel="noopener">@{user.login} on GitHub ↗</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <h1 className="page-title">About Me</h1>

      <section className="card about">
        <img src={profile.photo} alt={'Photo of ' + profile.name} className="about-photo" width="140" height="140" />
        <div>
          {profile.bio.map((text) => <p key={text}>{text}</p>)}
          <p className="muted">📍 {profile.location}</p>
        </div>
      </section>

      <GitHubProfile />

      <section className="card">
        <h2>Education</h2>
        {education.map((e) => (
          <div key={e.degree} className="edu">
            <h3>{e.degree}</h3>
            <p className="accent">{e.school} · {e.years}</p>
            <ul>{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        ))}
      </section>

      <div className="two-col">
        <section className="card">
          <h2>Skills</h2>
          <ul className="chips">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>

        <section className="card">
          <h2>Languages</h2>
          <ul className="langs">
            {languages.map((l) => (
              <li key={l.name}>
                <div className="lang-row"><span>{l.name}</span><span className="muted">{l.level}</span></div>
                <div className="bar"><span style={{ width: l.percent + '%' }}></span></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default About;