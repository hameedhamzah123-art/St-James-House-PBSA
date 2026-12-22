'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle, TrendingUp, Users, Building2, Leaf } from 'lucide-react';

interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  {
    value: 132,
    suffix: '',
    label: 'Student Beds',
    sublabel: '99 Cluster Rooms + 33 Studios',
    icon: <Building2 size={20} />,
  },
  {
    value: 76420,
    prefix: '',
    suffix: '+',
    label: 'Full-Time Students',
    sublabel: 'Across 5 major Birmingham universities',
    icon: <Users size={20} />,
  },
  {
    value: 29400,
    suffix: '',
    label: 'Bed Shortfall',
    sublabel: 'Structural undersupply through 2030',
    icon: <TrendingUp size={20} />,
  },
  {
    value: 11,
    suffix: '.2%',
    label: 'Rental Growth',
    sublabel: 'PBSA rents 2023/24 – 2024/25',
    icon: <TrendingUp size={20} />,
  },
];

const badges = [
  { text: 'Planning Consent Secured', icon: <CheckCircle size={14} /> },
  { text: 'BREEAM Excellent Target', icon: <Leaf size={14} /> },
  { text: "UK's 2nd Largest Student Market", icon: <Building2 size={14} /> },
];

function CountUp({
  target,
  suffix = '',
  prefix = '',
  active,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    const duration = 2200;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }, [active, target]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function InvestmentStats() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="overview"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#0B0B0B' }}
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(199,167,108,0.06) 0%, transparent 60%),
                           radial-gradient(circle at 80% 50%, rgba(199,167,108,0.04) 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              At a Glance
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Investment Highlights
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            Birmingham&apos;s structural undersupply, institutional-grade design, and secured
            planning consent create a compelling entry point into the UK&apos;s second-largest
            student market.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass group relative p-8 transition-all duration-500"
              style={{
                background: 'rgba(22,22,22,0.7)',
                border: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                opacity: visible ? 1 : 0,
                transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 120}ms, opacity 0.8s ease ${i * 120}ms`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(199,167,108,0.3)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(30,30,30,0.9)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                (e.currentTarget as HTMLDivElement).style.background = 'rgba(22,22,22,0.7)';
              }}
            >
              {/* Icon */}
              <div
                className="w-10 h-10 flex items-center justify-center mb-6"
                style={{
                  background: 'rgba(199,167,108,0.1)',
                  border: '1px solid rgba(199,167,108,0.2)',
                  color: '#C7A76C',
                }}
              >
                {stat.icon}
              </div>

              {/* Number */}
              <div
                className="font-serif text-4xl lg:text-5xl mb-2 counter-wrap"
                style={{ color: '#C7A76C' }}
              >
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  active={visible}
                />
              </div>

              {/* Label */}
              <div className="text-sm font-medium mb-1" style={{ color: '#FFFFFF' }}>
                {stat.label}
              </div>
              <div className="text-xs leading-relaxed" style={{ color: '#6B6B6B' }}>
                {stat.sublabel}
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 h-px transition-all duration-500"
                style={{
                  background: 'linear-gradient(90deg, #C7A76C, transparent)',
                  width: visible ? '60%' : '0%',
                  transitionDelay: `${i * 120 + 400}ms`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((badge, i) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 px-5 py-2.5"
              style={{
                border: '1px solid rgba(199,167,108,0.2)',
                color: '#C7A76C',
                background: 'rgba(199,167,108,0.05)',
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                opacity: visible ? 1 : 0,
                transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${500 + i * 100}ms, opacity 0.7s ease ${500 + i * 100}ms`,
              }}
            >
              {badge.icon}
              <span className="text-xs tracking-wide font-medium">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
