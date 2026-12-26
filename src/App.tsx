import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CookieConsent } from './components/CookieConsent';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { RouteMeta } from './components/RouteMeta';
import { ScrollToTop } from './components/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const PathwaysPage = lazy(() => import('./pages/PathwaysPage').then(m => ({ default: m.PathwaysPage })));
const ApplicationPage = lazy(() => import('./pages/ApplicationPage').then(m => ({ default: m.ApplicationPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then(m => ({ default: m.TeamPage })));
const ImpactPage = lazy(() => import('./pages/ImpactPage').then(m => ({ default: m.ImpactPage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));
const ReportPage = lazy(() => import('./pages/ReportPage').then(m => ({ default: m.ReportPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then(m => ({ default: m.BlogPostPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then(m => ({ default: m.FAQPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const PartnersPage = lazy(() => import('./pages/PartnersPage').then(m => ({ default: m.PartnersPage })));
const TutorPage = lazy(() => import('./pages/TutorPage').then(m => ({ default: m.TutorPage })));
const PressPage = lazy(() => import('./pages/PressPage').then(m => ({ default: m.PressPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then(m => ({ default: m.TermsPage })));
const ConsentPage = lazy(() => import('./pages/ConsentPage').then(m => ({ default: m.ConsentPage })));
const ChildPolicyPage = lazy(() => import('./pages/ChildPolicyPage').then(m => ({ default: m.ChildPolicyPage })));
const ConductPage = lazy(() => import('./pages/ConductPage').then(m => ({ default: m.ConductPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function PageLoader() {
  return (
    <div role="status" className="max-w-container mx-auto w-full px-5 sm:px-8 pt-14 md:pt-24">
      <div aria-hidden="true" className="flex gap-1.5">
        <span className="cut-square w-4 h-4 bg-primary" />
        <span className="cut-square w-4 h-4 bg-primary-fixed-dim" />
        <span className="cut-square w-4 h-4 bg-primary-fixed-dim/50" />
      </div>
      <p className="type-body muted mt-4">Loading bit by bit...</p>
    </div>
  );
}

// "About" used to be a section of the home page, so old links point to /#about.
function HomeRoute() {
  const { hash } = useLocation();
  return hash === '#about' ? <Navigate to="/about" replace /> : <HomePage />;
}

/** Remounts on navigation, so moving to another page clears an earlier error. */
function PageBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <PageErrorBoundary key={pathname}>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </PageErrorBoundary>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-surface text-ink-black">
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:bg-bit-green focus:text-ink-black focus:px-5 focus:py-3 font-bold"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Navigation />
        {/* min-h-screen keeps the footer below the fold while a page loads, so nothing jumps */}
        <main id="main" tabIndex={-1} className="flex-grow min-h-screen outline-none">
          <PageBoundary>
            <Routes>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/pathways" element={<PathwaysPage />} />
              <Route path="/apply" element={<ApplicationPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/reports/:slug" element={<ReportPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              <Route path="/tutor" element={<TutorPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/consent" element={<ConsentPage />} />
              <Route path="/child-policy" element={<ChildPolicyPage />} />
              <Route path="/conduct" element={<ConductPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageBoundary>
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </BrowserRouter>
  );
}
