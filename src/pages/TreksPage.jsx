import React, { useState, useMemo } from 'react';
import { Search, Mountain, Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { TREKS_CATALOG } from '../data/treksData';
import { useLanguage } from '../context/LanguageContext';

export default function TreksPage({ setActivePage, setSelectedTrek }) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const regions = ['All', 'Annapurna', 'Mustang'];
  const difficulties = ['All', 'Moderate', 'Strenuous'];

  const filteredTreks = useMemo(() => {
    return TREKS_CATALOG.filter((trek) => {
      const matchesSearch = 
        trek.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trek.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trek.region.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRegion = selectedRegion === 'All' || trek.region === selectedRegion;
      const matchesDifficulty = selectedDifficulty === 'All' || trek.difficulty === selectedDifficulty;

      return matchesSearch && matchesRegion && matchesDifficulty;
    });
  }, [searchQuery, selectedRegion, selectedDifficulty]);

  const handleOpenTrekPackage = (trek) => {
    setSelectedTrek(trek);
    setActivePage('package-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* Header Banner */}
      <section style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-light)',
        padding: '3rem 0 2rem 0',
        textAlign: 'center',
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(5, 150, 105, 0.08) 0%, transparent 60%)'
      }}>
        <div className="container">
          <span className="section-subtitle">
            <Sparkles size={13} /> {t('treks.subtitle')}
          </span>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
            {t('treks.title')}
          </h1>
          <p className="section-description" style={{ maxWidth: '650px', margin: '0 auto' }}>
            {t('treks.description')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search & Filter Toolbar Card */}
          <div className="card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              alignItems: 'center'
            }}>
              {/* Search Bar */}
              <div style={{ position: 'relative' }}>
                <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text"
                  placeholder={t('treks.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem 0.65rem 2.4rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Region Selector */}
              <div>
                <label style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem', textTransform: 'uppercase' }}>
                  {t('treks.filterRegion')}
                </label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    cursor: 'pointer'
                  }}
                >
                  {regions.map((r) => (
                    <option key={r} value={r}>{r === 'All' ? t('treks.allRegions') : `${r} Region`}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty Selector */}
              <div>
                <label style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem', textTransform: 'uppercase' }}>
                  {t('treks.filterDifficulty')}
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)',
                    fontSize: '0.88rem',
                    cursor: 'pointer'
                  }}
                >
                  {difficulties.map((d) => (
                    <option key={d} value={d}>{d === 'All' ? t('treks.allDifficulties') : d}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Catalog Results Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
              {t('treks.showing')} <strong style={{ color: 'var(--text-primary)' }}>{filteredTreks.length}</strong> {t('treks.packagesCount')}
            </span>
          </div>

          {/* 2-COLUMN MOBILE READY TREKS GRID */}
          {filteredTreks.length > 0 ? (
            <div className="treks-grid">
              {filteredTreks.map((trek) => (
                <div key={trek.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative' }}>
                    <img src={trek.image} alt={trek.title} className="trek-card-image" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                    <span className="badge badge-emerald" style={{ position: 'absolute', top: '0.65rem', left: '0.65rem' }}>
                      <MapPin size={11} /> {trek.region}
                    </span>
                    <span className="badge badge-amber" style={{ position: 'absolute', top: '0.65rem', right: '0.65rem' }}>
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
          ) : (
            <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{t('treks.noResults')}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
                No packages match your search criteria. Try adjusting the region or difficulty filters.
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedRegion('All'); setSelectedDifficulty('All'); }}
                className="btn btn-primary"
              >
                {t('treks.resetFilters')}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
