'use client';

import { useEffect, useRef, useState } from 'react';
import { BedDouble, Users, LayoutGrid, Coffee, Bike, Leaf } from 'lucide-react';

const accommodationTypes = [
  {
    icon: <Users size={18} />,
    type: 'Cluster Rooms',
    count: 99,
    pct: 75,
    description: 'Premium and standard cluster bedrooms with shared kitchen/dining facilities. Designed to foster community and social interaction.',
  },
  {
    icon: <BedDouble size={18} />,
    type: 'Studio Apartments',
    count: 33,
    pct: 25,
    description: 'Self-contained studios offering privacy and independence. Including accessible and premium studio options.',
  },
];

const amenities = [
  { icon: <LayoutGrid size={16} />, text: 'Resident Amenity Space' },
  { icon: <Coffee size={16} />, text: 'Common Area Facilities' },
  { icon: <Bike size={16} />, text: 'Secure Cycle Storage — 62.8m²' },
  { icon: <Leaf size={16} />, text: 'ESG-Led Design Principles' },
  { icon: <BedDouble size={16} />, text: 'Laundry Facilities' },
  { icon: <Users size={16} />, text: 'Operational Management Office' },
];

const levels = [
  { label: 'Ground Floor', content: 'Reception, amenity (55.2m²), office (7.1m²), cycle storage (62.8m²), laundry, refuse, plant' },
  { label: 'Level 1', content: 'Mixed cluster and premium studio typologies with amenity space (72.1m²)' },
  { label: 'Levels 2–9', content: 'Typical cluster flats (Flat A & B) with premium studios — consistent residential floors' },
];

