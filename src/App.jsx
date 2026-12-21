import { policies } from './data/policies';
import PolicyPage from './pages/PolicyPage';
import Seo from './Seo';
import { lazy, Suspense } from 'react';
import { RouterProvider, useRouter } from './router/Router';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileContact from './components/layout/MobileContact';
import WebsiteTheme from './design/WebsiteTheme';
import { useManagedContent, ManagedContentProvider } from './studio/content.jsx';
import StudioSetup from './studio/StudioSetup';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductCategoryPage from './pages/ProductCategoryPage';
import AboutPage from './pages/AboutPage';
import TechnologyPage from './pages/TechnologyPage';
import EstimatorPage from './pages/EstimatorPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';

const SanityStudio = import.meta.env.SSR ? null : lazy(() => import('./studio/SanityStudio'));

function PageContent() {
  const { path } = useRouter();
  const { settings } = useManagedContent();

  if (path === '/studio' || path.startsWith('/studio/')) {
    if (!import.meta.env.VITE_SANITY_PROJECT_ID) return <StudioSetup />;
    return <Suspense fallback={<div className="min-h-screen bg-white p-8 text-slate-600">Opening the content editor…</div>}><SanityStudio /></Suspense>;
  }

  const renderCurrentPage = () => {
    if (Object.hasOwn(policies, path)) return <PolicyPage />;

    // Category pages: /product-categories/:key
    if (path.startsWith('/product-categories/')) {
      return <ProductCategoryPage />;
    }

    // Individual product detail page: /products/:id
    if (path.startsWith('/products/')) {
      return <ProductDetailPage />;
    }

    switch (path) {
      case '/products':
        return <ProductsPage />;
      case '/about':
        return <AboutPage />;
      case '/technology':
        return <TechnologyPage />;
      case '/estimator':
        return <EstimatorPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <WebsiteTheme settings={settings} className="min-h-screen bg-[#f8fafb] font-sans text-slate-900 flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      <Footer />
      <MobileContact />
    </WebsiteTheme>
  );
}

export default function App({ initialPath, initialContent, preview }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <ManagedContentProvider initialContent={initialContent} preview={preview}>
        <Seo />
        <PageContent />
      </ManagedContentProvider>
    </RouterProvider>
  );
}
