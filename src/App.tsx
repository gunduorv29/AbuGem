import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { TrackingPage } from './pages/TrackingPage';

export type PageId = 'home' | 'track' | 'services' | 'about' | 'contact';
export type NavigateTo = (page: PageId, trackingId?: string) => void;

function Site() {
  const navigate = useNavigate();
  const location = useLocation();
  const activePage = (location.pathname.replace('/', '') || 'home') as PageId;

  const goTo: NavigateTo = (page, trackingId) => {
    navigate(`/${page === 'home' ? '' : page}`, {
      state: trackingId ? { trackingId } : null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar activePage={activePage} navigate={goTo} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage navigate={goTo} />} />
          <Route path="/track" element={<TrackingPage navigate={goTo} />} />
          <Route path="/services" element={<ServicesPage navigate={goTo} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer navigate={goTo} />
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <Site />
    </HashRouter>
  );
}
