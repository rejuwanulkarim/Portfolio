import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function PageLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      <main key={pathname} className="page-transition">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
