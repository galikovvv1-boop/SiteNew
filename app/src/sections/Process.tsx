import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { processConfig } from '../config';

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    const observers: IntersectionObserver[] = [];

    // Entrance animation for each step
    steps.forEach((step, index) => {
      gsap.set(step, { opacity: 0, y: 40 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(step, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.15,
                ease: 'power3.out',
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );

      observer.observe(step);
      observers.push(observer);
    });

    // Progress line animation
    if (lineRef.current) {
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left center' });

      const lineObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(lineRef.current, {
                scaleX: 1,
                duration: 2.5,
                ease: 'power2.inOut',
              });
              lineObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      lineObserver.observe(lineRef.current);
      observers.push(lineObserver);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  if (!processConfig.sectionLabel && processConfig.steps.length === 0) {
    return null;
  }

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{
        padding: '150px 5vw',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {processConfig.sectionLabel && (
          <div
            className="mb-6"
            style={{
              fontFamily: "'GeistMono', monospace",
              fontSize: 12,
              fontWeight: 300,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#ccff00',
              opacity: 0.7,
            }}
          >
            {processConfig.sectionLabel}
          </div>
        )}
        <div
          className="mb-16"
          style={{
            width: '100%',
            height: 1,
            background: 'rgba(255, 255, 255, 0.1)',
          }}
        />

        {processConfig.title && (
          <h2
            className="mb-20"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(32px, 4vw, 56px)',
              lineHeight: 1.15,
              letterSpacing: '-1px',
              color: '#ffffff',
              margin: '0 0 80px 0',
              textWrap: 'balance',
            }}
          >
            {processConfig.title}
          </h2>
        )}

        {/* Horizontal progress line (desktop) */}
        <div className="hidden md:block relative mb-16" style={{ height: 2 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(255, 255, 255, 0.06)',
            }}
          />
          <div
            ref={lineRef}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, #ccff00, rgba(204, 255, 0, 0.3))',
            }}
          />
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-5" style={{ gap: 32 }}>
          {processConfig.steps.map((step, i) => (
            <div
              key={step.title}
              ref={(el) => { stepRefs.current[i] = el; }}
              className="relative flex flex-col"
              style={{ gap: 16 }}
            >
              {/* Step number */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  border: '1px solid rgba(204, 255, 0, 0.4)',
                  background: 'rgba(204, 255, 0, 0.05)',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontSize: 18,
                    fontWeight: 400,
                    color: '#ccff00',
                  }}
                >
                  {i + 1}
                </span>
              </div>

              {/* Step title */}
              <h4
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: 20,
                  lineHeight: 1.3,
                  color: '#ffffff',
                  margin: 0,
                  letterSpacing: '-0.3px',
                }}
              >
                {step.title}
              </h4>

              {/* Step description */}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 200,
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: '#999999',
                  margin: 0,
                  textWrap: 'pretty',
                }}
              >
                {step.description}
              </p>

              {/* Arrow connector (except last) */}
              {i < processConfig.steps.length - 1 && (
                <div
                  className="hidden md:flex items-center justify-center absolute"
                  style={{
                    right: -20,
                    top: 20,
                    color: 'rgba(204, 255, 0, 0.3)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4L12 8L4 12" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
