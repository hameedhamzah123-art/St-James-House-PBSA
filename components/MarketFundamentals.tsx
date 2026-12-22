'use client';

import { useEffect, useRef, useState } from 'react';
import { TrendingUp, AlertTriangle, Award, Building } from 'lucide-react';

const drivers = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Deep & Growing Student Population',
    text: 'Strong international and postgraduate growth driving long-term demand across all accommodation types.',
  },
  {
    icon: <AlertTriangle size={20} />,
    title: 'Structural Undersupply',
    text: 'An estimated shortfall of 29,400 beds, forecast to remain through 2030 despite continued development activity.',
  },
  {
    icon: <Award size={20} />,
    title: 'Institutionally Established Market',
    text: 'Scale, operational maturity, and institutional depth underpin resilient long-term performance.',
  },
  {
    icon: <Building size={20} />,
    title: 'Transformation & Regeneration',
    text: 'HS2, Curzon Street regeneration, and sustained inward investment continue to enhance Birmingham\'s long-term appeal.',
  },
];

const supplyDemandData = [
  { year: '2025', demand: 82, supply: 52 },
  { year: '2030', demand: 100, supply: 63 },
];

function AnimatedBar({
  height,
  color,
  active,
  delay,
  label,
}: {
  height: number;
  color: string;
  active: boolean;
  delay: number;
  label: string;
}) {
  const [currentHeight, setCurrentHeight] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      const start = performance.now();
      const duration = 1400;
      const update = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setCurrentHeight(Math.round(height * eased));
        if (t < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }, delay);
    return () => clearTimeout(timer);
  }, [active, height, delay]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="text-xs font-semibold transition-all duration-300"
        style={{ color }}
      >
        {active ? `${currentHeight}%` : '0%'}
      </div>
      <div
        className="relative w-12 flex items-end"
        style={{ height: '140px', background: 'rgba(255,255,255,0.04)' }}
      >
        <div
          className="w-full transition-none"
          style={{
            height: `${currentHeight}%`,
            background: color,
            opacity: 0.85,
          }}
        />
      </div>
      <div className="text-xs text-center" style={{ color: '#6B6B6B', maxWidth: '64px' }}>
        {label}
      </div>
    </div>
  );
}

