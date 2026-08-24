import React from 'react';
import { Mountain, ShieldCheck, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { GUIDE_PROFILE } from '../data/treksData';

export default function Footer({ setActivePage }) {
  return (
    <footer style={{
      backgroundColor: '#ffffff',
      borderTop: '1px solid var(--border-light)',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid var(--border-light)'
        }}>
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: 'var(--primary-emerald)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <Mountain size={20} />
              </div>
              <span style={{ fontFamily: 'Montserrat', fontWeight: '800', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                TREEK<span style={{ color: 'var(--primary-emerald)' }}>.GUIDE</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              Official website of <strong>{GUIDE_PROFILE.name}</strong> — Senior Himalayan trekking guide providing safe, authentic, and unforgettable high-altitude expeditions in Nepal.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-emerald)', fontWeight: '600', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} /> 100% Safety Record | Certified First Aid
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Quick Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              <li>
                <button onClick={() => { setActivePage('home'); window.scrollTo(0, 0); }} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
                  Home & Overview
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('treks'); window.scrollTo(0, 0); }} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
                  Treks & Destinations Catalog
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('about'); window.scrollTo(0, 0); }} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
                  Guide Credentials & Safety
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('booking'); window.scrollTo(0, 0); }} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
                  Book a Trek Reservation
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('contact'); window.scrollTo(0, 0); }} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>
                  Contact & FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Top Expeditions */}
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Featured Destinations</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              <li>Everest Base Camp & Kala Patthar</li>
              <li>Annapurna Circuit & Thorong La</li>
              <li>Langtang Valley & Kyanjin Ri</li>
              <li>Manaslu Wilderness Circuit</li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>Guide Direct Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={18} color="var(--primary-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Kathmandu, Nepal & Himalayan Trailhead Bases</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={18} color="var(--primary-emerald)" style={{ flexShrink: 0 }} />
                <a href={GUIDE_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                  {GUIDE_PROFILE.phone} (WhatsApp)
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={18} color="var(--primary-emerald)" style={{ flexShrink: 0 }} />
                <a href={`mailto:${GUIDE_PROFILE.email}`} style={{ color: 'inherit' }}>
                  {GUIDE_PROFILE.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingTop: '2rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} Treek Trekking Guide — {GUIDE_PROFILE.name}. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Crafted for Himalayan Explorers <Heart size={14} color="#ef4444" fill="#ef4444" />
          </div>
        </div>
      </div>
    </footer>
  );
}
