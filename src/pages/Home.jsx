import { Link } from 'react-router-dom';
import { profile, projects } from '../data';

function Home() {
  // The 3 numbers are calculated from data.js, so they update automatically
  const techCount = new Set(projects.flatMap((p) => p.tech)).size;
  const years = Math.max(1, new Date().getFullYear() - profile.startedCoding + 1);

  const stats = [
    { value: projects.length, label: 'Projects' },
    { value: techCount, label: 'Technologies' },
    { value: years, label: years === 1 ? 'Year coding' : 'Years coding' }
  ];

  return (
    <>
      <section className="hero">
        <img src={profile.photo} alt={'Photo of ' + profile.name} className="hero-photo" width="160" height="160" />
        <div>
          <p className="eyebrow">Hello, I am</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <div className="actions">
            <Link to="/projects" className="btn primary">See my projects</Link>
            <Link to="/contact" className="btn ghost">Contact me</Link>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Quick facts">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
    </>
  );
}

export default Home;