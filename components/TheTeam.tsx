'use client';

import { useEffect, useRef, useState } from 'react';

const teamMembers = [
  { role: 'Air Quality', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Arboricultural', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Architects', firm: 'Corstorphine + Wright', subtitle: 'Architects' },
  { role: 'BREEAM', firm: 'Scott White and Hookins', subtitle: 'Sustainability' },
  { role: 'Contamination', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Drainage & Flood', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Energy', firm: 'HBa Consulting Engineers', subtitle: 'MEP Engineering' },
  { role: 'Fire Safety', firm: 'Ashton Fire', subtitle: 'Fire Consultants' },
  { role: 'Heritage', firm: 'Heritage Information', subtitle: 'Design Consultants' },
  { role: 'Market Analysis', firm: 'Cushman & Wakefield', subtitle: 'Real Estate' },
  { role: 'Noise', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Planning Consultant', firm: 'Holland Lloyd', subtitle: 'Planning' },
  { role: 'Rights of Light', firm: 'Pell Frischmann', subtitle: 'Consulting Engineers' },
  { role: 'Topography', firm: 'Greenhatch Group', subtitle: 'Surveyors' },
  { role: 'Transport', firm: 'DTA', subtitle: 'Transport Consultants' },
];

export default function TheTeam() {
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
      id="team"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#111111' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(199,167,108,0.3), transparent)' }}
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
              Professional Team
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            The Team
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            A comprehensive professional team assembled to deliver the highest quality
            PBSA development within Birmingham&apos;s core university corridor.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {teamMembers.map((member, i) => (
            <div
              key={`${member.role}-${i}`}
              className="p-5 border transition-all duration-500"
              style={{
                background: 'rgba(22,22,22,0.7)',
                borderColor: 'rgba(255,255,255,0.06)',
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 50}ms`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(199,167,108,0.25)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(28,28,28,0.9)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(22,22,22,0.7)';
              }}
            >
              <div className="text-2xs tracking-widest uppercase mb-2" style={{ color: '#6B6B6B' }}>
                {member.role}
              </div>
              <div
                className="w-full h-px mb-3"
                style={{ background: 'rgba(199,167,108,0.15)' }}
              />
              <div className="text-xs font-semibold leading-tight mb-0.5" style={{ color: '#FFFFFF' }}>
                {member.firm}
              </div>
              <div className="text-2xs" style={{ color: '#6B6B6B' }}>
                {member.subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
