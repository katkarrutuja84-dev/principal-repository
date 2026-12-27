import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { VenturesPage } from './pages/VenturesPage';
import { RecognitionPage } from './pages/RecognitionPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { PageId } from './data/portfolioData';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'ventures',
  'recognition',
  'gallery',
  'contact',
];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(hash as PageId) ? (hash as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    return getPageFromHash();
  });

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#050C1B] text-[#F2EFE9]">
      <Header activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'ventures' && <VenturesPage />}
        {activePage === 'recognition' && <RecognitionPage />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      {/* Shared persistent footer — ensures DYPCOEI Incubation Centre credit appears on every page */}
      <Footer onNavigate={navigate} />
    </div>
  );
}
