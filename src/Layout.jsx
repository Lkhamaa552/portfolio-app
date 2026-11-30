import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
];

function Layout() {
  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="logo">Aranjmaa<span>.</span></NavLink>
        <nav aria-label="Main">
          {links.map((l) => (
            // NavLink adds the "active" class to the link of the current page
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>© 2026 Aranjmaa Lkhamaa · Built with React and React Router</p>
      </footer>
    </>
  );
}

export default Layout;