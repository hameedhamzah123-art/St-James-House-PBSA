'use client';

import Image from 'next/image';
import { Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative py-16 overflow-hidden"
      style={{ background: '#080808' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(199,167,108,0.3), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            {/* Project logo */}
            <div className="flex items-center gap-4 mb-5">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/Project_Logo.png"
                  alt="St James House"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide" style={{ color: '#FFFFFF' }}>
                  St James House
                </div>
                <div className="text-xs tracking-widest uppercase" style={{ color: '#6B6B6B' }}>
                  PBSA Birmingham
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-xs mb-6" style={{ color: '#6B6B6B' }}>
              A 132-bed Purpose Built Student Accommodation development in Birmingham, UK.
              Planning consent secured. Targeting BREEAM Excellent.
            </p>
            {/* Developer logo */}
            <div
              className="inline-flex items-center gap-3 px-4 py-3 border"
              style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(22,22,22,0.6)' }}
            >
              <div className="relative w-8 h-8 flex-shrink-0">
                <Image
                  src="/Company_Logo.png"
                  alt="7M"
                  width={32}
                  height={32}
                  className="object-contain"
                  style={{ filter: 'brightness(0) invert(1) opacity(0.5)' }}
                />
              </div>
              <span className="text-2xs tracking-widest uppercase" style={{ color: '#6B6B6B' }}>
                Developer
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-4 font-medium" style={{ color: '#6B6B6B' }}>
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Overview', href: '#overview' },
                { label: 'Opportunity', href: '#opportunity' },
                { label: 'Location', href: '#location' },
                { label: 'Market', href: '#market' },
                { label: 'Development', href: '#development' },
                { label: 'Sustainability', href: '#sustainability' },
                { label: 'Planning', href: '#planning' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    const el = document.getElementById(link.href.slice(1));
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs text-left transition-colors duration-300 hover:text-white"
                  style={{ color: '#6B6B6B' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-4 font-medium" style={{ color: '#6B6B6B' }}>
              Contact
            </h4>
            <div className="space-y-3 mb-6">
              <div className="text-xs" style={{ color: '#B8B8B8' }}>
                <div className="mb-1 font-medium" style={{ color: '#FFFFFF' }}>Development Address</div>
                1 St James&apos; Place, Nechells<br />
                Birmingham, B7 4JE
              </div>
              <div className="text-xs" style={{ color: '#B8B8B8' }}>
                <div className="mb-1 font-medium" style={{ color: '#FFFFFF' }}>Planning Reference</div>
                Application 2025/06137/PA<br />
                Birmingham City Council
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-1.5 text-xs transition-colors duration-300"
                style={{ color: '#C7A76C' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#D4BC8A')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#C7A76C')}
              >
                <Mail size={14} />
                Enquire Now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p className="text-xs" style={{ color: '#6B6B6B' }}>
              &copy; {new Date().getFullYear()} St James House PBSA. All rights reserved.
            </p>
            <div
              className="hidden sm:block w-px h-3"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            />
            <p className="text-xs" style={{ color: '#6B6B6B' }}>
              This material is for informational purposes only and does not constitute investment advice.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div
                className="px-2 py-1 text-2xs tracking-widest uppercase"
                style={{
                  border: '1px solid rgba(199,167,108,0.2)',
                  color: '#C7A76C',
                  background: 'rgba(199,167,108,0.05)',
                }}
              >
                PBSA
              </div>
              <div
                className="px-2 py-1 text-2xs tracking-widest uppercase"
                style={{
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: '#6B6B6B',
                }}
              >
                Birmingham
              </div>
            </div>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 flex items-center justify-center border transition-all duration-300 hover:border-gold"
              style={{
                borderColor: 'rgba(255,255,255,0.1)',
                color: '#6B6B6B',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#C7A76C';
                (e.currentTarget as HTMLButtonElement).style.color = '#C7A76C';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)';
                (e.currentTarget as HTMLButtonElement).style.color = '#6B6B6B';
              }}
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
