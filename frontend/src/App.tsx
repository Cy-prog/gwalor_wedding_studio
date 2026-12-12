import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EnquiryModal } from './components/EnquiryModal';
import { PublicLayout } from './components/PublicLayout';
import { ScrollToTop } from './components/ScrollToTop';
import { EnquiryModalProvider } from './context/EnquiryModalContext';
import { PublicDataProvider } from './context/PublicDataContext';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const StoriesPage = lazy(() =>
  import('./pages/StoriesPage').then((m) => ({ default: m.StoriesPage }))
);
const StoryDetailPage = lazy(() =>
  import('./pages/StoryDetailPage').then((m) => ({ default: m.StoryDetailPage }))
);
const PackagesPage = lazy(() =>
  import('./pages/PackagesPage').then((m) => ({ default: m.PackagesPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-ink-muted text-base">
      Loading...
    </div>
  );
}

export function App() {
  return (
    <PublicDataProvider>
      <EnquiryModalProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={
                  <PublicLayout>
                    <HomePage />
                  </PublicLayout>
                }
              />
              <Route
                path="/stories"
                element={
                  <PublicLayout>
                    <StoriesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/stories/:slug"
                element={
                  <PublicLayout>
                    <StoryDetailPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/packages"
                element={
                  <PublicLayout>
                    <PackagesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/services"
                element={
                  <PublicLayout>
                    <ServicesPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/about"
                element={
                  <PublicLayout>
                    <AboutPage />
                  </PublicLayout>
                }
              />
              <Route
                path="/contact"
                element={
                  <PublicLayout>
                    <ContactPage />
                  </PublicLayout>
                }
              />
              <Route path="/admin/*" element={<AdminDashboardPage />} />
              <Route
                path="*"
                element={
                  <PublicLayout>
                    <PlaceholderPage
                      titleKey="nav.home"
                      note="Page not found."
                    />
                  </PublicLayout>
                }
              />
            </Routes>
          </Suspense>
          <EnquiryModal />
        </BrowserRouter>
      </EnquiryModalProvider>
    </PublicDataProvider>
  );
}

export default App;
