import React, { useState } from 'react';
import { Mountain, Calendar, MapPin, Award, CheckCircle2, XCircle, ShieldCheck, HeartPulse, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GUIDE_PROFILE } from '../data/treksData';
import { createBookingInFirestore } from '../firebase';

export default function TrekSinglePage({ trek, setActivePage, setToast }) {
  const [activeSection, setActiveSection] = useState('overview');
  
  // Quick Booking Form inside sticky widget
  const [trekDate, setTrekDate] = useState('');
  const [groupSize, setGroupSize] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [addonPorter, setAddonPorter] = useState(false);
  const [addonGear, setAddonGear] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  if (!trek) return null;

  // Live Price Estimator inside sticky widget (NPR)
  const basePrice = trek.priceNPR * groupSize;
  const porterCost = addonPorter ? 15000 * groupSize : 0;
  const gearCost = addonGear ? 4500 * groupSize : 0;
  const totalPriceNPR = basePrice + porterCost + gearCost;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !trekDate) {
      setToast({ message: 'Please complete all required date and personal contact fields.', type: 'error' });
      return;
    }

    setIsSubmitting(true);

    const bookingPayload = {
      trekId: trek.id,
      trekTitle: trek.title,
      region: trek.region,
      durationDays: trek.durationDays,
      fullName,
      email,
      phone,
      trekDate,
      groupSize: Number(groupSize),
      addOns: {
        porterService: addonPorter,
        sleepingBagRental: addonGear
      },
      totalPriceNPR,
      currency: 'NPR'
    };

    const result = await createBookingInFirestore(bookingPayload);
    setIsSubmitting(false);

    if (result.success) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      setBookingConfirmed({ id: result.id, ...bookingPayload });
      setToast({ message: 'Expedition reservation confirmed and saved to database!', type: 'success' });
    }
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-main)', paddingBottom: '5rem' }}>
      {/* 1. FULL PAGE COVER BANNER */}
      <section style={{
        position: 'relative',
        minHeight: '380px',
        backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.88)), url(${trek.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'flex-end',
        color: '#ffffff',
        padding: '2.5rem 0'
      }}>
        <div className="container" style={{ width: '100%' }}>
          {/* Breadcrumb Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.75rem' }}>
            <button onClick={() => setActivePage('home')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
              Home
            </button>
            <span>/</span>
            <button onClick={() => setActivePage('treks')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
              Treks & Destinations
            </button>
            <span>/</span>
            <span style={{ color: '#ffffff', fontWeight: '600' }}>{trek.title}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
            <span className="badge badge-emerald" style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}>
              <MapPin size={12} /> {trek.region} Region
            </span>
            <span className="badge badge-amber" style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}>
              <Award size={12} /> {trek.difficulty} Grade
            </span>
            <span className="badge badge-sky" style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}>
              Best Season: {trek.bestSeason}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontFamily: 'Montserrat', color: '#ffffff', marginBottom: '0.75rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            {trek.title}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.95rem', color: '#e2e8f0' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Calendar size={16} color="#34d399" /> <strong>{trek.durationDays} Days</strong> Expedition
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Mountain size={16} color="#34d399" /> Max Altitude: <strong>{trek.maxAltitudeMeters}m ({trek.maxAltitudeFt}ft)</strong>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={16} color="#fbbf24" /> Guide: <strong>{GUIDE_PROFILE.name}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* 2. STICKY SUB-NAVIGATION BAR (Hostelminds Style) */}
      <div style={{
        position: 'sticky',
        top: '68px',
        zIndex: 90,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div className="container" style={{ display: 'flex', overflowX: 'auto', gap: '0.4rem', padding: '0.45rem 1rem' }}>
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'itinerary', label: 'Day-by-Day Itinerary' },
            { id: 'inclusions', label: 'Inclusions & Exclusions' },
            { id: 'safety', label: 'Safety & Equipment' },
            { id: 'booking-section', label: 'Book Expedition' }
          ].map((nav) => (
            <button
              key={nav.id}
              onClick={() => scrollToSection(nav.id)}
              style={{
                padding: '0.5rem 0.95rem',
                border: 'none',
                background: activeSection === nav.id ? 'var(--primary-emerald-light)' : 'transparent',
                color: activeSection === nav.id ? 'var(--primary-emerald)' : 'var(--text-secondary)',
                fontWeight: activeSection === nav.id ? '700' : '500',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                fontSize: '0.85rem'
              }}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3. MAIN DUAL-COLUMN LAYOUT */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          {/* LEFT CONTENT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

            {/* OVERVIEW SECTION */}
            <div id="overview" className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.85rem', color: 'var(--text-primary)' }}>
                Expedition Overview
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                {trek.overview}
              </p>

              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.65rem', color: 'var(--text-primary)' }}>
                Key Expedition Highlights
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                {trek.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={16} color="var(--primary-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ITINERARY TIMELINE SECTION */}
            <div id="itinerary" className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar color="var(--primary-emerald)" size={20} /> Day-by-Day Detailed Itinerary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {trek.itinerary.map((item) => (
                  <div 
                    key={item.day}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      padding: '1rem',
                      borderRadius: 'var(--radius-lg)',
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--primary-emerald)',
                      color: '#ffffff',
                      fontWeight: '800',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontSize: '0.9rem',
                      boxShadow: '0 4px 10px rgba(5, 150, 105, 0.25)'
                    }}>
                      D{item.day}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INCLUSIONS & EXCLUSIONS */}
            <div id="inclusions" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--primary-emerald-light)', border: '1px solid var(--primary-emerald-border)' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-emerald-hover)', marginBottom: '1rem', fontSize: '1.05rem' }}>
                  <CheckCircle2 size={18} /> Package Inclusions
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  {trek.includes.map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                      <span style={{ color: 'var(--primary-emerald)', fontWeight: 'bold' }}>✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#ef4444', marginBottom: '1rem', fontSize: '1.05rem' }}>
                  <XCircle size={18} /> Exclusions & Personal Extras
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {trek.excludes.map((exc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                      <span style={{ color: '#ef4444', fontWeight: 'bold' }}>✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* SAFETY & GUIDE INFO */}
            <div id="safety" className="card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <img src={GUIDE_PROFILE.image} alt={GUIDE_PROFILE.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-emerald)' }} />
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: '0.25rem' }}>Your Expedition Lead</span>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{GUIDE_PROFILE.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{GUIDE_PROFILE.title} • {GUIDE_PROFILE.phone}</p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT STICKY BOOKING WIDGET (Hostelminds Style 1:1) */}
          <div id="booking-section" style={{ position: 'sticky', top: '140px' }}>
            {bookingConfirmed ? (
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary-emerald-light)', color: 'var(--primary-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.85rem auto' }}>
                  <CheckCircle2 size={28} />
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Expedition Reserved!</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                  Ref Code: <strong>#{bookingConfirmed.id}</strong>. Saved to Firestore.
                </p>
                <button onClick={() => setBookingConfirmed(null)} className="btn btn-secondary btn-full">
                  Modify Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="card" style={{ padding: '1.5rem', border: '2px solid var(--primary-emerald)' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-light)' }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', uppercase: 'true' }}>Package Price</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-emerald)' }}>{trek.priceFormatted}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}> / trekker</span>
                  </div>
                  <span className="badge badge-emerald">Direct Booking</span>
                </div>

                {/* Form Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      Select Trekking Start Date *
                    </label>
                    <input 
                      type="date"
                      required
                      value={trekDate}
                      onChange={(e) => setTrekDate(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      Number of Trekkers *
                    </label>
                    <input 
                      type="number"
                      min="1"
                      max="12"
                      value={groupSize}
                      onChange={(e) => setGroupSize(Math.max(1, parseInt(e.target.value) || 1))}
                      style={{
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      Full Name *
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="Your Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      Email Address *
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      WhatsApp Phone *
                    </label>
                    <input 
                      type="tel"
                      required
                      placeholder="+977 9765201942"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  {/* Addons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.35rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={addonPorter} onChange={(e) => setAddonPorter(e.target.checked)} />
                      <span>Add Porter Service (+NPR 15,000)</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={addonGear} onChange={(e) => setAddonGear(e.target.checked)} />
                      <span>Add Sleeping Bag Rental (+NPR 4,500)</span>
                    </label>
                  </div>
                </div>

                {/* Total Calc Summary */}
                <div style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--primary-emerald-light)',
                  border: '1px solid var(--primary-emerald-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem'
                }}>
                  <span style={{ fontWeight: '700', fontSize: '0.88rem' }}>Total Amount:</span>
                  <span style={{ fontSize: '1.35rem', fontWeight: '900', color: 'var(--primary-emerald)' }}>NPR {totalPriceNPR.toLocaleString()}</span>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg btn-full"
                >
                  {isSubmitting ? 'Saving to Database...' : 'Book This Expedition'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
