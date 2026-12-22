'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText, Map, LayoutGrid, Database, Download, ArrowRight } from 'lucide-react';

const documents = [
  {
    icon: <FileText size={24} />,
    title: 'Investment Brochure',
    description: 'Comprehensive overview of the St James House PBSA investment opportunity, market analysis, and development details.',
    tag: 'PDF Document',
  },
  {
    icon: <Map size={24} />,
    title: 'Planning Documents',
    description: 'Full planning consent documentation including Birmingham City Council decision notice (Application 2025/06137/PA).',
    tag: 'Planning Pack',
  },
  {
    icon: <LayoutGrid size={24} />,
    title: 'Architectural Drawings',
    description: 'Detailed architectural drawings, floor plans, elevations and sections prepared by Corstorphine+Wright Architects.',
    tag: 'Drawing Set',
  },
  {
    icon: <Database size={24} />,
    title: 'Data Room Access',
    description: 'Request access to the secure data room containing full due diligence materials and market research reports.',
    tag: 'Request Access',
    isRequest: true,
  },
];

export default function Downloads() {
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
      id="downloads"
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
          className="text-center mb-16 transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            opacity: visible ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
            <span className="text-xs tracking-[0.25em] uppercase" style={{ color: '#C7A76C' }}>
              Documentation
            </span>
            <div className="h-px w-8" style={{ background: '#C7A76C' }} />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: '#FFFFFF' }}>
            Downloads
          </h2>
          <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#B8B8B8' }}>
            Access comprehensive documentation to support your due diligence
            on the St James House PBSA investment opportunity.
          </p>
        </div>

        {/* Documents grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {documents.map((doc, i) => (
            <div
              key={doc.title}
              className="group relative p-8 border flex flex-col transition-all duration-500 cursor-pointer"
              style={{
                background: 'rgba(18,18,18,0.9)',
                borderColor: 'rgba(255,255,255,0.06)',
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                opacity: visible ? 1 : 0,
                transitionDelay: `${i * 100}ms`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(199,167,108,0.3)';
                el.style.background = 'rgba(25,25,25,0.95)';
                el.style.transform = 'translateY(-4px)';
                el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = 'rgba(255,255,255,0.06)';
                el.style.background = 'rgba(18,18,18,0.9)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {/* Top line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-all duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #C7A76C, transparent)' }}
              />

              {/* Tag */}
              <div
                className="inline-flex self-start px-2.5 py-1 text-2xs tracking-wide uppercase mb-6"
                style={{
                  background: 'rgba(199,167,108,0.08)',
                  border: '1px solid rgba(199,167,108,0.15)',
                  color: '#C7A76C',
                }}
              >
                {doc.tag}
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center mb-6"
                style={{
                  background: 'rgba(199,167,108,0.08)',
                  border: '1px solid rgba(199,167,108,0.15)',
                  color: '#C7A76C',
                }}
              >
                {doc.icon}
              </div>

              <h3 className="text-base font-semibold mb-3" style={{ color: '#FFFFFF' }}>
                {doc.title}
              </h3>
              <p className="text-xs leading-relaxed flex-1" style={{ color: '#B8B8B8' }}>
                {doc.description}
              </p>

              {/* CTA */}
              <div
                className="flex items-center gap-2 mt-6 pt-6 text-xs font-medium tracking-wide transition-colors duration-300 group-hover:gap-3"
                style={{
                  color: '#C7A76C',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {doc.isRequest ? (
                  <>
                    <ArrowRight size={14} />
                    Request Access
                  </>
                ) : (
                  <>
                    <Download size={14} />
                    Enquire to Download
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          className="mt-8 text-center transition-all duration-1000"
          style={{
            transform: visible ? 'translateY(0)' : 'translateY(10px)',
            opacity: visible ? 1 : 0,
            transitionDelay: '500ms',
          }}
        >
          <p className="text-xs" style={{ color: '#6B6B6B' }}>
            All documents available upon request to qualified investors and professional advisors.
            Please use the contact form below to register your interest.
          </p>
        </div>
      </div>
    </section>
  );
}
