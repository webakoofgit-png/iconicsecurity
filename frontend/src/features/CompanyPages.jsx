import { ArrowUpRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { consultation, services } from '../app/navigation';
import { Page } from './Pages';
import './companyPages.css';

const serviceNames = services.map(({ title }) => title);

const articles = [
  {
    title: 'Planning security coverage for a new site',
    body: 'List staff and visitor entrances, delivery points and areas that need after-hours access. Note who handles visitor sign-in, shift handovers and incident escalation. Share these details during the site review.',
    service: services[0],
  },
  {
    title: 'Preparing for a pest control inspection',
    body: 'Record where and when activity was noticed. Identify rooms that need access and share relevant details about occupancy, pets and operating hours with the inspection team.',
    service: services[2],
  },
  {
    title: 'What to include in a CCTV brief',
    body: 'List the entrances, loading areas and shared spaces that need coverage. Decide who needs access to live feeds and recordings, and flag any existing cameras or network equipment.',
    service: services[3],
  },
];

function Action({ to, children }) {
  return <Link className="button" to={to}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

function ServiceCards() {
  return (
    <div className="company-grid">
      {services.map(({ path, title, description }) => (
        <article className="company-card" key={path}>
          <h2>{title}</h2><p>{description}</p><Link to={path}>Explore {title}</Link>
        </article>
      ))}
    </div>
  );
}

function About() {
  return (
    <Page title="About Us" heading="About Iconic Security">
      <p>Iconic Security Services Pvt. Ltd. brings together on-site security, facility support, pest management and surveillance planning for businesses and managed properties.</p>
      <div className="company-grid">
        <article className="company-card"><h2>Our mission</h2><p>Help property teams plan dependable site support around their people, premises and operating hours.</p></article>
        <article className="company-card"><h2>How we plan each engagement</h2><p>Review the premises, agree the service scope and define who is responsible for daily work, reporting and escalation.</p></article>
        <article className="company-card"><h2>Quality and supervision</h2><p>Set expectations for coverage, supervision and feedback before work begins, then review issues with the people responsible for the site.</p></article>
      </div>
      <Action to="/company-profile">View company profile</Action>
    </Page>
  );
}

function Clientele() {
  return (
    <Page title="Clientele" heading="Who we work with">
      <p>Explore typical service requirements by property type. Client names and project details are published with permission.</p>
      <div className="company-grid">
        <article className="company-card"><h2>Offices and commercial properties</h2><p>Visitor access, guard deployment, daily cleaning and CCTV coverage for shared areas.</p></article>
        <article className="company-card"><h2>Industrial sites and warehouses</h2><p>Vehicle access, gatehouse procedures, shift handovers and facility support around operating hours.</p></article>
        <article className="company-card"><h2>Residential communities</h2><p>Entry management, common-area care and inspection-led pest management.</p></article>
      </div>
      <Action to={consultation.path}>Discuss your site</Action>
    </Page>
  );
}

function Media() {
  return (
    <Page title="News & Media" heading="Media centre">
      <p>Practical guides for preparing your property’s service brief.</p>
      <div className="company-grid">
        {articles.map(({ title, body, service }) => (
          <article className="company-card" key={title}>
            <h2>{title}</h2><p>{body}</p><Link to={service.path}>Explore {service.title}</Link>
          </article>
        ))}
      </div>
    </Page>
  );
}

function Careers() {
  return (
    <Page title="Careers" heading="Careers and recruitment">
      <p>Explore the teams behind Iconic’s security and facilities services and what to prepare for a future application.</p>
      <div className="company-grid">
        <article className="company-card"><h2>Security operations</h2><p>Site guarding, access coordination, shift supervision and incident reporting.</p></article>
        <article className="company-card"><h2>Facility services</h2><p>Housekeeping, routine facility support and team supervision.</p></article>
        <article className="company-card"><h2>Technical services</h2><p>Camera installation, surveillance support and equipment maintenance.</p></article>
      </div>
      <section className="company-note">
        <h2>Current openings</h2><p>There are currently no advertised vacancies. When roles are posted, have your CV, work history and preferred location ready.</p>
      </section>
    </Page>
  );
}

function CompanyProfile() {
  return (
    <Page title="Company Profile">
      <p>Iconic Security Services Pvt. Ltd. provides integrated support for workplaces, industrial sites and residential properties.</p>
      <ServiceCards />
      <p>Engagements begin with a review of premises, operating hours and responsibilities. Service coverage and reporting arrangements are agreed for each site.</p>
      <button type="button" className="button company-print" onClick={() => window.print()}>Print or save profile as PDF</button>
    </Page>
  );
}

const requests = {
  contact: { title: 'Contact Us', intro: 'Prepare a message about your site, a service, or a general question.', label: 'Download message' },
  enquiry: { title: consultation.title, intro: 'Share your priorities and site details in a brief for a service consultation.', label: 'Download enquiry brief' },
  quotation: { title: 'Request a Quotation', intro: 'Prepare the service scope for a quotation. Pricing depends on coverage, staffing and site requirements.', label: 'Download quotation request' },
};

function RequestPage({ kind }) {
  const [search] = useSearchParams();
  const { title, intro, label } = requests[kind];
  const selected = services.find(({ path }) => path === '/services/' + search.get('service'));
  const quotation = kind === 'quotation';

  function downloadRequest(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const content = [title, '', ...Array.from(fields, ([field, value]) => value.trim() ? field + ': ' + value.trim() : '').filter(Boolean)].join('\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'iconic-security-' + kind + '.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <Page title={title}>
      <p>{intro}</p>
      <p id="request-instructions">Download a copy to share with your Iconic Security contact. This form prepares a file on your device.</p>
      <form className="company-form" onSubmit={downloadRequest} aria-describedby="request-instructions">
        <label>Full name<input name="Name" autoComplete="name" required maxLength={120} /></label>
        <label>Email<input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Company<input name="Company" autoComplete="organization" maxLength={120} /></label>
        <label>Phone<input name="Phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label>Site location<input name="Location" maxLength={160} required={quotation} /></label>
        <label>Service<select key={selected?.path} name="Service" defaultValue={selected?.title ?? ''} required={quotation}>
          <option value="">Select a service</option>
          {serviceNames.map((name) => <option key={name}>{name}</option>)}
        </select></label>
        {quotation && <label className="company-form-wide">Coverage or staffing needed<input name="Coverage" placeholder="For example, two posts across day and night shifts" maxLength={240} /></label>}
        <label className="company-form-wide">{kind === 'contact' ? 'Message' : 'Site requirements'}
          <textarea name="Details" rows={5} maxLength={3000} required />
        </label>
        <button type="submit" className="button">{label}</button>
      </form>
    </Page>
  );
}

export const companyPages = {
  '/about': <About />,
  '/clientele': <Clientele />,
  '/media': <Media />,
  '/careers': <Careers />,
  '/company-profile': <CompanyProfile />,
  '/contact': <RequestPage key="contact" kind="contact" />,
  [consultation.path]: <RequestPage key="enquiry" kind="enquiry" />,
  '/quotation': <RequestPage key="quotation" kind="quotation" />,
};
