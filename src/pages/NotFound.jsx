import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="page-wrapper">
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <h1 className="section-title">
          404 <span className="accent-red">Not Found</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', margin: '0.75rem 0 1.75rem' }}>
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={17} /> Return Home
        </Link>
      </div>
    </section>
  );
}
