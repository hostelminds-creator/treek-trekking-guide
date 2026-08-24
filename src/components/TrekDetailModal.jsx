import React, { useState } from 'react';
import { X, Calendar, Mountain, DollarSign, Award, CheckCircle2, XCircle, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export default function TrekDetailModal({ trek, onClose, onBookTrek }) {
  const [activeTab, setActiveTab] = useState('itinerary');

  if (!trek) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: 0 }}
      >
        {/* Modal Header Banner */}
        <div style={{
          position: 'relative',
          height: '240px',
          backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.3), rgba(15, 23, 42, 0.85)), url(${trek.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderTopLeftRadius: 'var(--radius-xl)',
          borderTopRightRadius: 'var(--radius-xl)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.5rem',
          color: '#ffffff'
        }}>
          {/* Top Row: Region Badge & Close Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-emerald" style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}>
              <MapPin size={14} /> {trek.region} Region
            </span>
            <button
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(4px)',
                border: 'none',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Bottom Row: Title & Specs */}
          <div>
            <h2 style={{ fontSize: '1.65rem', color: '#ffffff', marginBottom: '0.5rem', fontFamily: 'Montserrat' }}>
              {trek.title}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.9rem', color: '#e2e8f0' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={16} color="#34d399" /> {trek.durationDays} Days
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Mountain size={16} color="#34d399" /> Max: {trek.maxAltitudeMeters}m ({trek.maxAltitudeFt}ft)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Award size={16} color="#fbbf24" /> {trek.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-light)',
          backgroundColor: 'var(--bg-card-subtle)',
          padding: '0 1.5rem'
        }}>
          {[
            { id: 'itinerary', label: 'Day-by-Day Itinerary' },
            { id: 'inclusions', label: 'Inclusions & Exclusions' },
            { id: 'overview', label: 'Overview & Season' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.9rem 1.25rem',
                border: 'none',
                background: 'none',
                fontWeight: activeTab === tab.id ? '700' : '500',
                color: activeTab === tab.id ? 'var(--primary-emerald)' : 'var(--text-secondary)',
                borderBottom: activeTab === tab.id ? '3px solid var(--primary-emerald)' : '3px solid transparent',
                cursor: 'pointer',
                fontSize: '0.92rem'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div style={{ padding: '1.75rem 1.5rem' }}>

          {/* TAB 1: ITINERARY */}
          {activeTab === 'itinerary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {trek.itinerary.map((item) => (
                <div 
                  key={item.day}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-emerald-light)',
                    color: 'var(--primary-emerald)',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '0.9rem'
                  }}>
                    D{item.day}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: INCLUSIONS */}
          {activeTab === 'inclusions' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {/* Included */}
              <div style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--primary-emerald-light)',
                border: '1px solid var(--primary-emerald-border)'
              }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-emerald-hover)', marginBottom: '1rem' }}>
                  <CheckCircle2 size={20} /> Included in Package
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  {trek.includes.map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--primary-emerald)', fontWeight: 'bold' }}>✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Excluded */}
              <div style={{
                padding: '1.25rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-light)'
              }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginBottom: '1rem' }}>
                  <XCircle size={20} /> Excluded / Personal Expense
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {trek.excludes.map((exc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                      <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 3: OVERVIEW */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Expedition Overview</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{trek.overview}</p>
              </div>

              <div style={{
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--accent-amber-light)',
                border: '1px solid var(--accent-amber-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <ShieldCheck size={24} color="var(--accent-amber)" style={{ flexShrink: 0 }} />
                <div>
                  <span style={{ fontWeight: '700', color: 'var(--accent-amber)', fontSize: '0.9rem', display: 'block' }}>
                    Recommended Trekking Season: {trek.bestSeason}
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Continuous satellite emergency check-ins & oximeter pulse monitoring included.
                  </span>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Key Expedition Highlights</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {trek.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Bar with Price & Book CTA */}
        <div style={{
          padding: '1.25rem 1.5rem',
          backgroundColor: 'var(--bg-card-subtle)',
          borderTop: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomLeftRadius: 'var(--radius-xl)',
          borderBottomRightRadius: 'var(--radius-xl)'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>All-Inclusive Price</span>
            <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--primary-emerald)' }}>
              ${trek.priceUSD} <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-secondary)' }}>/ person</span>
            </span>
          </div>
          <button
            onClick={() => {
              onClose();
              onBookTrek(trek);
            }}
            className="btn btn-primary btn-lg"
          >
            Book This Trek <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
