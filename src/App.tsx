import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CookieConsent } from './components/CookieConsent';
import { RouteMeta } from './components/RouteMeta';
import { ScrollToTop } from './components/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const PathwaysPage = lazy(() => import('./pages/PathwaysPage').then(m => ({ default: m.PathwaysPage })));
const ApplicationPage = lazy(() => import('./pages/ApplicationPage').then(m => ({ default: m.ApplicationPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then(m => ({ default: m.TeamPage })));
const ImpactPage = lazy(() => import('./pages/ImpactPage').then(m => ({ default: m.ImpactPage })));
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
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-on-surface-variant text-[14px] font-label">Loading bit by bit...</p>
      </div>
    </div>
  );
}

// "About" used to be a section of the home page, so old links point to /#about.
function HomeRoute() {
  const { hash } = useLocation();
  return hash === '#about' ? <Navigate to="/about" replace /> : <HomePage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <AnnouncementBar />
        <Navigation />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/pathways" element={<PathwaysPage />} />
              <Route path="/apply" element={<ApplicationPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/impact" element={<ImpactPage />} />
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
          </Suspense>
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </BrowserRouter>
  );
}