export default function Development() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeLevel, setActiveLevel] = useState(0);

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
      id="development"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0D0D0D' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(199,167,108,0.3), transparent)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div
          className="mb-20 transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              The Development
            </span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight" style={{ color: '#FFFFFF' }}>
              Institutionally Designed.{' '}
              <span style={{ color: '#C7A76C' }}>Built for the Future.</span>
            </h2>
            <p className="text-base leading-[1.8] self-end" style={{ color: '#B8B8B8' }}>
              A 10-storey PBSA scheme comprising a balanced mix of cluster rooms and studios,
              designed to institutional standards with dedicated amenity provision, ESG-led
              infrastructure, and strong university accessibility.
            </p>
          </div>
        </div>

        {/* Summary stats */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 border mb-16"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          {[
            { value: '132', label: 'Student Beds', sub: 'Total' },
            { value: '99', label: 'Cluster Rooms', sub: '75% of mix' },
            { value: '33', label: 'Studios', sub: '25% of mix' },
            { value: 'G+9', label: 'Storeys', sub: '10 levels total' },
          ].map((item, i) => (
            <div
              key={item.label}
              className="p-8 border-r last:border-r-0 text-center transition-all duration-700"
              style={{
                borderColor: 'rgba(255,255,255,0.06)',
                background: 'rgba(22,22,22,0.6)',
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div className="font-serif text-4xl lg:text-5xl mb-1" style={{ color: '#C7A76C' }}>
                {item.value}
              </div>
              <div className="text-sm font-medium mb-1" style={{ color: '#FFFFFF' }}>
                {item.label}
              </div>
              <div className="text-xs" style={{ color: '#6B6B6B' }}>{item.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left: accommodation mix */}
          <div
            className="transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(-30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '250ms',
            }}
          >
            <h3 className="text-xl font-semibold mb-8" style={{ color: '#FFFFFF' }}>
              Accommodation Mix
            </h3>

            {/* Donut chart */}
            <div className="flex items-center gap-8 mb-8">
              <div className="relative flex-shrink-0">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="20" />
                  {/* 75% cluster */}
                  <circle
                    cx="70"
                    cy="70"
                    r="50"
                    fill="none"
                    stroke="#C7A76C"
                    strokeWidth="20"
                    strokeDasharray={`${visible ? 75 * 3.14159 : 0} 314.159`}
                    strokeDashoffset="78.54"
                    strokeLinecap="butt"
                    transform="rotate(-90 70 70)"
                    style={{ transition: 'stroke-dasharray 1.5s cubic-bezier(0.16,1,0.3,1) 400ms' }}
                  />
                  {/* 25% studios */}
                  <circle
                    cx="70"
                    cy="70"
                    r="50"
                    fill="none"
                    stroke="#4A6CF7"
                    strokeWidth="20"
                    strokeDasharray={`${visible ? 25 * 3.14159 : 0} 314.159`}
                    strokeDashoffset={`${-(75 * 3.14159) + 78.54}`}
                    strokeLinecap="butt"
                    transform="rotate(-90 70 70)"
                    style={{ transition: 'stroke-dasharray 1.5s cubic-bezier(0.16,1,0.3,1) 500ms' }}
                  />
                  <text x="70" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontFamily="DM Serif Display, serif">132</text>
                  <text x="70" y="82" textAnchor="middle" fill="#6B6B6B" fontSize="9">BEDS</text>
                </svg>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3" style={{ background: '#C7A76C' }} />
                    <span className="text-sm font-medium" style={{ color: '#FFFFFF' }}>75% Cluster Rooms</span>
                  </div>
                  <span className="text-xs" style={{ color: '#6B6B6B' }}>99 beds</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3" style={{ background: '#4A6CF7' }} />
                    <span className="text-sm font-medium" style={{ color: '#FFFFFF' }}>25% Studio Apartments</span>
                  </div>
                  <span className="text-xs" style={{ color: '#6B6B6B' }}>33 beds</span>
                </div>
              </div>
            </div>

            {/* Accommodation type details */}
            <div className="space-y-4">
              {accommodationTypes.map((acc, i) => (
                <div
                  key={acc.type}
                  className="p-5 border transition-all duration-300"
                  style={{
                    background: 'rgba(22,22,22,0.8)',
                    borderColor: 'rgba(255,255,255,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(199,167,108,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 flex items-center justify-center"
                        style={{ background: 'rgba(199,167,108,0.1)', color: '#C7A76C' }}
                      >
                        {acc.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>{acc.type}</div>
                        <div className="text-xs" style={{ color: '#C7A76C' }}>{acc.count} beds</div>
                      </div>
                    </div>
                    <div className="font-serif text-2xl" style={{ color: '#C7A76C' }}>{acc.pct}%</div>
                  </div>
                  <p className="text-xs leading-relaxed mt-3" style={{ color: '#B8B8B8' }}>
                    {acc.description}
                  </p>
                  <div
                    className="h-1 mt-3 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: visible ? `${acc.pct}%` : '0%',
                        background: i === 0 ? '#C7A76C' : '#4A6CF7',
                        transition: `width 1.5s cubic-bezier(0.16,1,0.3,1) ${600 + i * 200}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: floor levels + amenities */}
          <div
            className="space-y-6 transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '350ms',
            }}
          >
            {/* Floor navigator */}
            <div>
              <h3 className="text-xl font-semibold mb-6" style={{ color: '#FFFFFF' }}>
                Floor Schedule
              </h3>
              <div className="flex gap-2 mb-4 flex-wrap">
                {levels.map((level, i) => (
                  <button
                    key={level.label}
                    onClick={() => setActiveLevel(i)}
                    className="px-4 py-2 text-xs tracking-wide transition-all duration-300"
                    style={{
                      background: activeLevel === i ? '#C7A76C' : 'rgba(22,22,22,0.8)',
                      color: activeLevel === i ? '#0B0B0B' : '#B8B8B8',
                      border: `1px solid ${activeLevel === i ? '#C7A76C' : 'rgba(255,255,255,0.08)'}`,
                      fontWeight: activeLevel === i ? '600' : '400',
                    }}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
              <div
                className="p-6 border"
                style={{
                  background: 'rgba(14,14,14,0.9)',
                  borderColor: 'rgba(199,167,108,0.15)',
                  minHeight: '80px',
                }}
              >
                <div className="text-xs font-semibold mb-2 tracking-widest uppercase" style={{ color: '#C7A76C' }}>
                  {levels[activeLevel].label}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
                  {levels[activeLevel].content}
                </p>
              </div>
            </div>

            {/* Building schematic */}
            <div
              className="p-6 border"
              style={{
                background: 'rgba(14,14,14,0.9)',
                borderColor: 'rgba(255,255,255,0.06)',
              }}
            >
              <h4 className="text-xs tracking-widest uppercase mb-4" style={{ color: '#6B6B6B' }}>
                Building Profile — Vauxhall Road Elevation
              </h4>
              <div className="flex items-end gap-1 h-40 justify-center">
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 transition-all duration-700 cursor-pointer"
                    style={{
                      height: visible ? `${((i + 1) / 10) * 100}%` : '0%',
                      background:
                        i === activeLevel
                          ? '#C7A76C'
                          : i === 0
                          ? 'rgba(199,167,108,0.3)'
                          : 'rgba(199,167,108,0.12)',
                      transitionDelay: `${i * 60}ms`,
                      border: i === activeLevel ? '1px solid #C7A76C' : '1px solid rgba(255,255,255,0.06)',
                    }}
                    onClick={() => setActiveLevel(Math.min(i, levels.length - 1))}
                  />
                )).reverse()}
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-2xs" style={{ color: '#6B6B6B' }}>Ground</span>
                <span className="text-2xs" style={{ color: '#6B6B6B' }}>Level 9</span>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-base font-semibold mb-4" style={{ color: '#FFFFFF' }}>
                Resident Amenities
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {amenities.map((amenity, i) => (
                  <div
                    key={amenity.text}
                    className="flex items-center gap-2 p-3 border"
                    style={{
                      background: 'rgba(22,22,22,0.6)',
                      borderColor: 'rgba(255,255,255,0.05)',
                      transform: visible ? 'translateY(0)' : 'translateY(10px)',
                      opacity: visible ? 1 : 0,
                      transition: `transform 0.6s ease ${700 + i * 80}ms, opacity 0.6s ease ${700 + i * 80}ms`,
                    }}
                  >
                    <span style={{ color: '#C7A76C' }}>{amenity.icon}</span>
                    <span className="text-xs" style={{ color: '#B8B8B8' }}>{amenity.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
