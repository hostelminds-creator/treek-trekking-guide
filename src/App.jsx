import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

import HomePage from './pages/HomePage';
import TreksPage from './pages/TreksPage';
import AboutPage from './pages/AboutPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import TrekSinglePage from './pages/TrekSinglePage';

import { TREKS_CATALOG } from './data/treksData';

function MainApp() {
  const [activePage, setActivePage] = useState('home');
  const [selectedTrek, setSelectedTrek] = useState(TREKS_CATALOG[0]);
  const [toast, setToast] = useState(null);

  // SEO Page Title updates
  useEffect(() => {
    const pageTitles = {
      home: 'Treek Trekking Guide | Certified Himalayan Expeditions',
      treks: 'Expedition Packages Catalog | Everest, Annapurna, Langtang',
      about: 'About Guide Khum Bahadur Thapa | Professional Himalayan Guide',
      booking: 'Book a Trek Reservation | Treek Trekking Guide',
      contact: 'Contact Guide Khum & FAQs | Himalayan Expeditions',
      'package-detail': selectedTrek ? `${selectedTrek.title} Package | Treek Guide` : 'Trek Package Details'
    };
    document.title = pageTitles[activePage] || 'Treek Trekking Guide';
  }, [activePage, selectedTrek]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      {/* Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />

      {/* Main Page View Switcher */}
      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <HomePage 
            setActivePage={setActivePage} 
            setSelectedTrek={setSelectedTrek}
          />
        )}

        {activePage === 'treks' && (
          <TreksPage 
            setActivePage={setActivePage}
            setSelectedTrek={setSelectedTrek}
          />
        )}

        {activePage === 'about' && (
          <AboutPage 
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'booking' && (
          <BookingPage 
            preselectedTrek={selectedTrek}
            setToast={setToast}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage 
            setToast={setToast}
          />
        )}

        {activePage === 'package-detail' && (
          <TrekSinglePage 
            trek={selectedTrek}
            setActivePage={setActivePage}
            setToast={setToast}
          />
        )}
      </main>

      {/* Dynamic Toast Feedback Alert */}
      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
