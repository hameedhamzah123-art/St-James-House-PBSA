'use client';

import { useEffect, useRef, useState } from 'react';
import { Send, CheckCircle, MapPin, Mail, Building2 } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    investorType: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFailed(false);
    try {
      const res = await fetch('https://formsubmit.co/ajax/coo@7mholdings.co.uk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'St James House website enquiry',
          _template: 'table',
          name: form.name,
          company: form.company,
          email: form.email,
          investorType: form.investorType,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      setSubmitted(true);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    background: 'rgba(22,22,22,0.9)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#FFFFFF',
    width: '100%',
    padding: '14px 16px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    fontFamily: 'Inter, sans-serif',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '11px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    marginBottom: '8px',
    color: '#6B6B6B',
    fontWeight: '500',
  };

  return (
    <section
      id="contact"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0B0B0B' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(199,167,108,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div
          className="text-center mb-16 transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              Get In Touch
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Register Your Interest
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            For further information, access to the data room, or to discuss the
            St James House investment opportunity, please complete the enquiry form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Left: info */}
          <div
            className="lg:col-span-2 space-y-6 transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(-30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '200ms',
            }}
          >
            {/* Address card */}
            <div
              className="p-6 border"
              style={{
                background: 'rgba(22,22,22,0.8)',
                borderColor: 'rgba(199,167,108,0.15)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(199,167,108,0.1)',
                    border: '1px solid rgba(199,167,108,0.2)',
                    color: '#C7A76C',
                  }}
                >
                  <MapPin size={16} />
                </div>
                <div>
                  <div className="text-xs tracking-widest uppercase mb-2" style={{ color: '#6B6B6B' }}>
                    Development Address
                  </div>
                  <div className="text-sm font-medium mb-0.5" style={{ color: '#FFFFFF' }}>
                    St James House
                  </div>
                  <div className="text-sm" style={{ color: '#B8B8B8' }}>
                    1 St James&apos; Place<br />
                    Nechells<br />
                    Birmingham, B7 4JE
                  </div>
                </div>
              </div>
            </div>

            {/* Key facts */}
            <div
              className="p-6 border"
              style={{
                background: 'rgba(22,22,22,0.8)',
                borderColor: 'rgba(255,255,255,0.06)',
              }}
            >
              <h3 className="text-xs tracking-widest uppercase mb-4" style={{ color: '#6B6B6B' }}>
                Key Facts
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Total Beds', value: '132' },
                  { label: 'Cluster Rooms', value: '99' },
                  { label: 'Studio Apartments', value: '33' },
                  { label: 'Building', value: 'G+9 Storeys (10 total)' },
                  { label: 'Sustainability', value: 'BREEAM Excellent Target' },
                  { label: 'Planning', value: 'Consent Secured' },
                  { label: 'Planning Ref.', value: '2025/06137/PA' },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between py-2"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <span className="text-xs" style={{ color: '#6B6B6B' }}>{fact.label}</span>
                    <span className="text-xs font-medium" style={{ color: '#C7A76C' }}>{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="relative overflow-hidden"
              style={{
                height: '180px',
                background: 'rgba(14,14,14,0.9)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(199,167,108,0.04) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(199,167,108,0.04) 1px, transparent 1px)
                  `,
                  backgroundSize: '30px 30px',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: '#C7A76C',
                    boxShadow: '0 0 20px rgba(199,167,108,0.5)',
                  }}
                >
                  <MapPin size={14} style={{ color: '#0B0B0B' }} />
                </div>
                <span className="text-xs" style={{ color: '#B8B8B8' }}>
                  Vauxhall Road, Birmingham B7 4JE
                </span>
                <a
                  href="https://maps.google.com/?q=St+James+House+1+St+James+Place+Nechells+Birmingham+B7+4JE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xs tracking-widest uppercase"
                  style={{ color: '#C7A76C' }}
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div
            className="lg:col-span-3 transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '300ms',
            }}
          >
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center p-16 text-center border"
                style={{
                  background: 'rgba(22,22,22,0.8)',
                  borderColor: 'rgba(199,167,108,0.2)',
                  minHeight: '400px',
                }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6"
                  style={{
                    background: 'rgba(76,175,80,0.1)',
                    border: '1px solid rgba(76,175,80,0.3)',
                  }}
                >
                  <CheckCircle size={28} style={{ color: '#4CAF50' }} />
                </div>
                <h3 className="font-serif text-3xl mb-3" style={{ color: '#FFFFFF' }}>
                  Enquiry Received
                </h3>
                <p className="text-sm leading-relaxed max-w-sm" style={{ color: '#B8B8B8' }}>
                  Thank you for your interest in St James House PBSA. A member of the team
                  will email you the brochure shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  className="p-8 border"
                  style={{
                    background: 'rgba(18,18,18,0.9)',
                    borderColor: 'rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = 'rgba(199,167,108,0.5)')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Company / Organisation</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Your organisation"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = 'rgba(199,167,108,0.5)')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(199,167,108,0.5)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    />
                  </div>

                  <div className="mb-5">
                    <label style={labelStyle}>Investor Type</label>
                    <select
                      value={form.investorType}
                      onChange={(e) => setForm({ ...form, investorType: e.target.value })}
                      style={{ ...inputStyle, appearance: 'none' as const }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(199,167,108,0.5)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    >
                      <option value="" style={{ background: '#161616' }}>Select investor type</option>
                      <option value="institutional" style={{ background: '#161616' }}>Institutional Investor</option>
                      <option value="developer" style={{ background: '#161616' }}>Developer / Joint Venture</option>
                      <option value="fund" style={{ background: '#161616' }}>Real Estate Fund</option>
                      <option value="private" style={{ background: '#161616' }}>Private Investor / Family Office</option>
                      <option value="advisor" style={{ background: '#161616' }}>Advisor / Agent</option>
                      <option value="other" style={{ background: '#161616' }}>Other</option>
                    </select>
                  </div>

                  <div className="mb-6">
                    <label style={labelStyle}>Message</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your interest in St James House..."
                      style={{ ...inputStyle, resize: 'none' as const }}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(199,167,108,0.5)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full flex items-center justify-center gap-3 py-4 text-sm tracking-widest uppercase font-semibold transition-all duration-300"
                    style={{
                      background: submitting ? 'rgba(199,167,108,0.7)' : '#C7A76C',
                      color: '#0B0B0B',
                      border: 'none',
                      cursor: submitting ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {submitting ? (
                      <>
                        <div
                          className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"
                          style={{ borderColor: '#0B0B0B', borderTopColor: 'transparent' }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Send Enquiry
                      </>
                    )}
                  </button>

                  {failed && (
                    <p role="alert" className="text-sm text-center mt-4" style={{ color: '#FFFFFF' }}>
                      Your enquiry could not be sent. Please email{' '}
                      <a href="mailto:coo@7mholdings.co.uk" style={{ color: '#C7A76C' }}>coo@7mholdings.co.uk</a>.
                    </p>
                  )}

                  <p className="text-xs text-center mt-4" style={{ color: '#6B6B6B' }}>
                    Your information will be kept strictly confidential and used only
                    in connection with this investment opportunity.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
