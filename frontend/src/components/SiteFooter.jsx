import { Link } from 'react-router-dom';
import { consultation, pages, services } from '../app/navigation';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link to="/" className="wordmark" aria-label="Iconic Security home">
            <img src="/images/iconic%20security%20service/security4.jpeg" alt="Iconic Security" width="836" height="299" loading="lazy" />
          </Link>
          <p>Integrated security, facility management, pest control and intelligent surveillance solutions.</p>
        </div>
        <nav aria-label="Service links">
          <h2>Services</h2>
          <ul>{services.map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company links">
          <h2>Company</h2>
          <ul>{[...pages, consultation].map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}</ul>
        </nav>
      </div>
    </footer>
  );
}
