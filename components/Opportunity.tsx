'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MapPin, Building2, Users, TrendingUp, Shield } from 'lucide-react';

const pillars = [
  {
    icon: <MapPin size={16} />,
    title: 'Prime Location',
    text: '7 minutes walk to Birmingham City University, 12 minutes to Aston University. Positioned within Birmingham\'s established student accommodation corridor.',
  },
  {
    icon: <Users size={16} />,
    title: 'Deep Demand',
    text: '76,420+ full-time students across five major universities, with international and postgraduate enrolments growing year on year.',
  },
  {
    icon: <TrendingUp size={16} />,
    title: 'Structural Undersupply',
    text: 'Cushman & Wakefield identifies a shortfall of approximately 29,400 beds, forecast to persist through 2030 despite active development.',
  },
  {
    icon: <Shield size={16} />,
    title: 'De-Risked Opportunity',
    text: 'Full planning consent secured for a 10-storey, 132-bed PBSA. Brownfield regeneration on an established city-centre site.',
  },
];

export default function Opportunity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section
      id="opportunity"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#111111' }}
    >
      {/* Subtle grid on right half */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(199,167,108,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(199,167,108,0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section label */}
        <div
          className="flex items-center gap-4 mb-16 transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
            The Opportunity
          </span>
        </div>

        {/* Main two-column layout */}
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6 items-stretch mb-16">

          {/* Left: CGI image — large and prominent */}
          <div
            className="relative overflow-hidden transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(-40px)',
              opacity: visible ? 1 : 0,
              minHeight: '520px',
            }}
          >
            <Image
              src="/Project_CGI.jpg"
              alt="St James House — CGI architectural render, Vauxhall Road, Birmingham"
              fill
              className="object-cover object-center"
              quality={90}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Gradient vignette for integration */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(
                  to right,
                  transparent 60%,
                  rgba(17,17,17,0.6) 100%
                )`,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(
                  to top,
                  rgba(17,17,17,0.5) 0%,
                  transparent 40%
                )`,
              }}
            />

            {/* Caption badge */}
            <div
              className="absolute bottom-6 left-6 px-4 py-2 flex items-center gap-2"
              style={{
                background: 'rgba(11,11,11,0.8)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(199,167,108,0.2)',
              }}
            >
              <Building2 size={12} style={{ color: '#C7A76C' }} />
              <span className="text-2xs tracking-widest uppercase" style={{ color: '#C7A76C' }}>
                Architectural CGI &middot; Vauxhall Road
              </span>
            </div>
          </div>

          {/* Right: narrative */}
          <div
            className="flex flex-col justify-center transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '150ms',
            }}
          >
            <h2
              className="font-serif text-4xl sm:text-5xl lg:text-5xl xl:text-6xl mb-6 leading-tight"
              style={{ color: '#FFFFFF' }}
            >
              Institutionally Aligned.{' '}
              <span style={{ color: '#C7A76C' }}>Structurally Supported.</span>
            </h2>

            <p className="text-base leading-[1.8] mb-5" style={{ color: '#B8B8B8' }}>
              St James House presents a rare opportunity to invest in an asset class with
              genuine supply-demand tension. Birmingham is the UK&apos;s second-largest student
              market, yet remains materially undersupplied — and that shortfall is widening.
            </p>
            <p className="text-base leading-[1.8] mb-8" style={{ color: '#B8B8B8' }}>
              The development sits within the city&apos;s core university corridor, within
              direct walkable access of two major universities and Birmingham city centre.
              The scheme has been designed to institutional standards — balanced mix,
              premium amenity, and an ESG-led approach targeting BREEAM Excellent.
            </p>

            {/* Data grid */}
            <div className="grid grid-cols-2 gap-px mb-8" style={{ background: 'rgba(255,255,255,0.04)' }}>
              {[
                { label: 'Total Beds', value: '132' },
                { label: 'Cluster Rooms', value: '99' },
                { label: 'Studio Apartments', value: '33' },
                { label: 'Building Height', value: 'G+9 Storeys' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-5"
                  style={{ background: 'rgba(22,22,22,0.9)' }}
                >
                  <div className="font-serif text-2xl mb-1" style={{ color: '#C7A76C' }}>
                    {item.value}
                  </div>
                  <div className="text-xs tracking-wide" style={{ color: '#6B6B6B' }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Pillars */}
            <div className="space-y-3">
              {pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className="p-4 border flex items-start gap-3 transition-all duration-300"
                  style={{
                    borderColor: 'rgba(255,255,255,0.06)',
                    background: 'rgba(22,22,22,0.5)',
                    transitionDelay: `${i * 80}ms`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(199,167,108,0.3)';
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(30,30,30,0.9)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                    (e.currentTarget as HTMLDivElement).style.background = 'rgba(22,22,22,0.5)';
                  }}
                >
                  <div
                    className="w-7 h-7 flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(199,167,108,0.1)',
                      border: '1px solid rgba(199,167,108,0.2)',
                      color: '#C7A76C',
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <div>
                    <span className="text-xs font-semibold" style={{ color: '#FFFFFF' }}>
                      {pillar.title} —{' '}
                    </span>
                    <span className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                      {pillar.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
