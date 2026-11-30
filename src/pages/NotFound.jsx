import { Link, useLocation } from 'react-router-dom';

function NotFound() {
  const location = useLocation();
  return (
    <section className="card not-found">
      <p className="big">404</p>
      <h1 className="page-title">Page not found</h1>
      <p>There is no page at <code>{location.pathname}</code>.</p>
      <Link to="/" className="btn primary">Go back home</Link>
    </section>
  );
}

export default NotFound;