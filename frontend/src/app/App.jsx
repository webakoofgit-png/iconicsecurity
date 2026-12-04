import { useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { Page, ServicesOverview } from '../features/Pages';
import { ServiceDetail } from '../features/services/ServiceDetail';
import { Home } from '../features/home/Home';
import { services } from './navigation';
import { companyPages } from '../features/CompanyPages';

export function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    main.current.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/services" element={<ServicesOverview />} />
          {services.map((service) => <Route key={service.path} path={service.path} element={<ServiceDetail service={service} />} />)}
          {Object.entries(companyPages).map(([path, page]) => <Route key={path} path={path} element={page} />)}
          <Route path="*" element={<Page title="Page not found"><Link to="/">Return home</Link></Page>} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}


