'use client';

import { useEffect, useRef, useState } from 'react';
import { Wind, Sun, Sprout, Bike, Package, MapPin, Shield, Zap } from 'lucide-react';

const esgFeatures = [
  {
    icon: <Wind size={24} />,
    title: 'Air Source Heat Pumps',
    description: 'Efficient low-carbon heating designed to reduce operational energy demand.',
  },
  {
    icon: <Sun size={24} />,
    title: 'Solar PV Panels',
    description: 'On-site renewable energy generation supporting reduced carbon intensity.',
  },
  {
    icon: <Sprout size={24} />,
    title: 'Biodiversity Enhancements',
    description: 'Integrated ecological improvements designed to enhance the local environment.',
  },
  {
    icon: <Package size={24} />,
    title: 'Sustainable Materials',
    description: 'Responsible material specification supporting durability and long-term efficiency.',
  },
  {
    icon: <Bike size={24} />,
    title: 'Cycle-Led Transport Strategy',
    description: 'Designed to reduce car dependency and encourage sustainable movement.',
  },
  {
    icon: <MapPin size={24} />,
    title: 'Walkable University Access',
    description: 'Direct access to Aston University and Birmingham City University on foot.',
  },
  {
    icon: <Zap size={24} />,
    title: 'Sustainable City-Centre Location',
    description: 'Walkable access to public transport, local amenities, and employment opportunities.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Long-Term Operational Resilience',
    description: 'Designed to support modern occupier expectations and institutional-grade performance.',
  },
];

export default function Sustainability() {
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
      id="sustainability"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0A0A0A' }}
    >
      {/* Particle-like dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              background: '#C7A76C',
              left: `${(i * 37 + 10) % 100}%`,
              top: `${(i * 53 + 15) % 100}%`,
              opacity: 0.06 + (i % 4) * 0.02,
              animation: `particleFloat ${8 + (i % 6)}s linear ${(i * 1.3)}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(199,167,108,0.4), transparent)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Hero text block */}
        <div className="text-center mb-20">
          <div
            className="transition-all duration-1000"
            style={{
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              opacity: visible ? 1 : 0,
            }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-8" style={{ background: '#C7A76C' }} />
              <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
                ESG &amp; Sustainability
              </span>
              <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight" style={{ color: '#FFFFFF' }}>
              Targeting{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #C7A76C 0%, #D4BC8A 50%, #A88A50 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                BREEAM Excellent
              </span>
            </h2>

            <p className="max-w-2xl mx-auto text-base leading-[1.8]" style={{ color: '#B8B8B8' }}>
              Sustainability is a core component of the St James House development strategy.
              The scheme incorporates a comprehensive range of ESG-focused measures aligned
              with modern institutional investment standards and long-term operational resilience.
            </p>
          </div>

          {/* BREEAM badge */}
          <div
            className="inline-flex items-center gap-4 mt-10 px-8 py-4 transition-all duration-1000"
            style={{
              background: 'rgba(199,167,108,0.06)',
              border: '1px solid rgba(199,167,108,0.25)',
              transform: visible ? 'scale(1)' : 'scale(0.95)',
              opacity: visible ? 1 : 0,
              transitionDelay: '200ms',
              boxShadow: visible ? '0 0 40px rgba(199,167,108,0.08)' : 'none',
            }}
          >
            <div
              className="w-12 h-12 flex items-center justify-center"
              style={{
                background: 'rgba(199,167,108,0.15)',
                border: '1px solid rgba(199,167,108,0.3)',
              }}
            >
              <Sprout size={20} style={{ color: '#C7A76C' }} />
            </div>
            <div className="text-left">
              <div className="text-xs tracking-widest uppercase mb-0.5" style={{ color: '#6B6B6B' }}>Targeting</div>
              <div className="font-serif text-2xl" style={{ color: '#C7A76C' }}>BREEAM Excellent</div>
              <div className="text-xs" style={{ color: '#B8B8B8' }}>
                In line with Birmingham City Council planning policy
              </div>
            </div>
          </div>
        </div>

        {/* ESG features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {esgFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className="group relative p-6 border overflow-hidden cursor-default transition-all duration-500"
              style={{
                background: 'rgba(18,18,18,0.9)',
                borderColor: 'rgba(255,255,255,0.06)',
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(199,167,108,0.3)';
                el.style.background = 'rgba(25,25,25,0.95)';
                el.style.boxShadow = '0 0 30px rgba(199,167,108,0.06), 0 0 60px rgba(199,167,108,0.03)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(255,255,255,0.06)';
                el.style.background = 'rgba(18,18,18,0.9)';
                el.style.boxShadow = 'none';
              }}
            >
              {/* Background glow */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #C7A76C, transparent)' }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center mb-5 transition-all duration-300"
                style={{
                  background: 'rgba(199,167,108,0.08)',
                  border: '1px solid rgba(199,167,108,0.15)',
                  color: '#C7A76C',
                }}
              >
                {feature.icon}
              </div>

              <h3 className="text-sm font-semibold mb-2 leading-snug" style={{ color: '#FFFFFF' }}>
                {feature.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                {feature.description}
              </p>

              {/* Corner accent */}
              <div
                className="absolute bottom-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{
                  borderTop: '1px solid #C7A76C',
                  borderLeft: '1px solid #C7A76C',
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div
          className="mt-16 text-center transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            opacity: visible ? 1 : 0,
            transitionDelay: '700ms',
          }}
        >
          <div
            className="inline-block px-8 py-4"
            style={{
              borderTop: '1px solid rgba(199,167,108,0.15)',
              borderBottom: '1px solid rgba(199,167,108,0.15)',
            }}
          >
            <p className="text-xs tracking-widest uppercase" style={{ color: '#6B6B6B' }}>
              A future-focused PBSA asset aligned with modern institutional sustainability standards
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
