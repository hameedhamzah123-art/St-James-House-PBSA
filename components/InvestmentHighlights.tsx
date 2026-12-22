'use client';

import { useEffect, useRef, useState } from 'react';
import { TrendingUp, MapPin, Users, BedDouble, Shield, Building2, RefreshCw, Leaf } from 'lucide-react';

const highlights = [
  {
    number: '01',
    icon: <TrendingUp size={20} />,
    title: 'Structural Supply–Demand Imbalance',
    description: 'Birmingham remains materially undersupplied, with Cushman & Wakefield identifying an estimated shortfall of approximately 29,400 beds.',
  },
  {
    number: '02',
    icon: <MapPin size={20} />,
    title: 'Strategic Walk-to-Campus Location',
    description: 'Directly serving Aston University and Birmingham City University within Birmingham\'s established student accommodation corridor.',
  },
  {
    number: '03',
    icon: <TrendingUp size={20} />,
    title: 'Strong Rental Growth Fundamentals',
    description: 'Birmingham PBSA rents increased by approximately 11.2% in 2024/25, supported by continued demand outpacing supply.',
  },
  {
    number: '04',
    icon: <Users size={20} />,
    title: 'Prime Birmingham PBSA Market',
    description: 'Located within the UK\'s second-largest student market, supported by over 76,000 full-time students and long-term university growth.',
  },
  {
    number: '05',
    icon: <Shield size={20} />,
    title: 'Planning Consent Secured',
    description: 'Strong planning position supporting the delivery of professionally managed PBSA within a highly sustainable city-centre location.',
  },
  {
    number: '06',
    icon: <Building2 size={20} />,
    title: 'Institutionally Aligned Product',
    description: '132-bed ESG-led PBSA scheme comprising a balanced mix of cluster accommodation and studios designed for broad student appeal.',
  },
  {
    number: '07',
    icon: <RefreshCw size={20} />,
    title: 'Birmingham Regeneration Story',
    description: 'Positioned within a city benefiting from substantial inward investment, HS2 connectivity, and continued urban regeneration.',
  },
  {
    number: '08',
    icon: <Leaf size={20} />,
    title: 'Targeting BREEAM Excellent',
    description: 'Sustainability-led development strategy incorporating renewable technologies, active travel infrastructure, and energy-efficient design.',
  },
];

export default function InvestmentHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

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

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="highlights"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0B0B0B' }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(199,167,108,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(199,167,108,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div
          className="text-center mb-20 transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              Why Invest
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Eight Compelling Reasons
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            St James House combines market fundamentals, locational advantage, planning
            certainty, and institutional product quality into a single opportunity.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          onMouseMove={handleMouseMove}
        >
          {highlights.map((h, i) => (
            <div
              key={h.number}
              className="group relative p-6 border overflow-hidden cursor-default transition-all duration-500"
              style={{
                background: 'rgba(16,16,16,0.9)',
                borderColor: 'rgba(255,255,255,0.06)',
                transform: visible
                  ? `translateY(0) rotate(${i % 2 === 0 ? 0 : 0}deg)`
                  : 'translateY(40px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(199,167,108,0.3)';
                el.style.background = 'rgba(22,22,22,0.95)';
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(199,167,108,0.1)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(255,255,255,0.06)';
                el.style.background = 'rgba(16,16,16,0.9)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              {/* Number */}
              <div
                className="font-serif text-5xl font-bold mb-4 leading-none opacity-10 select-none"
                style={{ color: '#C7A76C' }}
              >
                {h.number}
              </div>

              {/* Icon */}
              <div
                className="w-10 h-10 flex items-center justify-center mb-4"
                style={{
                  background: 'rgba(199,167,108,0.08)',
                  border: '1px solid rgba(199,167,108,0.15)',
                  color: '#C7A76C',
                }}
              >
                {h.icon}
              </div>

              <h3 className="text-sm font-semibold mb-2 leading-snug" style={{ color: '#FFFFFF' }}>
                {h.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                {h.description}
              </p>

              {/* Hover accent */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: 'linear-gradient(90deg, #C7A76C, transparent)' }}
              />
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div
          className="mt-16 p-8 text-center transition-all duration-1000"
          style={{
            background: 'rgba(199,167,108,0.04)',
            border: '1px solid rgba(199,167,108,0.12)',
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            opacity: visible ? 1 : 0,
            transitionDelay: '700ms',
          }}
        >
          <div className="font-serif text-3xl mb-4" style={{ color: '#C7A76C' }}>&ldquo;</div>
          <p className="text-base sm:text-lg font-serif leading-relaxed max-w-3xl mx-auto" style={{ color: '#FFFFFF' }}>
            St James House represents an opportunity to deliver a{' '}
            <span style={{ color: '#C7A76C' }}>highly sustainable, institutionally aligned</span>{' '}
            PBSA asset within one of the UK&apos;s strongest regional student accommodation markets.
          </p>
        </div>
      </div>
    </section>
  );
}
