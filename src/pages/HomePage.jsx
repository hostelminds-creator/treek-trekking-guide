import React from 'react';
import { Mountain, ShieldCheck, Award, Star, ArrowRight, Calendar, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import { TREKS_CATALOG, GUIDE_PROFILE, REVIEWS_LIST } from '../data/treksData';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ setActivePage, setSelectedTrek }) {
  const { t } = useLanguage();
  const featuredTreks = TREKS_CATALOG.slice(0, 4); // Show top 4 in 2x2 mobile grid

  const handleOpenTrekPackage = (trek) => {
    setSelectedTrek(trek);
    setActivePage('package-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. HERO SECTION (With User's Reflection Mountain Image) */}
      <section className="hero-container" style={{
        position: 'relative',
        padding: '4rem 0 5rem 0',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-light)',
        backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(5, 150, 105, 0.06) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(217, 119, 6, 0.05) 0%, transparent 50%)'
      }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          {/* Hero Left Content */}
          <div>
            <div className="section-subtitle">
              <Sparkles size={13} /> {t('hero.subtitle')}
            </div>
            <h1 style={{
              fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)',
              lineHeight: '1.15',
              letterSpacing: '-0.03em',
              marginBottom: '1rem',
              color: 'var(--text-primary)'
            }}>
              {t('hero.titleStart')}<span style={{ color: 'var(--primary-emerald)' }}>{GUIDE_PROFILE.name}</span>
            </h1>
            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              marginBottom: '1.75rem',
              maxWidth: '560px'
            }}>
              {t('hero.description')}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
              <button 
                onClick={() => setActivePage('treks')}
                className="btn btn-primary btn-lg"
              >
                <Mountain size={18} /> {t('hero.exploreBtn')}
              </button>
              <button 
                onClick={() => setActivePage('booking')}
                className="btn btn-secondary btn-lg"
              >
                {t('hero.bookBtn')} <ArrowRight size={16} />
              </button>
            </div>

            {/* Micro Badge Metrics */}
            <div className="hero-metrics" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-light)'
            }}>
              <div className="hero-metric-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ backgroundColor: 'var(--primary-emerald-light)', padding: '0.4rem', borderRadius: '50%' }}>
                  <ShieldCheck size={18} color="var(--primary-emerald)" />
                </div>
                <div>
                  <span style={{ fontWeight: '800', fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>100%</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('hero.safetyRecord')}</span>
                </div>
              </div>

              <div className="hero-metric-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ backgroundColor: 'var(--accent-amber-light)', padding: '0.4rem', borderRadius: '50%' }}>
                  <Star size={18} color="var(--accent-amber)" fill="var(--accent-amber)" />
                </div>
                <div>
                  <span style={{ fontWeight: '800', fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>4.99 / 5.0</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('hero.clientRating')}</span>
                </div>
              </div>

              <div className="hero-metric-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ backgroundColor: 'var(--accent-sky-light)', padding: '0.4rem', borderRadius: '50%' }}>
                  <Award size={18} color="var(--accent-sky)" />
                </div>
                <div>
                  <span style={{ fontWeight: '800', fontSize: '0.95rem', display: 'block', color: 'var(--text-primary)' }}>12+ Yrs</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('hero.experience')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Card (Using Attached Reflection Mountain Photo) */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              border: '3px solid #ffffff',
              position: 'relative'
            }}>
              <img 
                src="/images/hero-reflection.jpg" 
                alt="Himalayan Mountain Lake Reflection" 
                style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                right: '1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                backdropFilter: 'blur(10px)',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary-emerald)' }}>
                    {t('hero.featuredTag')}
                  </span>
                  <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Poon Hill & Annapurna Base Camp</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>12 Days • NPR 65,000</span>
                </div>
                <button
                  onClick={() => handleOpenTrekPackage(TREKS_CATALOG[0])}
                  className="btn btn-primary btn-sm"
                >
                  {t('hero.viewPackageBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section style={{ backgroundColor: 'var(--primary-emerald)', color: '#ffffff', padding: '2rem 0' }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1.5rem',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: '900', fontFamily: 'Montserrat' }}>12+</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{t('stats.years')}</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', fontFamily: 'Montserrat' }}>75+</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{t('stats.expeditions')}</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', fontFamily: 'Montserrat' }}>480+</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{t('stats.clients')}</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', fontFamily: 'Montserrat' }}>100%</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{t('stats.safety')}</div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED TREKS CATALOG SECTION (2-COLUMN MOBILE GRID READY) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t('treks.subtitle')}</span>
            <h2 className="section-title">{t('treks.title')}</h2>
            <p className="section-description">
              {t('treks.description')}
            </p>
          </div>

          <div className="treks-grid" style={{ marginBottom: '2.5rem' }}>
            {featuredTreks.map((trek) => (
              <div key={trek.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative' }}>
                  <img src={trek.image} alt={trek.title} className="trek-card-image" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  <span className="badge badge-emerald" style={{ position: 'absolute', top: '0.65rem', left: '0.65rem', backdropFilter: 'blur(4px)' }}>
                    <MapPin size={11} /> {trek.region}
                  </span>
                  <span className="badge badge-amber" style={{ position: 'absolute', top: '0.65rem', right: '0.65rem', backdropFilter: 'blur(4px)' }}>
                    {trek.difficulty}
                  </span>
                </div>

                <div className="trek-card-content" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <h3 className="trek-card-title" style={{ fontSize: '1.15rem', marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                      {trek.title}
                    </h3>
                    <p className="trek-card-desc" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {trek.overview}
                    </p>

                    <div className="trek-card-specs" style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-main)',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      marginBottom: '1rem'
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={13} color="var(--primary-emerald)" /> {trek.durationDays} Days
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Mountain size={13} color="var(--primary-emerald)" /> {trek.maxAltitudeMeters}m
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>Package Price</span>
                      <span className="trek-card-price" style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--primary-emerald)' }}>{trek.priceFormatted}</span>
                    </div>
                    <button 
                      onClick={() => handleOpenTrekPackage(trek)}
                      className="btn btn-primary trek-card-btn"
                    >
                      {t('treks.viewPackage')} <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button 
              onClick={() => setActivePage('treks')}
              className="btn btn-secondary btn-lg"
            >
              View All 10 Packages <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. GUIDE HIGHLIGHTS & SAFETY PROTOCOL */}
      <section className="section" style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          <div>
            <span className="section-subtitle">{t('guide.meetSubtitle')}</span>
            <h2 className="section-title">{t('guide.title')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              {t('guide.bioQuote')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {[
                t('guide.point1'),
                t('guide.point2'),
                t('guide.point3'),
                t('guide.point4')
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                  <CheckCircle size={16} color="var(--primary-emerald)" /> {item}
                </div>
              ))}
            </div>

            <button onClick={() => setActivePage('about')} className="btn btn-primary btn-lg">
              {t('guide.readBioBtn')}
            </button>
          </div>

          <div style={{ position: 'relative' }}>
            <img 
              src="/images/guide-profile.jpg" 
              alt="Mountain Guide Khum Bahadur Thapa"
              style={{
                width: '100%',
                height: '380px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                border: '3px solid #ffffff'
              }}
            />
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS REVIEWS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Trekker Feedback</span>
            <h2 className="section-title">Trusted by Explorers Worldwide</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {REVIEWS_LIST.map((rev) => (
              <div key={rev.id} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.85rem' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} color="var(--accent-amber)" fill="var(--accent-amber)" />
                  ))}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: '1.5' }}>
                  "{rev.comment}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border-light)' }}>
                  <div>
                    <span style={{ fontWeight: '700', color: 'var(--text-primary)', display: 'block', fontSize: '0.9rem' }}>{rev.name}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{rev.country}</span>
                  </div>
                  <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>{rev.trekName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
