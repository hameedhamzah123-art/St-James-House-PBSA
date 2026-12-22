'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, ArrowRight } from 'lucide-react';

const milestones = [
  {
    phase: '01',
    title: 'Site Acquisition',
    description: 'Brownfield site secured on Vauxhall Road, Nechells, Birmingham. Two-storey commercial building with associated hardstanding and parking.',
    status: 'complete',
    tag: 'Completed',
  },
  {
    phase: '02',
    title: 'Design & Consultancy',
    description: 'Comprehensive professional team assembled including Corstorphine+Wright Architects, Pell Frischmann engineers, Holland Lloyd planning, and Cushman & Wakefield market analysis.',
    status: 'complete',
    tag: 'Completed',
  },
  {
    phase: '03',
    title: 'Planning Application',
    description: 'Full planning application submitted to Birmingham City Council for demolition of existing building and erection of a 10-storey PBSA development.',
    status: 'complete',
    tag: 'Completed',
  },
  {
    phase: '04',
    title: 'Planning Consent Secured',
    description: 'Birmingham City Council granted planning permission (Application 2025/06137/PA) for 132-bed PBSA. Consent significantly de-risks the opportunity.',
    status: 'complete',
    tag: 'Consent Secured',
    highlight: true,
  },
  {
    phase: '05',
    title: 'Construction',
    description: 'Demolition of existing building and construction of the 10-storey PBSA development with 132 student beds, amenity space, and sustainable infrastructure.',
    status: 'upcoming',
    tag: 'Forthcoming',
  },
  {
    phase: '06',
    title: 'Completion & Operation',
    description: 'Delivery of high-quality, institutionally aligned PBSA ready for student occupation. Long-term operational asset within Birmingham\'s established student market.',
    status: 'upcoming',
    tag: 'Forthcoming',
  },
];

export default function PlanningTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activePhase, setActivePhase] = useState(3);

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
      id="planning"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative py-32 overflow-hidden"
      style={{ background: '#111111' }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 100% 60% at 50% 0%, rgba(199,167,108,0.04) 0%, transparent 60%)',
        }}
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
              Development Pathway
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Planning Consent Secured
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            Full planning consent granted by Birmingham City Council significantly de-risks
            the development opportunity and supports institutional investment.
          </p>
        </div>

        {/* Planning consent highlight */}
        <div
          className="mb-12 p-8 grid sm:grid-cols-2 gap-8 items-center transition-all duration-1000"
          style={{
            background: 'rgba(199,167,108,0.05)',
            border: '1px solid rgba(199,167,108,0.2)',
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            opacity: visible ? 1 : 0,
            transitionDelay: '200ms',
          }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle size={20} style={{ color: '#4CAF50' }} />
              <span className="text-sm font-semibold tracking-wide" style={{ color: '#4CAF50' }}>
                Consent Granted
              </span>
            </div>
            <h3 className="font-serif text-2xl mb-2" style={{ color: '#FFFFFF' }}>
              A Fully Consented PBSA Development Opportunity
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
              Application No. 2025/06137/PA — Birmingham City Council
            </p>
          </div>
          <div className="space-y-3">
            {[
              'Brownfield regeneration opportunity',
              'Prime university corridor location',
              'ESG-led design approach',
              'Targeting BREEAM Excellent',
              'Enhanced streetscape and townscape quality',
              'Alignment with local and national planning policy',
            ].map((point) => (
              <div key={point} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#C7A76C' }} />
                <span className="text-xs" style={{ color: '#B8B8B8' }}>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block overflow-x-auto pb-4" ref={scrollRef}>
            <div className="flex gap-0 min-w-max">
              {milestones.map((m, i) => (
                <div
                  key={m.phase}
                  className="relative flex flex-col"
                  style={{ width: '220px' }}
                >
                  {/* Connector line */}
                  {i < milestones.length - 1 && (
                    <div
                      className="absolute top-5 left-1/2 right-0 h-px z-0"
                      style={{
                        background:
                          m.status === 'complete'
                            ? '#C7A76C'
                            : 'rgba(255,255,255,0.1)',
                      }}
                    />
                  )}

                  {/* Phase indicator */}
                  <div className="flex justify-center mb-4 relative z-10">
                    <button
                      onClick={() => setActivePhase(i)}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background:
                          m.highlight
                            ? '#C7A76C'
                            : activePhase === i
                            ? 'rgba(199,167,108,0.3)'
                            : m.status === 'complete'
                            ? 'rgba(199,167,108,0.15)'
                            : 'rgba(255,255,255,0.06)',
                        border: `2px solid ${m.highlight ? '#C7A76C' : m.status === 'complete' ? 'rgba(199,167,108,0.5)' : 'rgba(255,255,255,0.1)'}`,
                        color: m.highlight ? '#0B0B0B' : m.status === 'complete' ? '#C7A76C' : '#666',
                        boxShadow: m.highlight ? '0 0 20px rgba(199,167,108,0.3)' : 'none',
                        transform: visible ? 'scale(1)' : 'scale(0)',
                        transition: `transform 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 100 + 300}ms, background 0.3s ease`,
                      }}
                    >
                      {m.status === 'complete' ? (
                        <CheckCircle size={14} />
                      ) : (
                        <Clock size={14} />
                      )}
                    </button>
                  </div>

                  {/* Content */}
                  <div
                    className="px-3 flex-1 cursor-pointer transition-all duration-300"
                    onClick={() => setActivePhase(i)}
                    style={{ opacity: activePhase === i ? 1 : 0.6 }}
                  >
                    <div
                      className="text-2xs tracking-widest uppercase mb-1 font-medium"
                      style={{ color: m.highlight ? '#C7A76C' : '#6B6B6B' }}
                    >
                      Phase {m.phase} &middot; {m.tag}
                    </div>
                    <h4 className="text-sm font-semibold mb-2" style={{ color: '#FFFFFF' }}>
                      {m.title}
                    </h4>
                    {activePhase === i && (
                      <p className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                        {m.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile stacked timeline */}
          <div className="lg:hidden space-y-0">
            {milestones.map((m, i) => (
              <div key={m.phase} className="flex gap-4">
                {/* Vertical line */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                    style={{
                      background: m.highlight ? '#C7A76C' : m.status === 'complete' ? 'rgba(199,167,108,0.15)' : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${m.highlight ? '#C7A76C' : m.status === 'complete' ? 'rgba(199,167,108,0.4)' : 'rgba(255,255,255,0.1)'}`,
                      color: m.highlight ? '#0B0B0B' : m.status === 'complete' ? '#C7A76C' : '#666',
                    }}
                  >
                    {m.status === 'complete' ? <CheckCircle size={12} /> : <Clock size={12} />}
                  </div>
                  {i < milestones.length - 1 && (
                    <div
                      className="w-px flex-1 my-2"
                      style={{
                        background: m.status === 'complete' ? 'rgba(199,167,108,0.4)' : 'rgba(255,255,255,0.08)',
                        minHeight: '40px',
                      }}
                    />
                  )}
                </div>

                <div className="pb-8 flex-1">
                  <div
                    className="text-2xs tracking-widest uppercase mb-1"
                    style={{ color: m.highlight ? '#C7A76C' : '#6B6B6B' }}
                  >
                    Phase {m.phase} &middot; {m.tag}
                  </div>
                  <h4 className="text-sm font-semibold mb-1.5" style={{ color: '#FFFFFF' }}>
                    {m.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#B8B8B8' }}>
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
