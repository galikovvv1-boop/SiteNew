import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { servicesConfig } from '../config';

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const observers: IntersectionObserver[] = [];

    cards.forEach((card, index) => {
      gsap.set(card, { opacity: 0, y: 50 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(card, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                delay: index * 0.2,
                ease: 'power3.out',
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(card);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  if (!servicesConfig.sectionLabel && servicesConfig.items.length === 0) {
    return null;
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        padding: '150px 5vw',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {servicesConfig.sectionLabel && (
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
            {servicesConfig.sectionLabel}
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

        {/* Title and subtitle */}
        <div className="flex flex-col md:flex-row md:items-start" style={{ gap: 60, marginBottom: 80 }}>
          {servicesConfig.title && (
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 'clamp(32px, 4vw, 64px)',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                color: '#ffffff',
                margin: 0,
                flex: '0 0 50%',
                textWrap: 'balance',
              }}
            >
              {servicesConfig.title}
            </h2>
          )}
          {servicesConfig.subtitle && (
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 200,
                fontSize: 17,
                lineHeight: 1.85,
                color: '#dadada',
                margin: 0,
                flex: '1 1 50%',
                textWrap: 'pretty',
              }}
            >
              {servicesConfig.subtitle}
            </p>
          )}
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 32 }}>
          {servicesConfig.items.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="relative flex flex-col"
              style={{
                padding: '48px 40px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 2,
                background: 'rgba(255, 255, 255, 0.02)',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(204, 255, 0, 0.4)';
                e.currentTarget.style.boxShadow = '0 0 40px rgba(204, 255, 0, 0.06)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Service title */}
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: 28,
                  lineHeight: 1.2,
                  color: '#ffffff',
                  margin: '0 0 8px 0',
                  letterSpacing: '-0.5px',
                }}
              >
                {service.title}
              </h3>

              {/* Price */}
              <div
                style={{
                  fontFamily: "'GeistMono', monospace",
                  fontSize: 'clamp(36px, 4vw, 56px)',
                  fontWeight: 400,
                  color: '#ccff00',
                  margin: '16px 0 32px 0',
                  lineHeight: 1,
                  letterSpacing: '-2px',
                }}
              >
                {service.price}
              </div>

              {/* Divider */}
              <div
                style={{
                  width: '100%',
                  height: 1,
                  background: 'rgba(255, 255, 255, 0.08)',
                  marginBottom: 32,
                }}
              />

              {/* Features list */}
              <ul className="flex flex-col flex-1" style={{ gap: 14, margin: 0, padding: 0, listStyle: 'none' }}>
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start"
                    style={{ gap: 12 }}
                  >
                    <span
                      style={{
                        color: '#ccff00',
                        fontSize: 16,
                        lineHeight: 1.6,
                        flexShrink: 0,
                      }}
                    >
                      +
                    </span>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 200,
                        fontSize: 15,
                        lineHeight: 1.6,
                        color: '#dadada',
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Timeline badge */}
              <div
                className="flex items-center"
                style={{
                  marginTop: 40,
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontSize: 11,
                    fontWeight: 300,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: '#999999',
                  }}
                >
                  Срок:
                </span>
                <span
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontSize: 13,
                    fontWeight: 400,
                    color: '#ffffff',
                    padding: '6px 14px',
                    border: '1px solid rgba(204, 255, 0, 0.3)',
                    borderRadius: 2,
                  }}
                >
                  {service.timeline}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
