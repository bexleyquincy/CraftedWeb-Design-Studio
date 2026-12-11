import { useEffect, useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { PortfolioProject, SITE_CONFIG } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

export const ROUTES = ['/', '/services', '/portfolio', '/about'] as const;

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) {
      return initialPath;
    }
    if (typeof window !== 'undefined' && window.location.pathname) {
      const path = window.location.pathname;
      if (['/services', '/portfolio', '/about'].includes(path)) {
        return path;
      }
    }
    return '/';
  });

  const [contactOpen, setContactOpen] = useState(false);
  const [contactDefaultPlatform, setContactDefaultPlatform] = useState<string | undefined>(
    undefined
  );
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );

  useEffect(() => {
    document.title = `${SITE_CONFIG.brandName} — ${SITE_CONFIG.designerRole}`;
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(
        ['/services', '/portfolio', '/about'].includes(path) ? path : '/'
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    if (window.history?.pushState) {
      window.history.pushState({}, '', path);
    }
  };

  const openContact = (platform?: string) => {
    setContactDefaultPlatform(platform);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#10192B] selection:bg-blue-600 selection:text-white">
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenContact={() => openContact()}
      />

      <main className="flex-grow">
        {currentPath === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenContact={openContact}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPath === '/services' && (
          <ServicesPage onOpenContact={openContact} />
        )}
        {currentPath === '/portfolio' && (
          <PortfolioPage
            onOpenContact={openContact}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPath === '/about' && (
          <AboutPage onNavigate={navigate} onOpenContact={openContact} />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenContact={() => openContact()} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultPlatform={contactDefaultPlatform}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={(platform) => {
          setSelectedProject(null);
          openContact(platform);
        }}
      />
    </div>
  );
}
