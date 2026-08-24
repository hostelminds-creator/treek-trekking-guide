import React, { useState, useMemo } from 'react';
import { CalendarCheck, Users, CheckCircle2, ShieldCheck, Sparkles, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TREKS_CATALOG } from '../data/treksData';
import { createBookingInFirestore } from '../firebase';
import { useLanguage } from '../context/LanguageContext';

export default function BookingPage({ preselectedTrek, setToast }) {
  const { t } = useLanguage();
  const [selectedTrekId, setSelectedTrekId] = useState(preselectedTrek ? preselectedTrek.id : TREKS_CATALOG[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [trekDate, setTrekDate] = useState('');
  const [groupSize, setGroupSize] = useState(1);
  const [fitnessLevel, setFitnessLevel] = useState('Moderate');
  
  // Add-ons (NPR)
  const [addonPorter, setAddonPorter] = useState(false);
  const [addonGear, setAddonGear] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const currentTrek = useMemo(() => {
    return TREKS_CATALOG.find(t => t.id === selectedTrekId) || TREKS_CATALOG[0];
  }, [selectedTrekId]);

  // Price Calculation Logic in NPR
  const priceBreakdown = useMemo(() => {
    const basePrice = currentTrek.priceNPR * groupSize;
    const porterCost = addonPorter ? 15000 * groupSize : 0;
    const gearCost = addonGear ? 4500 * groupSize : 0;
    const total = basePrice + porterCost + gearCost;

    return {
      basePrice,
      porterCost,
      gearCost,
      total
    };
  }, [currentTrek, groupSize, addonPorter, addonGear]);

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !trekDate) {
      setToast({ message: 'Please fill in all required contact and date fields.', type: 'error' });
      return;
    }

    setIsSubmitting(true);

    const bookingPayload = {
      trekId: currentTrek.id,
      trekTitle: currentTrek.title,
      region: currentTrek.region,
      durationDays: currentTrek.durationDays,
      fullName,
      email,
      phone,
      trekDate,
      groupSize: Number(groupSize),
      fitnessLevel,
      addOns: {
        porterService: addonPorter,
        sleepingBagRental: addonGear
      },
      totalPriceNPR: priceBreakdown.total,
      currency: 'NPR'
    };

    const result = await createBookingInFirestore(bookingPayload);

    setIsSubmitting(false);

    if (result.success) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      setBookingConfirmed({ id: result.id, ...bookingPayload });
      setToast({ message: 'Booking reservation confirmed and saved to database!', type: 'success' });
    }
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
            <Sparkles size={13} /> {t('booking.subtitle')}
          </span>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
            {t('booking.title')}
          </h1>
          <p className="section-description" style={{ maxWidth: '650px', margin: '0 auto' }}>
            {t('booking.description')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {bookingConfirmed ? (
            /* SUCCESS CONFIRMATION RECEIPT CARD */
            <div className="card" style={{ maxWidth: '750px', margin: '0 auto', padding: '2rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-emerald-light)',
                  color: 'var(--primary-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto'
                }}>
                  <CheckCircle2 size={32} />
                </div>
                <h2 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  {t('booking.confirmedTitle')}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Thank you, <strong>{bookingConfirmed.fullName}</strong>. {t('booking.confirmedDesc')}
                </p>
                <div style={{ marginTop: '0.75rem' }}>
                  <span className="badge badge-emerald" style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}>
                    {t('booking.refCode')}: #{bookingConfirmed.id}
                  </span>
                </div>
              </div>

              {/* Receipt Summary Specs */}
              <div style={{
                backgroundColor: 'var(--bg-main)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem',
                border: '1px solid var(--border-light)',
                marginBottom: '1.75rem'
              }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.85rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.4rem' }}>
                  {t('booking.summaryTitle')}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', fontSize: '0.88rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Expedition Route</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{bookingConfirmed.trekTitle}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Preferred Start Date</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{bookingConfirmed.trekDate}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Party Size</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{bookingConfirmed.groupSize} Hiker(s)</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Total Reserved</span>
                    <strong style={{ color: 'var(--primary-emerald)', fontSize: '1.05rem' }}>NPR {bookingConfirmed.totalPriceNPR.toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center' }}>
                <button onClick={() => window.print()} className="btn btn-secondary">
                  <Printer size={16} /> {t('booking.printBtn')}
                </button>
                <button onClick={() => setBookingConfirmed(null)} className="btn btn-primary">
                  {t('booking.bookAnotherBtn')}
                </button>
              </div>
            </div>
          ) : (
            /* RESERVATION FORM & LIVE ESTIMATOR */
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {/* Left Column: Form Fields */}
              <form onSubmit={handleSubmitBooking} className="card" style={{ padding: '1.75rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CalendarCheck color="var(--primary-emerald)" size={20} /> {t('booking.step1')}
                </h3>

                {/* Trek Select */}
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                    {t('booking.chooseRoute')}
                  </label>
                  <select
                    value={selectedTrekId}
                    onChange={(e) => setSelectedTrekId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-main)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      fontSize: '0.88rem'
                    }}
                  >
                    {TREKS_CATALOG.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.durationDays} Days - {t.priceFormatted})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date & Group Size */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                      {t('booking.startDate')}
                    </label>
                    <input 
                      type="date"
                      required
                      value={trekDate}
                      onChange={(e) => setTrekDate(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                      {t('booking.groupSize')}
                    </label>
                    <input 
                      type="number"
                      min="1"
                      max="12"
                      value={groupSize}
                      onChange={(e) => setGroupSize(Math.max(1, parseInt(e.target.value) || 1))}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', margin: '1.75rem 0 1rem 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Users color="var(--primary-emerald)" size={20} /> {t('booking.step2')}
                </h3>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                    {t('booking.fullName')}
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-main)',
                      fontSize: '0.88rem'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.25rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                      {t('booking.email')}
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                      {t('booking.phone')}
                    </label>
                    <input 
                      type="tel"
                      required
                      placeholder="+977 9765201942"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        backgroundColor: 'var(--bg-main)',
                        fontSize: '0.88rem'
                      }}
                    />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', margin: '1.75rem 0 1rem 0', color: 'var(--text-primary)' }}>
                  {t('booking.step3')}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}>
                    <input 
                      type="checkbox"
                      checked={addonPorter}
                      onChange={(e) => setAddonPorter(e.target.checked)}
                    />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', flex: 1 }}>
                      {t('booking.porterService')}
                    </span>
                    <span style={{ fontWeight: '700', color: 'var(--primary-emerald)', fontSize: '0.85rem' }}>+NPR 15,000</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-main)', cursor: 'pointer' }}>
                    <input 
                      type="checkbox"
                      checked={addonGear}
                      onChange={(e) => setAddonGear(e.target.checked)}
                    />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', flex: 1 }}>
                      {t('booking.sleepingBagRental')}
                    </span>
                    <span style={{ fontWeight: '700', color: 'var(--primary-emerald)', fontSize: '0.85rem' }}>+NPR 4,500</span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg btn-full"
                >
                  {isSubmitting ? t('booking.submittingBtn') : t('booking.submitBtn')}
                </button>
              </form>

              {/* Right Column: Live Price Summary */}
              <div>
                <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.6rem' }}>
                    {t('booking.summaryTitle')}
                  </h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                    <img src={currentTrek.image} alt={currentTrek.title} style={{ width: '65px', height: '55px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{currentTrek.title}</h4>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{currentTrek.durationDays} Days • {currentTrek.region}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Base Package ({currentTrek.priceFormatted} × {groupSize})</span>
                      <strong style={{ color: 'var(--text-primary)' }}>NPR {priceBreakdown.basePrice.toLocaleString()}</strong>
                    </div>

                    {addonPorter && (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Porter Service</span>
                        <strong style={{ color: 'var(--text-primary)' }}>+NPR {priceBreakdown.porterCost.toLocaleString()}</strong>
                      </div>
                    )}

                    {addonGear && (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Sleeping Bag Rental</span>
                        <strong style={{ color: 'var(--text-primary)' }}>+NPR {priceBreakdown.gearCost.toLocaleString()}</strong>
                      </div>
                    )}
                  </div>

                  <div style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--primary-emerald-light)',
                    border: '1px solid var(--primary-emerald-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}>
                    <span style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{t('booking.totalPrice')}</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--primary-emerald)' }}>NPR {priceBreakdown.total.toLocaleString()}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ShieldCheck size={15} color="var(--primary-emerald)" /> Free date modification up to 14 days before trek
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ShieldCheck size={15} color="var(--primary-emerald)" /> Direct saving to Firebase Firestore database
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
