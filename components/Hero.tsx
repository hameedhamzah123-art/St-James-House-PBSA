'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame: number;
    let offset = 0;

    const animate = () => {
      offset = (offset + 0.02) % 80;
      if (gridRef.current) {
        gridRef.current.style.backgroundPosition = `0 ${offset}px`;
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScroll = () => {
    const el = document.getElementById('overview');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#0B0B0B' }}
    >
      {/* CGI background — full viewport */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Project_CGI.jpg"
          alt="St James House — architectural CGI render"
          fill
          className="object-cover object-center"
          priority
          quality={90}
          sizes="100vw"
        />
        {/* Cinematic multi-layer overlay: preserves CGI detail while ensuring text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(to bottom,
                rgba(11,11,11,0.72) 0%,
                rgba(11,11,11,0.55) 35%,
                rgba(11,11,11,0.65) 65%,
                rgba(11,11,11,0.92) 100%
              )
            `,
          }}
        />
        {/* Subtle gold tint to tie CGI into the brand palette */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(199,167,108,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Animated architectural grid overlay — subtle on top of CGI */}
      <div
        ref={gridRef}
        className="absolute inset-0 z-1"
        style={{
          backgroundImage: `
            linear-gradient(rgba(199,167,108,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(199,167,108,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Corner accents */}
      <div
        className="absolute top-24 left-8 w-16 h-16 border-l border-t opacity-40 z-10"
        style={{ borderColor: '#C7A76C' }}
      />
      <div
        className="absolute bottom-24 right-8 w-16 h-16 border-r border-b opacity-40 z-10"
        style={{ borderColor: '#C7A76C' }}
      />

      {/* Floating vertical accent lines */}
      <div
        className="absolute left-12 top-1/4 bottom-1/4 w-px opacity-20 z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, #C7A76C, transparent)' }}
      />
      <div
        className="absolute right-12 top-1/4 bottom-1/4 w-px opacity-20 z-10"
        style={{ background: 'linear-gradient(to bottom, transparent, #C7A76C, transparent)' }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        {/* Logo mark */}
        <div className="hero-animate-1 flex flex-col items-center mb-10">
          <div className="relative w-16 h-16 mb-5 drop-shadow-2xl">
            <Image
              src="/Project_Logo.png"
              alt="St James House"
              width={64}
              height={64}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="h-px w-12 opacity-50" style={{ background: '#C7A76C' }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-medium"
              style={{ color: '#C7A76C' }}
            >
              Birmingham &middot; PBSA &middot; Investment Opportunity
            </span>
            <div className="h-px w-12 opacity-50" style={{ background: '#C7A76C' }} />
          </div>
        </div>

        {/* Main heading */}
        <h1 className="hero-animate-2 font-serif mb-6" style={{ lineHeight: '1.05' }}>
          <span
            className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl"
            style={{
              color: '#FFFFFF',
              textShadow: '0 2px 40px rgba(0,0,0,0.6)',
            }}
          >
            A Symbol of
          </span>
          <span
            className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl italic"
            style={{
              color: '#C7A76C',
              textShadow: '0 2px 40px rgba(0,0,0,0.5)',
            }}
          >
            Birmingham&apos;s Future
          </span>
        </h1>

        {/* Divider */}
        <div
          className="hero-animate-3 mx-auto mb-8 h-px w-32"
          style={{ background: 'linear-gradient(90deg, transparent, #C7A76C, transparent)' }}
        />

        {/* Subheading */}
        <p
          className="hero-animate-3 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-12"
          style={{ color: 'rgba(220,220,220,0.9)', textShadow: '0 1px 20px rgba(0,0,0,0.8)' }}
        >
          An institutionally aligned Purpose Built Student Accommodation opportunity
          positioned within one of the UK&apos;s strongest and fastest-growing student markets.
        </p>

        {/* Buttons */}
        <div className="hero-animate-4 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={handleScroll}
            className="btn-gold group relative overflow-hidden px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
            style={{ background: '#C7A76C', color: '#0B0B0B' }}
          >
            <span className="relative z-10">Explore Opportunity</span>
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold px-8 py-4 text-sm tracking-widest uppercase font-medium border transition-all duration-300"
            style={{
              borderColor: 'rgba(199,167,108,0.6)',
              color: '#FFFFFF',
              background: 'rgba(11,11,11,0.4)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#C7A76C';
              (e.currentTarget as HTMLButtonElement).style.color = '#C7A76C';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(199,167,108,0.6)';
              (e.currentTarget as HTMLButtonElement).style.color = '#FFFFFF';
            }}
          >
            Request Brochure
          </button>
        </div>

        {/* Key stats strip — glassmorphic */}
        <div
          className="hero-animate-5 grid grid-cols-3 gap-px max-w-lg mx-auto"
          style={{
            background: 'rgba(199,167,108,0.15)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(199,167,108,0.2)',
          }}
        >
          {[
            { value: '132', label: 'Beds' },
            { value: '76K+', label: 'Students' },
            { value: '29,400', label: 'Bed Shortfall' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="py-5 px-4 text-center"
              style={{ background: 'rgba(11,11,11,0.5)' }}
            >
              <div className="font-serif text-2xl sm:text-3xl mb-1" style={{ color: '#C7A76C' }}>
                {stat.value}
              </div>
              <div className="text-2xs sm:text-xs tracking-widest uppercase" style={{ color: '#B8B8B8' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator — fades out on scroll */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator z-10 transition-all duration-500"
        style={{
          color: '#6B6B6B',
          opacity: scrolled ? 0 : 1,
          pointerEvents: scrolled ? 'none' : 'auto',
        }}
      >
        <span className="text-2xs tracking-[0.2em] uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Scroll
        </span>
        <ChevronDown size={16} style={{ color: '#C7A76C' }} />
      </button>
    </section>
  );
}
