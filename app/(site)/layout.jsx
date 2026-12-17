import { Header } from '../../components/header';
import { RouteFooter } from '../../components/route-footer';

export default function SiteLayout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">{children}</main>
      <RouteFooter />
    </>
  );
}
