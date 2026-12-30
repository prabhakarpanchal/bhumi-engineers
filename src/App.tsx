import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { QuoteModal } from '@/components/QuoteModal';
import { AboutPage } from '@/pages/AboutPage';
import { CapabilitiesPage } from '@/pages/CapabilitiesPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ServicesPage } from '@/pages/ServicesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  const location = useLocation();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (serviceName?: string) => {
    setSelectedService(serviceName);
    setQuoteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="flex min-h-dvh flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-300 dark:bg-[#0B1120] dark:text-slate-100">
        <Navbar onOpenQuote={handleOpenQuote} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenQuote={handleOpenQuote} />} />
                <Route path="/services" element={<ServicesPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/capabilities" element={<CapabilitiesPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />

        <QuoteModal
          open={quoteOpen}
          onOpenChange={setQuoteOpen}
          defaultService={selectedService}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
