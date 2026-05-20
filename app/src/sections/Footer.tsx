import { footerConfig } from '../config';

export default function Footer() {
  if (!footerConfig.heading && footerConfig.columns.length === 0) {
    return null;
  }

  return (
    <footer
      id="footer"
      style={{
        padding: '150px 5vw 60px',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {footerConfig.heading && (
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(36px, 4.5vw, 72px)',
              lineHeight: 1.1,
              letterSpacing: '-1.5px',
              color: '#ffffff',
              marginBottom: 24,
              textWrap: 'balance',
            }}
          >
            {footerConfig.heading}
          </h2>
        )}

        {/* CTA row */}
        <div className="flex flex-col md:flex-row md:items-center" style={{ gap: 24, marginBottom: 100 }}>
          <a
            href={footerConfig.telegramLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center"
            style={{
              padding: '16px 40px',
              borderRadius: 2,
              border: '1px solid #ccff00',
              background: '#ccff00',
              color: '#000000',
              fontFamily: "'GeistMono', monospace",
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: '0.5px',
              textDecoration: 'none',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#ccff00';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ccff00';
              e.currentTarget.style.color = '#000000';
            }}
          >
            Написать в Telegram
          </a>
          <a
            href={footerConfig.githubLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center"
            style={{
              gap: 8,
              color: '#999999',
              fontFamily: "'GeistMono', monospace",
              fontSize: 14,
              fontWeight: 300,
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#ccff00';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#999999';
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            github.com/galikovvv1-boop
          </a>
        </div>

        {/* Columns */}
        {footerConfig.columns.length > 0 && (
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ gap: 60, marginBottom: 100 }}
          >
            {footerConfig.columns.map((column, colIndex) => (
              <div key={colIndex} className="flex flex-col" style={{ gap: 16 }}>
                {column.title && (
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 300,
                      letterSpacing: '3px',
                      textTransform: 'uppercase',
                      color: '#dadada',
                      opacity: 0.4,
                      marginBottom: 8,
                    }}
                  >
                    {column.title}
                  </span>
                )}
                {column.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="nav-link"
                    style={{ width: 'fit-content' }}
                    onClick={(e) => {
                      e.preventDefault();
                      const sectionMap: Record<string, string> = {
                        'Работы': '#portfolio',
                        'Услуги': '#services',
                        'Процесс': '#process',
                      };
                      const target = sectionMap[link];
                      if (target) {
                        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between"
          style={{
            paddingTop: 24,
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            gap: 16,
          }}
        >
          {footerConfig.copyright && (
            <span
              style={{
                fontFamily: "'GeistMono', monospace",
                fontWeight: 300,
                fontSize: 12,
                color: '#dadada',
                opacity: 0.4,
              }}
            >
              {footerConfig.copyright}
            </span>
          )}
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 200,
              fontSize: 12,
              color: '#dadada',
              opacity: 0.3,
            }}
          >
            Дизайн, который говорит сам за себя
          </span>
        </div>
      </div>
    </footer>
  );
}
