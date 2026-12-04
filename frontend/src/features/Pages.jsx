import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../app/navigation';

export function Page({ title, heading = title, children }) {
  useEffect(() => {
    document.title = title === 'Iconic Security' ? title : title + ' | Iconic Security';
  }, [title]);

  return <section className="shell page"><h1>{heading}</h1>{children}</section>;
}

export function ServicesOverview() {
  return (
    <Page title="Our Services">
      <ul className="service-list">
        {services.map(({ path, title, description }) => (
          <li key={path}>
            <h2><Link to={path}>{title} <ArrowUpRight size={18} aria-hidden="true" /></Link></h2>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
