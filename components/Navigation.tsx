'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Opportunity', href: '#opportunity' },
  { label: 'Location', href: '#location' },
  { label: 'Market', href: '#market' },
  { label: 'Development', href: '#development' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(11,11,11,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(199,167,108,0.1)' : 'none',
        }}
      >
        {/* Full-width row — logo hugs the left edge */}
        <div className="flex items-center justify-between h-20 px-4 lg:px-6">

          {/* Logo — left corner */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 flex-shrink-0 group"
          >
            <div className="relative w-9 h-9 flex items-center justify-center">
              <Image
                src="/Project_Logo.png"
                alt="St James House"
                width={36}
                height={36}
                className="object-contain"
                style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(2) hue-rotate(5deg) brightness(0.9)' }}
                priority
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span
                className="text-xs tracking-[0.18em] uppercase font-semibold"
                style={{ color: '#FFFFFF' }}
              >
                St James House
              </span>
              <span
                className="tracking-[0.12em] uppercase"
                style={{ color: '#6B6B6B', fontSize: '8px' }}
              >
                PBSA Birmingham
              </span>
            </div>
          </button>

          {/* Desktop links — centred, pushed down 6px from the logo baseline */}
          <div className="hidden lg:flex items-center gap-7 mt-1.5">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="relative nav-link text-xs tracking-widest uppercase font-medium transition-colors duration-300"
                style={{
                  color: activeSection === link.href.slice(1) ? '#C7A76C' : '#B8B8B8',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + mobile toggle — right corner */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('#contact')}
              className="hidden lg:block btn-gold text-xs tracking-widest uppercase font-medium px-5 py-2.5 border transition-all duration-300 mt-1.5"
              style={{ borderColor: '#C7A76C', color: '#C7A76C', background: 'transparent' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = '#C7A76C';
                (e.currentTarget as HTMLButtonElement).style.color = '#0B0B0B';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = '#C7A76C';
              }}
            >
              Enquire
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
              style={{ color: '#C7A76C' }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 lg:hidden transition-all duration-500"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          background: 'rgba(11,11,11,0.97)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-serif text-3xl transition-colors duration-300"
              style={{
                color: activeSection === link.href.slice(1) ? '#C7A76C' : '#FFFFFF',
                transitionDelay: `${i * 50}ms`,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: menuOpen ? 1 : 0,
                transition: `transform 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 60}ms, opacity 0.5s ease ${i * 60}ms`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="mt-6 px-8 py-4 border text-sm tracking-widest uppercase"
            style={{ borderColor: '#C7A76C', color: '#C7A76C' }}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </>
  );
}
