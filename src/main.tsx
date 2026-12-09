import { StrictMode, useEffect, lazy, Suspense } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import App from './App.tsx';
import './index.css';

// Lazy-load all non-home pages — keeps initial bundle small
const GalleryPage      = lazy(() => import('./pages/Gallery.tsx'));
const BookPage         = lazy(() => import('./pages/Book.tsx'));
const BlogPage         = lazy(() => import('./pages/Blog.tsx'));
const BlogPostPage     = lazy(() => import('./pages/BlogPost.tsx'));
const NotFound         = lazy(() => import('./pages/NotFound.tsx'));
const BarberPage       = lazy(() => import('./pages/Barber.tsx'));
const BarberAkshatPage = lazy(() => import('./pages/BarberAkshat.tsx'));
const BarberKvitoslavaPage = lazy(() => import('./pages/BarberKvitoslava.tsx'));
const BarberCarolinaPage = lazy(() => import('./pages/BarberCarolina.tsx'));
const TeamPage         = lazy(() => import('./pages/Team.tsx'));
// Service pages
const FadePage         = lazy(() => import('./pages/services/Fade.tsx'));
const BeardTrimPage    = lazy(() => import('./pages/services/BeardTrim.tsx'));
const HaircutPage      = lazy(() => import('./pages/services/Haircut.tsx'));
const KidsCutPage      = lazy(() => import('./pages/services/KidsCut.tsx'));
const LineUpPage       = lazy(() => import('./pages/services/LineUp.tsx'));
const WomensCutPage    = lazy(() => import('./pages/services/WomensCut.tsx'));
// Area pages
const AuburnPage       = lazy(() => import('./pages/areas/Auburn.tsx'));
const KentPage         = lazy(() => import('./pages/areas/Kent.tsx'));
const FederalWayPage   = lazy(() => import('./pages/areas/FederalWay.tsx'));
const SumnerPage       = lazy(() => import('./pages/areas/Sumner.tsx'));
const PuyallupPage     = lazy(() => import('./pages/areas/Puyallup.tsx'));
const RentonPage       = lazy(() => import('./pages/areas/Renton.tsx'));
// Community / niche pages
const FilipinoBarberPage = lazy(() => import('./pages/FilipinoBarber.tsx'));
const BarberiaAuburnPage = lazy(() => import('./pages/BarberiaAuburn.tsx'));
// Internal — hidden, noindex'd, not in sitemap or prerender list
const InternalSEOPage  = lazy(() => import('./pages/InternalSEO.tsx'));
const ClientReportPage = lazy(() => import('./pages/ClientReport.tsx'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

const AppWithScrollRestoration = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        {/* Service pages */}
        <Route path="/services/fade" element={<FadePage />} />
        <Route path="/services/beard-trim" element={<BeardTrimPage />} />
        <Route path="/services/haircut" element={<HaircutPage />} />
        <Route path="/services/kids-cut" element={<KidsCutPage />} />
        <Route path="/services/line-up" element={<LineUpPage />} />
        <Route path="/services/womens-cut" element={<WomensCutPage />} />
        {/* Area pages */}
        <Route path="/auburn-barber" element={<AuburnPage />} />
        <Route path="/kent-barber" element={<KentPage />} />
        <Route path="/federal-way-barber" element={<FederalWayPage />} />
        <Route path="/sumner-barber" element={<SumnerPage />} />
        <Route path="/puyallup-barber" element={<PuyallupPage />} />
        <Route path="/renton-barber" element={<RentonPage />} />
        {/* Team & barber profiles */}
        <Route path="/team" element={<TeamPage />} />
        <Route path="/barber" element={<BarberPage />} />
        <Route path="/barber/akshat" element={<BarberAkshatPage />} />
        <Route path="/barber/kvitoslava" element={<BarberKvitoslavaPage />} />
        <Route path="/barber/carolina" element={<BarberCarolinaPage />} />
        {/* Community / niche pages */}
        <Route path="/filipino-barber-auburn" element={<FilipinoBarberPage />} />
        <Route path="/barberia-auburn-wa" element={<BarberiaAuburnPage />} />
        {/* Internal SEO dashboard — hidden URL, noindex, not in sitemap */}
        <Route path="/_internal/seo" element={<InternalSEOPage />} />
        {/* Client-facing performance report — shareable, noindex, not in sitemap */}
        <Route path="/_internal/client-report" element={<ClientReportPage />} />
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

const rootEl = document.getElementById('root')!;

if (rootEl.innerHTML) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <AppWithScrollRestoration />
    </StrictMode>
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <AppWithScrollRestoration />
    </StrictMode>
  );
}