export default function MarketFundamentals() {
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
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="market"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#111111' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(199,167,108,0.04) 0%, transparent 70%)',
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
              Market Fundamentals
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Birmingham&apos;s PBSA Market
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            The UK&apos;s second-largest student market with structural undersupply driving
            sustained rental growth and institutional investment interest.
          </p>
        </div>

        {/* Market overview row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              label: 'Strong University Growth',
              sublabel: 'Aston University and Birmingham City University continue to grow, alongside the wider University of Birmingham market.',
            },
            {
              label: 'Structural Undersupply',
              sublabel: 'Estimated shortfall of 29,400 beds forecast to remain through 2030 despite continued development activity.',
            },
            {
              label: 'Sustained Rental Growth',
              sublabel: 'PBSA rents increased by 11.2% between 2023/24 and 2024/25, outpacing inflation and income growth.',
            },
          ].map((item, i) => (
            <div
              key={item.label}
              className="p-8 transition-all duration-700 border"
              style={{
                background: 'rgba(22,22,22,0.8)',
                borderColor: 'rgba(255,255,255,0.06)',
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 130}ms`,
              }}
            >
              <div
                className="w-1 h-8 mb-5"
                style={{ background: '#C7A76C' }}
              />
              <h3 className="text-base font-semibold mb-3" style={{ color: '#FFFFFF' }}>
                {item.label}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
                {item.sublabel}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Supply & demand chart */}
          <div
            className="transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(-30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '300ms',
            }}
          >
            <div
              className="p-8"
              style={{
                background: 'rgba(14,14,14,0.95)',
                border: '1px solid rgba(199,167,108,0.1)',
              }}
            >
              <h3 className="text-sm font-semibold mb-2" style={{ color: '#FFFFFF' }}>
                Supply &amp; Demand Dynamics
              </h3>
              <p className="text-xs mb-8" style={{ color: '#6B6B6B' }}>
                Forecast demand vs. forecast supply — structural undersupply persists through 2030
              </p>

              <div className="flex items-end justify-center gap-12">
                {supplyDemandData.map((d, yi) => (
                  <div key={d.year} className="flex flex-col items-center">
                    <div className="flex items-end gap-3 mb-4">
                      <AnimatedBar
                        height={d.demand}
                        color="#C7A76C"
                        active={visible}
                        delay={300 + yi * 200}
                        label="Demand"
                      />
                      <AnimatedBar
                        height={d.supply}
                        color="#4A6CF7"
                        active={visible}
                        delay={400 + yi * 200}
                        label="Supply"
                      />
                    </div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: '#C7A76C' }}
                    >
                      {d.year}
                    </div>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {[
                  { color: '#C7A76C', label: 'Forecast Demand' },
                  { color: '#4A6CF7', label: 'Forecast Supply' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-3 h-3" style={{ background: item.color }} />
                    <span className="text-xs" style={{ color: '#B8B8B8' }}>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Annotation */}
              <div
                className="mt-6 p-4 text-center"
                style={{
                  background: 'rgba(199,167,108,0.06)',
                  border: '1px solid rgba(199,167,108,0.15)',
                }}
              >
                <p className="text-xs font-medium" style={{ color: '#C7A76C' }}>
                  Structural undersupply remains through 2030
                </p>
              </div>
            </div>

            {/* Pipeline data */}
            <div
              className="mt-4 p-6 flex items-center gap-6"
              style={{
                background: 'rgba(22,22,22,0.8)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div>
                <div className="font-serif text-4xl mb-1" style={{ color: '#C7A76C' }}>14,893</div>
                <div className="text-xs" style={{ color: '#B8B8B8' }}>beds in the pipeline</div>
                <div className="text-xs mt-1" style={{ color: '#6B6B6B' }}>
                  Many schemes pre-planning, uncertain or involve redevelopment of existing stock
                </div>
              </div>
            </div>
          </div>

          {/* Investment drivers */}
          <div
            className="space-y-4 transition-all duration-1000"
            style={{
              transform: visible ? 'translateX(0)' : 'translateX(30px)',
              opacity: visible ? 1 : 0,
              transitionDelay: '450ms',
            }}
          >
            <h3
              className="text-sm font-semibold mb-6 tracking-widest uppercase"
              style={{ color: '#6B6B6B' }}
            >
              Key Investment Drivers
            </h3>
            {drivers.map((driver, i) => (
              <div
                key={driver.title}
                className="p-6 border transition-all duration-300 group"
                style={{
                  background: 'rgba(22,22,22,0.7)',
                  borderColor: 'rgba(255,255,255,0.06)',
                  transitionDelay: `${i * 80}ms`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(199,167,108,0.25)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(199,167,108,0.08)',
                      border: '1px solid rgba(199,167,108,0.2)',
                      color: '#C7A76C',
                    }}
                  >
                    {driver.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-1.5" style={{ color: '#FFFFFF' }}>
                      {driver.title}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                      {driver.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Rental growth highlight */}
            <div
              className="p-6"
              style={{
                background: 'rgba(199,167,108,0.06)',
                border: '1px solid rgba(199,167,108,0.15)',
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs tracking-wide uppercase" style={{ color: '#6B6B6B' }}>
                  Rental Growth 2023/24 – 2024/25
                </span>
                <span className="font-serif text-2xl" style={{ color: '#C7A76C' }}>11.2%</span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                <div
                  className="h-full rounded-full progress-bar"
                  style={{
                    background: 'linear-gradient(90deg, #C7A76C, #D4BC8A)',
                    width: visible ? '11.2%' : '0%',
                    transition: 'width 1.5s cubic-bezier(0.16,1,0.3,1) 800ms',
                  }}
                />
              </div>
              <p className="text-xs mt-2" style={{ color: '#6B6B6B' }}>
                Outpacing inflation and income growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
