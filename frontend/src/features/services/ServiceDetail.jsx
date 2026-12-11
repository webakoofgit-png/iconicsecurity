import { useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Cctv } from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultation, services } from '../../app/navigation';
import { serviceDetails } from './serviceDetails';
import { ServiceStory } from './ServiceStory';
import './serviceDetail.css';

function Entries({ items, ordered = false, className }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={className}>
      {items.map(([title, description]) => (
        <li key={title}><h3>{title}</h3><p>{description}</p></li>
      ))}
    </List>
  );
}

export function ServiceDetail({ service }) {
  const { theme, image, video, photos, eventPhotos, introduction, focus, offerings, capabilities } = serviceDetails[service.path];
  const slug = service.path.slice(service.path.lastIndexOf('/') + 1);
  const enquiry = consultation.path + '?' + new URLSearchParams({ service: slug });

  useEffect(() => {
    document.title = service.title + ' | Iconic Security';
  }, [service.title]);

  const offeringsSection = (
    <section className="detail-offerings shell" id="offerings" aria-labelledby="detail-offerings-title">
      <h2 id="detail-offerings-title">{focus}</h2>
      <Entries items={offerings} className="detail-offering-list" />
    </section>
  );

  const capabilitiesSection = (
    <section className="detail-capabilities" aria-labelledby="detail-capabilities-title">
      <div className="shell">
        <h2 id="detail-capabilities-title">{theme === 'pest' ? 'How a site visit works' : 'How we plan your service'}</h2>
        <Entries items={capabilities} ordered={theme === 'pest' || theme === 'digital' || theme === 'facility'} className="detail-capability-list" />
      </div>
    </section>
  );

  return (
    <article className={'service-detail detail-' + theme}>
      {video && <ServiceStory key={video} theme={theme} video={video} title={service.title} />}
      {theme === 'pest' ? <h1 className="detail-hidden-title">{service.title}</h1> : (
      <div className="detail-hero">
        <div className="detail-hero-media"><img src={image} alt="" width="765" height="509" fetchPriority="high" /></div>
        <div className="shell detail-hero-shell">
          <div className="detail-hero-copy">
            <Link className="detail-back" to="/services">All services</Link>
            <h1>{theme === 'facility' ? 'Facility Management' : service.title}</h1>
            <p>{theme === 'facility' ? 'Housekeeping, cleaning and facilities support for workplaces that need to stay ready for the day.' : introduction}</p>
            {theme === 'digital' && <p className="detail-camera-label"><Cctv size={19} aria-hidden="true" /> CCTV and IP camera systems</p>}
            <div className="detail-hero-actions">
              {theme === 'facility' && <Link className="button" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
              <a className="detail-jump" href="#offerings">View offerings <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
      )}

      {theme === 'digital' && <ServiceStory key={theme} theme={theme} image={image} />}

      {theme === 'pest' ? <>{capabilitiesSection}{offeringsSection}</> : <>{offeringsSection}{capabilitiesSection}</>}

      {photos && (
        <section className="shell detail-photos" aria-labelledby="detail-photos-title">
          <h2 id="detail-photos-title">Our team in the field</h2>
          <ul>{photos.map(({ src, alt }) => (
            <li key={src}><img src={src} alt={alt} loading="lazy" decoding="async" /></li>
          ))}</ul>
        </section>
      )}

      {eventPhotos && (
        <section className="detail-event-photos" aria-labelledby="detail-event-photos-title">
          <div className="shell">
            <h2 id="detail-event-photos-title">Event Security &amp; Bouncers</h2>
            <p>Meet the teams providing on-site security at events and venues.</p>
            <ul>{eventPhotos.map(([number, alt]) => (
              <li key={number}>
                <img src={`/images/iconic%20security%20service/bouncer${number}.jpeg`} alt={alt} loading="lazy" decoding="async" />
              </li>
            ))}</ul>
          </div>
        </section>
      )}

      <section className="shell detail-related" aria-labelledby="detail-related-title">
        <h2 id="detail-related-title">Related services</h2>
        <ul>{services.filter(({ path }) => path !== service.path).map(({ path, title }) => (
          <li key={path}><Link to={path}>{title}<ArrowUpRight size={17} aria-hidden="true" /></Link></li>
        ))}</ul>
      </section>

      <section className="detail-contact" aria-labelledby="detail-contact-title">
        <div className="shell">
          <div><h2 id="detail-contact-title">Discuss your site requirements</h2><p>{service.description}</p></div>
          <Link className="button button-light" to={enquiry}>{consultation.title}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </article>
  );
}

