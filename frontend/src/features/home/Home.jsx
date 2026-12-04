import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Building2, Crosshair, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation } from '../../app/navigation';
import { chapters } from './chapters';
import { useHomeMotion } from './useHomeMotion';
import './home.css';

const principles = [
  { title: 'Trust', text: 'Know who is responsible for each service on your site.', Icon: ShieldCheck },
  { title: 'Protection', text: 'Plan around the risks and day-to-day needs of your premises.', Icon: Building2 },
  { title: 'Precision', text: 'Define the scope, coverage and handover for each service.', Icon: Crosshair },
  { title: 'Excellence', text: 'Set clear expectations for ongoing operations and support.', Icon: SlidersHorizontal },
];

function ServiceChapter({ chapter }) {
  return (
    <section id={chapter.id} className={'service-chapter chapter-' + chapter.id} aria-labelledby={chapter.id + '-title'}>
      <div className="chapter-image">
        <img src={chapter.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: chapter.imagePosition }} />
      </div>
      <div className="shell chapter-layout">
        <div className="chapter-copy" data-reveal>
          
          <h2 id={chapter.id + '-title'}>{chapter.title}</h2>
          <p>{chapter.description}</p>
          <Link className="home-link" to={chapter.path} aria-label={'Explore ' + chapter.title}>
            Explore service <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const root = useRef(null);
  useHomeMotion(root);

  useEffect(() => { document.title = 'Iconic Security'; }, []);

  return (
    <div className="home" ref={root}>
      <div className="home-scroll-progress" aria-hidden="true" />
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-image">
          <img src="/images/security.webp" alt="" fetchPriority="high" decoding="async" />
        </div>
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">Integrated site services</p>
            <h1 id="home-title"><span><span>Beyond security.</span></span><span><span>Beyond expectations.</span></span></h1>
            <p className="hero-description">Integrated security, facility management, pest control and intelligent surveillance solutions.</p>
            <div className="enquiry-actions">
              <Link className="button button-light" to={consultation.path}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="home-link" to="/quotation">Request a quotation <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <a className="hero-scroll" href="#core-services">Explore our services <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="shell home-core" id="core-services" aria-labelledby="core-title">
        <div className="home-section-heading" data-reveal>
          <div><h2 id="core-title">Our core services</h2><p>Security, facilities and surveillance for the places you operate.</p></div>
          <Link className="home-link" to="/services">View all services <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="home-service-grid">
          {chapters.map((chapter) => <ServiceChapter key={chapter.id} chapter={chapter} />)}
        </div>
      </section>

      <section className="home-proof" id="company-introduction" aria-labelledby="intro-title">
        <div className="shell home-intro">
          <div data-reveal>
            <p className="eyebrow">About Iconic Security</p>
            <h2 id="intro-title">Protection and care for the places you run.</h2>
          </div>
          <div data-reveal>
            <p>From the front entrance to the spaces people use every day, Iconic Security brings together on-site guarding, housekeeping, pest management and CCTV services.</p>
            <Link className="home-link" to="/about">About us <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="shell home-core" aria-labelledby="featured-title">
        <h2 id="featured-title" data-reveal>Featured services</h2>
        <ul className="home-featured">
          {chapters.flatMap(({ path, offerings }, index) => offerings.slice(0, index < 2 ? 2 : 1)
            .map((offering) => <li key={offering} data-reveal><Link to={path}>{offering}<ArrowUpRight size={18} aria-hidden="true" /></Link></li>))}
        </ul>
      </section>

      <section className="home-principles home-proof" aria-labelledby="principles-title">
        <div className="shell">
        <h2 id="principles-title" data-reveal>How we plan your service</h2>
        <ul>{principles.map(({ title, text, Icon }) => (
          <li key={title} data-reveal><Icon size={25} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
        ))}</ul>
        </div>
      </section>

      <section className="shell home-core" aria-labelledby="industries-title">
        <h2 id="industries-title" data-reveal>Industries we support</h2>
        <ul className="home-industries" data-reveal>
          {['Corporate offices', 'Manufacturing', 'Residential communities', 'Commercial complexes', 'Warehousing', 'Hospitality'].map((industry) =>
            <li key={industry}>{industry}</li>
          )}
        </ul>
      </section>

      <section className="home-proof" aria-label="Careers and company information">
        <div className="shell proof-layout">
          <div data-reveal>
            <h2>Careers and recruitment</h2>
            <Link className="home-link" to="/careers">Explore careers <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <nav className="home-featured" aria-label="Company resources" data-reveal>
            <Link to="/company-profile">Company profile <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/clientele">Our clients <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link to="/media">News and media <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <section className="home-enquiry" aria-labelledby="enquiry-title">
        <div className="shell enquiry-layout" data-reveal>
          <div><h2 id="enquiry-title">Let’s talk about your site.</h2><p>Tell us what you need to protect, maintain or monitor.</p></div>
          <div className="enquiry-actions">
            <Link className="button button-light" to={consultation.path}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="home-link" to="/quotation">Get a quote <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
