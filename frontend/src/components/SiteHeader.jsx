import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { consultation, pages, services } from '../app/navigation';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef(null);
  const servicesButton = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  function closeOnEscape(event) {
    if (event.key !== 'Escape') return;
    if (servicesOpen) {
      setServicesOpen(false);
      servicesButton.current.focus();
    } else if (menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="shell header-inner">
        <Link to="/" className="wordmark" aria-label="Iconic Security home">
          <img src="/images/iconic%20security%20service/security4.jpeg" alt="Iconic Security" width="836" height="299" />
        </Link>
        <button ref={menuButton} className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="site-navigation" aria-expanded={menuOpen}
          onClick={() => { setMenuOpen(!menuOpen); setServicesOpen(false); }}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li className="service-menu" onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            }}>
              <button ref={servicesButton} type="button" aria-expanded={servicesOpen} aria-controls="service-navigation" onClick={() => setServicesOpen(!servicesOpen)}>
                Services <ChevronDown size={15} aria-hidden="true" />
              </button>
              <ul id="service-navigation" hidden={!servicesOpen}>
                <li><NavLink to="/services" end>Our Services</NavLink></li>
                {services.map(({ path, title }) => <li key={path}><NavLink to={path}>{title}</NavLink></li>)}
              </ul>
            </li>
            {pages.slice(1, 4).map(({ path, title }) => <li key={path}><NavLink to={path}>{title}</NavLink></li>)}
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
          <Link className="button button-light" to={consultation.path}>{consultation.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  );
}
