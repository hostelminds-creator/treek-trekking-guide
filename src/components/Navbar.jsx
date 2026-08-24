import React, { useState } from 'react';
import { Mountain, Compass, Info, CalendarCheck, Mail, Menu, X, Phone, ShieldCheck, Globe } from 'lucide-react';
import { GUIDE_PROFILE } from '../data/treksData';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { id: 'home', label: t('nav.home'), icon: Compass },
    { id: 'treks', label: t('nav.treks'), icon: Mountain },
    { id: 'about', label: t('nav.about'), icon: Info },
    { id: 'contact', label: t('nav.contact'), icon: Mail },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-light)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Top Announcement & Quick Contact Bar */}
      <div style={{
        backgroundColor: 'var(--primary-emerald-light)',
        borderBottom: '1px solid var(--primary-emerald-border)',
        padding: '0.3rem 0',
        fontSize: '0.8rem',
        color: 'var(--primary-emerald-hover)',
        fontWeight: '600'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}>
            <ShieldCheck size={14} color="var(--primary-emerald)" />
            <span>{t('nav.topAnnouncement')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', whiteSpace: 'nowrap' }}>
            <a href={GUIDE_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'inherit' }}>
              <Phone size={13} /> {t('nav.whatsapp')}: {GUIDE_PROFILE.phoneFormatted}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', flexShrink: 0 }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: 'var(--primary-emerald)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 3px 8px rgba(5, 150, 105, 0.25)'
          }}>
            <Mountain size={22} />
          </div>
          <div style={{ whiteSpace: 'nowrap' }}>
            <span style={{ fontFamily: 'Montserrat', fontWeight: '800', fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'var(--text-primary)', display: 'block', lineHeight: 1.1 }}>
              {t('nav.brand')}
            </span>
            <span style={{ fontSize: '0.65rem', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {t('nav.subBrand')}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '0.4rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '0.9rem',
                  color: isActive ? 'var(--primary-emerald)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--primary-emerald-light)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <Icon size={15} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Language Switcher & Desktop Action CTA */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }} className="desktop-nav">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            title="Switch Language (English / 한국어)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.8rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--primary-emerald-border)',
              backgroundColor: 'var(--primary-emerald-light)',
              color: 'var(--primary-emerald-hover)',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            <Globe size={15} />
            <span>{lang === 'en' ? '🇰🇷 한국어' : '🇺🇸 English'}</span>
          </button>

          <button 
            onClick={() => handleNavClick('booking')} 
            className="btn btn-primary btn-sm"
            style={{ whiteSpace: 'nowrap', padding: '0.5rem 1rem' }}
          >
            <CalendarCheck size={16} />
            <span>{t('nav.bookBtn')}</span>
          </button>
        </div>

        {/* Mobile Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="mobile-toggle-btn">
          <button
            onClick={toggleLanguage}
            style={{
              padding: '0.4rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--primary-emerald-border)',
              backgroundColor: 'var(--primary-emerald-light)',
              color: 'var(--primary-emerald)',
              fontWeight: '700',
              fontSize: '0.78rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {lang === 'en' ? '🇰🇷 한국어' : '🇺🇸 EN'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              cursor: 'pointer'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid var(--border-light)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '1rem',
                  color: isActive ? 'var(--primary-emerald)' : 'var(--text-primary)',
                  backgroundColor: isActive ? 'var(--primary-emerald-light)' : 'var(--bg-main)',
                  border: isActive ? '1px solid var(--primary-emerald-border)' : '1px solid var(--border-light)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={18} color={isActive ? 'var(--primary-emerald)' : 'var(--text-muted)'} />
                <span>{link.label}</span>
              </button>
            );
          })}
          <button 
            onClick={() => handleNavClick('booking')}
            className="btn btn-primary btn-lg btn-full"
            style={{ marginTop: '0.5rem' }}
          >
            <CalendarCheck size={20} />
            <span>{t('nav.bookBtn')}</span>
          </button>
        </div>
      )}

      {/* Responsive Inline CSS overrides */}
      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}
