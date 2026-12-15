import React, { useCallback, useEffect, useState } from 'react';
import {
  FloatingDock,
  Footer,
  Header,
  PageTransitionCurtain,
  Preloader,
  ScrollProgressBar,
} from './components/LayoutChrome';
import {
  DistributorModal,
  EnquiryModal,
  GeneralApplicationModal,
  SearchOverlay,
  ToastContainer,
  type ToastItem,
  type ToastVariant,
} from './components/ModalsAndOverlays';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  InfrastructurePage,
  RecognitionPage,
  TeamPage,
} from './pages/CompanyPages';
import { ProductDetailPage, ProductsPage } from './pages/ProductsPages';
import {
  BrochurePage,
  ExportPage,
  QualityPage,
  RecipesPage,
} from './pages/BrandPages';
import {
  CareerPage,
  ContactPage,
  JobDetailPage,
  LegalPage,
  NotFoundPage,
} from './pages/CareerContactPages';
import { AdminPage } from './pages/AdminPage';
import { LeadIntakePage } from './pages/LeadIntakePage';
import { HomeNewPage } from './pages/HomeNewPage';
import { SiteDataProvider } from './context/SiteDataContext';
import { parseHashRoute, type ParsedRoute } from './utils/appLogic';

function toDisplayPath(path: string): string {
  return !path || path === '/home' ? '/' : path;
}

function getInitialRoutePath(): string {
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    return toDisplayPath(window.location.hash.slice(1));
  }
  const p = window.location.pathname;
  return toDisplayPath(p);
}

export function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(getInitialRoutePath())
  );
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [transitioning, setTransitioning] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Global overlays & modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<string | undefined>(undefined);
  const [distributorOpen, setDistributorOpen] = useState(false);
  const [generalAppOpen, setGeneralAppOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((message: string, variant?: ToastVariant) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openEnquiry = useCallback((product?: string) => {
    setEnquiryProduct(product);
    setEnquiryOpen(true);
  }, []);

  // Clean History API router (no # in URLs, root '/' for home) with animated curtain transition
  useEffect(() => {
    const initialPath = getInitialRoutePath();
    if (window.location.hash || window.location.pathname === '/home') {
      window.history.replaceState(null, '', initialPath);
    }

    const applyRoute = (path: string) => {
      const normalized = !path || path === '/' ? '/home' : path;
      const next = parseHashRoute(normalized);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      setTransitioning(true);
      window.setTimeout(() => {
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
        window.setTimeout(() => setTransitioning(false), 180);
      }, 160);
    };

    const onPopState = () => {
      applyRoute(getInitialRoutePath());
    };

    const onLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      if (href.startsWith('#/')) {
        e.preventDefault();
        const cleanPath = toDisplayPath(href.slice(1));
        if (cleanPath !== window.location.pathname) {
          window.history.pushState(null, '', cleanPath);
          applyRoute(cleanPath);
        }
      } else if (href.startsWith('/') && !href.startsWith('/api') && !href.startsWith('/media') && !anchor.hasAttribute('download') && anchor.target !== '_blank') {
        e.preventDefault();
        const cleanPath = toDisplayPath(href);
        if (cleanPath !== window.location.pathname) {
          window.history.pushState(null, '', cleanPath);
          applyRoute(cleanPath);
        }
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onLinkClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onLinkClick);
    };
  }, []);

  // Update <title> and <meta name="description"> per route
  useEffect(() => {
    document.title = route.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', route.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', route.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', route.description);
  }, [route]);

  // Scroll listener for sticky header shrink + top gold scroll progress + circular back-to-top
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            onOpenEnquiry={openEnquiry}
            onOpenDistributor={() => setDistributorOpen(true)}
          />
        );
      case 'home-new':
        return (
          <HomeNewPage
            onOpenEnquiry={openEnquiry}
            onOpenDistributor={() => setDistributorOpen(true)}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'team':
        return <TeamPage />;
      case 'recognition':
        return <RecognitionPage />;
      case 'infrastructure':
        return <InfrastructurePage />;
      case 'products':
        return <ProductsPage onOpenEnquiry={openEnquiry} onToast={pushToast} />;
      case 'product':
        return (
          <ProductDetailPage
            slug={route.slug || 'chakki-atta'}
            onOpenEnquiry={openEnquiry}
            onToast={pushToast}
          />
        );
      case 'recipes':
        return <RecipesPage />;
      case 'quality':
        return <QualityPage />;
      case 'export':
        return <ExportPage onToast={pushToast} />;
      case 'brochure':
        return <BrochurePage onToast={pushToast} />;
      case 'career':
        return <CareerPage onOpenGeneralApplication={() => setGeneralAppOpen(true)} />;
      case 'job':
        return <JobDetailPage slug={route.slug || 'sales-executive'} onToast={pushToast} />;
      case 'contact':
        return <ContactPage onToast={pushToast} />;
      case 'privacy':
        return <LegalPage mode="privacy" />;
      case 'terms':
        return <LegalPage mode="terms" />;
      case 'lead':
        return <LeadIntakePage onToast={pushToast} />;
      case 'admin':
        return <AdminPage onToast={pushToast} />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <SiteDataProvider>
      <div
        className={`min-h-screen flex flex-col bg-[#FBF5E8] text-[#3A1A12] overflow-x-clip ${
          route.page !== 'admin' ? 'pb-14 md:pb-0' : ''
        }`}
      >
        {preloaderVisible && <Preloader onDone={() => setPreloaderVisible(false)} />}
        <PageTransitionCurtain active={transitioning} />
        <ScrollProgressBar progress={scrollProgress} />

        {route.page !== 'admin' && (
          <Header
            activeNav={route.navSection}
            scrolled={scrolled}
            onOpenEnquiry={openEnquiry}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}

        <main id="main-content" className="flex-1">
          {renderPage()}
        </main>

        {route.page !== 'admin' && <Footer />}

        {route.page !== 'admin' && (
          <FloatingDock
            scrollProgress={scrollProgress}
            onOpenEnquiry={() => openEnquiry()}
          />
        )}

      {/* Global Overlays & Modals */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <EnquiryModal
        open={enquiryOpen}
        defaultProduct={enquiryProduct}
        onClose={() => setEnquiryOpen(false)}
        onSuccessToast={pushToast}
      />
      <DistributorModal
        open={distributorOpen}
        onClose={() => setDistributorOpen(false)}
        onSuccessToast={pushToast}
      />
      <GeneralApplicationModal
        open={generalAppOpen}
        onClose={() => setGeneralAppOpen(false)}
        onSuccessToast={pushToast}
      />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </div>
    </SiteDataProvider>
  );
}

export default App;
