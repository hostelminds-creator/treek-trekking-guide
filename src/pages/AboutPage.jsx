import React from 'react';
import { Award, ShieldCheck, HeartPulse, Radio, Sparkles } from 'lucide-react';
import { GUIDE_PROFILE } from '../data/treksData';

export default function AboutPage({ setActivePage }) {
  return (
    <div style={{ paddingBottom: '4rem' }}>
      {/* Header Banner */}
      <section style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-light)',
        padding: '4rem 0 3rem 0',
        textAlign: 'center',
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(5, 150, 105, 0.08) 0%, transparent 60%)'
      }}>
        <div className="container">
          <span className="section-subtitle">
            <Sparkles size={14} /> Professional Mountain Guide
          </span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Meet {GUIDE_PROFILE.name}
          </h1>
          <p className="section-description" style={{ maxWidth: '650px', margin: '0 auto' }}>
            12+ years of professional high-altitude guiding across Nepal. Dedicated to trekker safety, cultural connection, and seamless mountain logistics.
          </p>
        </div>
      </section>

      {/* Guide Story & Bio */}
      <section className="section">
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Passionate Mountaineer. Certified Trail Guide.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '1.25rem' }}>
              {GUIDE_PROFILE.bio}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '2rem' }}>
              Whether you are attempting Everest Base Camp, Annapurna Circuit, Langtang Valley, or Manaslu Wilderness, my team and I provide round-the-clock safety monitoring, comfortable teahouse arrangements, and proper acclimatization pacing.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-card-subtle)', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary-emerald)' }}>12+</span>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Years Guiding Experience</span>
              </div>
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-card-subtle)', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-amber)' }}>75+</span>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>High Altitude Passes</span>
              </div>
            </div>

            <button onClick={() => setActivePage('booking')} className="btn btn-primary btn-lg">
              Book an Expedition with Khum
            </button>
          </div>

          <div>
            <img 
              src="/images/guide-profile.jpg" 
              alt="Mountain Guide Khum Bahadur Thapa"
              style={{
                width: '100%',
                height: '460px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                border: '4px solid #ffffff'
              }}
            />
          </div>
        </div>
      </section>

      {/* Official Certifications Grid */}
      <section className="section" style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Official Licenses</span>
            <h2 className="section-title">Certifications & Accreditations</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {GUIDE_PROFILE.certifications.map((cert, index) => (
              <div key={index} className="card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--primary-emerald-light)',
                  color: 'var(--primary-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Award size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {cert.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    {cert.authority}
                  </p>
                  <span className="badge badge-emerald" style={{ fontSize: '0.75rem' }}>
                    {cert.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Medical Technology Protocol */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Zero-Casualty Philosophy</span>
            <h2 className="section-title">High-Altitude Safety Standards</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ backgroundColor: 'var(--primary-emerald-light)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-emerald)', marginBottom: '1.25rem' }}>
                <Radio size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Satellite SOS & Radio</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Satellite communication for live trail coordination and instant emergency dispatch capability.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ backgroundColor: 'var(--accent-amber-light)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-amber)', marginBottom: '1.25rem' }}>
                <HeartPulse size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Daily Pulse Oximetry</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                We measure blood oxygen saturation ($SpO_2$) and heart rate twice daily (morning & night) to catch high-altitude sickness early.
              </p>
            </div>

            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ backgroundColor: 'var(--accent-sky-light)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-sky)', marginBottom: '1.25rem' }}>
                <ShieldCheck size={24} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Emergency Oxygen</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Every high-altitude expedition carries portable medical oxygen cylinders and a comprehensive Wilderness First Aid kit.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
