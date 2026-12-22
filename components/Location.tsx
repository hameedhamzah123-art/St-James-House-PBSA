'use client';

import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Train, Bus, Zap, MapPin, Building2 } from 'lucide-react';

interface Location {
  id: string;
  name: string;
  distance: string;
  type: 'university' | 'transport' | 'city';
  icon: React.ReactNode;
  angle: number;
  distanceRatio: number;
}

const locations: Location[] = [
  {
    id: 'bcu',
    name: 'Birmingham City University',
    distance: '7 min walk',
    type: 'university',
    icon: <GraduationCap size={16} />,
    angle: -70,
    distanceRatio: 0.72,
  },
  {
    id: 'aston',
    name: 'Aston University',
    distance: '12 min walk',
    type: 'university',
    icon: <GraduationCap size={16} />,
    angle: -25,
    distanceRatio: 0.85,
  },
  {
    id: 'curzon',
    name: 'Curzon Street HS2',
    distance: '0.2 mi',
    type: 'transport',
    icon: <Zap size={16} />,
    angle: 95,
    distanceRatio: 0.6,
  },
  {
    id: 'moor',
    name: 'Moor Street Station',
    distance: '0.8 mi',
    type: 'transport',
    icon: <Train size={16} />,
    angle: -125,
    distanceRatio: 0.78,
  },
  {
    id: 'newst',
    name: 'New Street Station',
    distance: '1.0 mi',
    type: 'transport',
    icon: <Train size={16} />,
    angle: 165,
    distanceRatio: 0.92,
  },
  {
    id: 'snow',
    name: 'Snow Hill Station',
    distance: '0.9 mi',
    type: 'transport',
    icon: <Train size={16} />,
    angle: 50,
    distanceRatio: 0.78,
  },
  {
    id: 'citycentre',
    name: 'Birmingham City Centre',
    distance: 'Direct bus access',
    type: 'city',
    icon: <Building2 size={16} />,
    angle: 25,
    distanceRatio: 0.95,
  },
];

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const activeId = hoveredId || selectedId;

  const getMarkerPosition = (loc: Location, containerSize: number) => {
    const centerX = 50;
    const centerY = 50;
    const maxRadius = 38;
    const radius = maxRadius * loc.distanceRatio;
    const rad = (loc.angle * Math.PI) / 180;
    const x = centerX + radius * Math.cos(rad);
    const y = centerY + radius * Math.sin(rad);
    return { x, y };
  };

  return (
    <section
      id="location"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0B0B0B' }}
    >
      {/* Subtle ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 30% 50%, rgba(199,167,108,0.04) 0%, transparent 70%)',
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
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-10" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              Location &amp; Connectivity
            </span>
            <div className="h-px w-10" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-5" style={{ color: '#FFFFFF' }}>
            Unrivalled <span style={{ color: '#C7A76C' }}>Connectivity</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#B8B8B8' }}>
            Positioned at the heart of Birmingham&apos;s knowledge quarter — within walking distance
            of two major universities and the forthcoming Curzon Street HS2 terminus.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Map visualization */}
          <div
            className="relative transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(-50px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '200ms',
            }}
          >
            <div
              className="relative w-full aspect-square max-w-lg mx-auto"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(22,22,22,0.9) 0%, rgba(14,14,14,0.95) 70%, rgba(11,11,11,1) 100%)',
                border: '1px solid rgba(199,167,108,0.1)',
              }}
            >
              {/* Street grid pattern */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(199,167,108,0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(199,167,108,0.08) 1px, transparent 1px)
                  `,
                  backgroundSize: '32px 32px',
                }}
              />

              {/* Radial distance rings */}
              {[0.3, 0.5, 0.7, 0.9].map((r, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border transition-all duration-700"
                  style={{
                    left: `${50 - r * 50}%`,
                    top: `${50 - r * 50}%`,
                    width: `${r * 100}%`,
                    height: `${r * 100}%`,
                    borderColor: 'rgba(199,167,108,0.06)',
                    opacity: visible ? 1 : 0,
                    transitionDelay: `${400 + i * 100}ms`,
                  }}
                />
              ))}

              {/* Connection lines SVG */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="lineGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(199,167,108,0.1)" />
                    <stop offset="50%" stopColor="rgba(199,167,108,0.5)" />
                    <stop offset="100%" stopColor="rgba(199,167,108,0.1)" />
                  </linearGradient>
                  <linearGradient id="lineBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(74,108,247,0.1)" />
                    <stop offset="50%" stopColor="rgba(74,108,247,0.5)" />
                    <stop offset="100%" stopColor="rgba(74,108,247,0.1)" />
                  </linearGradient>
                </defs>

                {locations.map((loc) => {
                  const pos = getMarkerPosition(loc, 100);
                  const isActive = activeId === loc.id;
                  const gradient = loc.type === 'university' ? 'url(#lineGold)' : loc.type === 'transport' ? 'url(#lineBlue)' : 'rgba(74,175,80,0.3)';

                  return (
                    <line
                      key={loc.id}
                      x1="50"
                      y1="50"
                      x2={visible ? pos.x : 50}
                      y2={visible ? pos.y : 50}
                      stroke={isActive ? (loc.type === 'university' ? '#C7A76C' : loc.type === 'transport' ? '#4A6CF7' : '#4CAF50') : gradient}
                      strokeWidth={isActive ? 1.5 : 0.5}
                      strokeDasharray={isActive ? 'none' : '3,3'}
                      style={{
                        transition: 'all 0.5s ease',
                        transitionDelay: `${600 + locations.indexOf(loc) * 80}ms`,
                      }}
                    />
                  );
                })}
              </svg>

              {/* Central development marker with glow */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              >
                {/* Radial glow */}
                <div
                  className="absolute inset-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000"
                  style={{
                    width: visible ? '160px' : '0px',
                    height: visible ? '160px' : '0px',
                    background: 'radial-gradient(circle, rgba(199,167,108,0.2) 0%, rgba(199,167,108,0.05) 40%, transparent 70%)',
                    opacity: visible ? 1 : 0,
                    transitionDelay: '300ms',
                  }}
                />
                {/* Inner glow pulse */}
                <div
                  className="absolute inset-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: '80px',
                    height: '80px',
                    background: 'radial-gradient(circle, rgba(199,167,108,0.3) 0%, transparent 70%)',
                    animation: visible ? 'pulse 3s ease-in-out infinite' : 'none',
                  }}
                />
                {/* Marker */}
                <div
                  className="relative w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #C7A76C 0%, #D4BC8A 50%, #A88A50 100%)',
                    boxShadow: '0 0 30px rgba(199,167,108,0.5), 0 2px 10px rgba(0,0,0,0.5)',
                  }}
                >
                  <MapPin size={20} style={{ color: '#0B0B0B' }} />
                </div>
                {/* Label */}
                <div
                  className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-center"
                >
                  <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#C7A76C' }}>
                    St James House
                  </div>
                </div>
              </div>

              {/* Location markers */}
              {locations.map((loc, i) => {
                const pos = getMarkerPosition(loc, 100);
                const isActive = activeId === loc.id;
                const isUniversity = loc.type === 'university';
                const isTransport = loc.type === 'transport';
                const color = isUniversity ? '#C7A76C' : isTransport ? '#4A6CF7' : '#4CAF50';
                const bgColor = isUniversity ? 'rgba(199,167,108,0.15)' : isTransport ? 'rgba(74,108,247,0.15)' : 'rgba(74,175,80,0.15)';

                return (
                  <div
                    key={loc.id}
                    className="absolute z-10 cursor-pointer transition-all duration-500"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      transform: 'translate(-50%, -50%)',
                      opacity: visible ? 1 : 0,
                      transitionDelay: `${500 + i * 80}ms`,
                    }}
                    onMouseEnter={() => setHoveredId(loc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    {/* Pulse ring on active */}
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{
                          background: `${color}30`,
                          transform: 'scale(1.8)',
                          animationDuration: '1.5s',
                        }}
                      />
                    )}
                    {/* Marker circle */}
                    <div
                      className="relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: bgColor,
                        border: `1px solid ${color}${isActive ? '' : '60'}`,
                        boxShadow: isActive ? `0 0 20px ${color}50` : 'none',
                        transform: isActive ? 'scale(1.2)' : 'scale(1)',
                      }}
                    >
                      <span style={{ color }}>{loc.icon}</span>
                    </div>
                    {/* Label on active */}
                    {isActive && (
                      <div
                        className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-center pointer-events-none"
                        style={{
                          opacity: visible ? 1 : 0,
                          transition: 'opacity 0.3s ease',
                        }}
                      >
                        <div className="text-2xs font-medium" style={{ color: '#FFFFFF' }}>
                          {loc.name}
                        </div>
                        <div className="text-2xs" style={{ color }}>
                          {loc.distance}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Compass */}
              <div
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center"
                style={{ opacity: 0.4 }}
              >
                <div className="relative w-full h-full">
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 text-2xs font-light"
                    style={{ color: '#C7A76C' }}
                  >
                    N
                  </div>
                  <div className="absolute inset-2 rounded-full border" style={{ borderColor: 'rgba(199,167,108,0.2)' }} />
                  <div
                    className="absolute top-1/2 left-1/2 w-0.5 h-3 -translate-x-1/2 -translate-y-full origin-bottom"
                    style={{ background: '#C7A76C' }}
                  />
                </div>
              </div>

              {/* Legend */}
              <div
                className="absolute bottom-4 left-4 flex gap-4"
              >
                {[
                  { color: '#C7A76C', label: 'Universities' },
                  { color: '#4A6CF7', label: 'Transport' },
                  { color: '#4CAF50', label: 'City' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: item.color }}
                    />
                    <span className="text-2xs" style={{ color: '#6B6B6B' }}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Location list */}
          <div
            className="space-y-3 transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(50px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '400ms',
            }}
          >
            {locations.map((loc, i) => {
              const isActive = activeId === loc.id;
              const isUniversity = loc.type === 'university';
              const isTransport = loc.type === 'transport';
              const color = isUniversity ? '#C7A76C' : isTransport ? '#4A6CF7' : '#4CAF50';

              return (
                <div
                  key={loc.id}
                  className="group relative p-5 transition-all duration-300 cursor-pointer"
                  style={{
                    background: isActive ? 'rgba(22,22,22,0.9)' : 'rgba(22,22,22,0.5)',
                    border: `1px solid ${isActive ? `${color}30` : 'rgba(255,255,255,0.05)'}`,
                    boxShadow: isActive ? `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 ${color}15` : 'none',
                    transform: visible ? 'translateY(0)' : 'translateY(20px)',
                    opacity: visible ? 1 : 0,
                    transitionDelay: `${500 + i * 60}ms`,
                  }}
                  onMouseEnter={() => setHoveredId(loc.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(selectedId === loc.id ? null : loc.id)}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 flex items-center justify-center transition-all duration-300"
                      style={{
                        background: `${color}12`,
                        border: `1px solid ${color}25`,
                        color,
                        transform: isActive ? 'scale(1.1)' : 'scale(1)',
                      }}
                    >
                      {loc.icon}
                    </div>
                    <div className="flex-1">
                      <div
                        className="text-sm font-medium transition-colors duration-200"
                        style={{ color: isActive ? '#FFFFFF' : '#E8E8E8' }}
                      >
                        {loc.name}
                      </div>
                      <div
                        className="text-xs mt-0.5"
                        style={{ color }}
                      >
                        {loc.distance}
                      </div>
                    </div>
                    <div
                      className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                      style={{
                        background: isActive ? color : 'transparent',
                        boxShadow: isActive ? `0 0 8px ${color}` : 'none',
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* Summary card */}
            <div
              className="p-6 text-center mt-4 transition-all duration-700"
              style={{
                background: 'linear-gradient(135deg, rgba(199,167,108,0.08) 0%, rgba(199,167,108,0.03) 100%)',
                border: '1px solid rgba(199,167,108,0.15)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '900ms',
              }}
            >
              <div className="flex items-center justify-center gap-3 mb-3">
                <MapPin size={16} style={{ color: '#C7A76C' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#C7A76C' }}>
                  Prime Position
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
                Direct walkable access to 76,000+ students across two major universities,
                with forthcoming HS2 connectivity positioning Birmingham within
                49 minutes of London.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
        }
      `}</style>
    </section>
  );
}
