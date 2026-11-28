import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageLoader from './components/PageLoader';

import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import BeforeAfter from './pages/BeforeAfter';
import HomeStaging from './pages/HomeStaging';
import InteriorDesign from './pages/InteriorDesign';
import OurStory from './pages/OurStory';
import DesignBlog from './pages/DesignBlog';
import Contact from './pages/Contact';
import TestimonialsPage from './pages/TestimonialsPage';
import AwardsPage from './pages/AwardsPage';
import LegalPage from './pages/LegalPage';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLoader />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/staging-portfolio" element={<Portfolio />} />
            <Route path="/before-after" element={<BeforeAfter />} />
            <Route path="/home-staging" element={<HomeStaging />} />
            <Route path="/interior-design-services" element={<InteriorDesign />} />
            <Route path="/seattle-interior-design" element={<InteriorDesign />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/why-choose-us" element={<OurStory />} />
            <Route path="/design-blog" element={<DesignBlog />} />
            <Route path="/blog" element={<DesignBlog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/freeconsultation" element={<Contact />} />
            <Route path="/schedule-a-consult" element={<Contact />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/press" element={<AwardsPage />} />
            <Route path="/privacy-policy" element={<LegalPage title="Privacy Policy" />} />
            <Route path="/disclaimer" element={<LegalPage title="Terms & Disclaimer" />} />
            {/* Catch-all fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
