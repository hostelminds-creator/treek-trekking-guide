import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ChevronDown, ChevronUp, Radio, Sparkles } from 'lucide-react';
import { GUIDE_PROFILE } from '../data/treksData';
import { sendContactMessageToFirestore } from '../firebase';

export default function ContactPage({ setToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqs = [
    {
      question: "Do I need prior mountaineering experience for Everest Base Camp or Annapurna Circuit?",
      answer: "No technical climbing experience is required for these trekking routes! However, a reasonable level of cardiovascular fitness and mental determination is recommended. Guide Khum Bahadur Thapa paces every walk to ensure natural high-altitude acclimatization."
    },
    {
      question: "What permits are required, and are they included in the package?",
      answer: "Yes, all required permits (TIMS Cards, Sagarmatha National Park, Annapurna Conservation Area ACAP, and Manaslu Restricted Area permits) are arranged by guide Khum and included in your package fee."
    },
    {
      question: "How do you handle acute mountain sickness (AMS) or medical emergencies?",
      answer: "Guide Khum carries a high-altitude pulse oximeter, emergency oxygen, and satellite SOS devices. If acute mountain sickness symptoms develop, immediate descent is initiated, backed by 24/7 helicopter evacuation coordination."
    },
    {
      question: "What is the best season to trek in Nepal?",
      answer: "The autumn season (September to November) offers crisp mountain views and stable weather. Spring (March to May) brings vibrant blooming rhododendron forests and mild temperatures."
    }
  ];

  const handleSubmitContact = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setToast({ message: 'Please complete all required name, email, and message fields.', type: 'error' });
      return;
    }

    setIsSubmitting(true);

    const result = await sendContactMessageToFirestore({
      name,
      email,
      subject: subject || 'General Inquiry',
      message
    });

    setIsSubmitting(false);

    if (result.success) {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setToast({ message: 'Message sent! Guide Khum Bahadur Thapa will reply within 12 hours.', type: 'success' });
    }
  };

  return (
    <div style={{ paddingBottom: '5rem' }}>
      {/* Header Banner */}
      <section style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-light)',
        padding: '3.5rem 0 2.5rem 0',
        textAlign: 'center',
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(5, 150, 105, 0.08) 0%, transparent 60%)'
      }}>
        <div className="container">
          <span className="section-subtitle">
            <Sparkles size={14} /> Direct Guide Communication
          </span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>
            Contact Guide {GUIDE_PROFILE.name}
          </h1>
          <p className="section-description" style={{ maxWidth: '650px', margin: '0 auto' }}>
            Have questions about gear, custom itineraries, or fitness prep? Reach out directly via form or WhatsApp.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginBottom: '4rem'
          }}>
            {/* Contact Form */}
            <form onSubmit={handleSubmitContact} className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail color="var(--primary-emerald)" /> Send an Online Inquiry
              </h3>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Your Full Name *
                </label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Email Address *
                </label>
                <input 
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Subject
                </label>
                <input 
                  type="text"
                  placeholder="e.g. Custom Private Trek Inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                  Your Message *
                </label>
                <textarea 
                  rows="4"
                  required
                  placeholder="Tell us about your planned travel dates, group size, or questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-main)',
                    color: 'var(--text-primary)',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn btn-primary btn-lg btn-full"
              >
                <Send size={18} /> {isSubmitting ? 'Sending Message...' : `Send Message to ${GUIDE_PROFILE.name}`}
              </button>
            </form>

            {/* Direct Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'var(--primary-emerald-light)', color: 'var(--primary-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>Direct WhatsApp / Phone</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Immediate Response for Trekkers</span>
                  </div>
                </div>
                <a href={GUIDE_PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: '700', color: 'var(--primary-emerald)', fontSize: '1.1rem' }}>
                  {GUIDE_PROFILE.phone}
                </a>
              </div>

              <div className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: 'var(--accent-sky-light)', color: 'var(--accent-sky)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>Email Inquiries</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Replies within 12 hours</span>
                  </div>
                </div>
                <a href={`mailto:${GUIDE_PROFILE.email}`} style={{ fontWeight: '700', color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                  {GUIDE_PROFILE.email}
                </a>
              </div>

              {/* Satellite Emergency Card */}
              <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--accent-amber-light)', border: '1px solid var(--accent-amber-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <Radio size={22} color="var(--accent-amber)" />
                  <h4 style={{ fontSize: '1rem', color: 'var(--accent-amber)' }}>Active Trekker Satellite Emergency</h4>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  For active clients currently on the trail, satellite SOS status can be dispatched via Garmin InReach channel.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="section-header" style={{ marginBottom: '2rem' }}>
              <span className="section-subtitle">Got Questions?</span>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Frequently Asked Questions</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div 
                    key={index} 
                    className="card"
                    style={{ overflow: 'hidden' }}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      style={{
                        width: '100%',
                        padding: '1.25rem 1.5rem',
                        border: 'none',
                        background: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontWeight: '700',
                        fontSize: '1rem',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp size={20} color="var(--primary-emerald)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
                    </button>

                    {isOpen && (
                      <div style={{ padding: '0 1.5rem 1.25rem 1.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
