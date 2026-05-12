import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

const LANGUAGES = [
  { code: 'pt', label: 'Português', flag: '🇧🇷', region: 'Brasil' },
  { code: 'es', label: 'Español', flag: '🌎', region: 'LATAM' },
];

export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((o) => !o)}
        title={t('language.label')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(47,111,163,0.1)',
          border: '1px solid rgba(47,111,163,0.2)',
          borderRadius: '99px',
          padding: '0.35rem 0.75rem',
          cursor: 'pointer',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--primary-blue)',
          transition: 'background 0.2s',
        }}
      >
        <Globe size={14} />
        <span>{current.flag}</span>
        <span>{current.code.toUpperCase()}</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            background: 'white',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            overflow: 'hidden',
            minWidth: '180px',
            zIndex: 9999,
          }}
        >
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: '#94A3B8',
              padding: '0.75rem 1rem 0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              margin: 0,
            }}
          >
            {t('language.selectTitle')}
          </p>

          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                background: lang === l.code ? 'rgba(47,111,163,0.07)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.15s',
              }}
            >
              <span style={{ fontSize: '1.4rem' }}>{l.flag}</span>
              <div style={{ textAlign: 'left' }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    fontWeight: lang === l.code ? 700 : 500,
                    color: lang === l.code ? 'var(--primary-blue)' : 'var(--text-dark)',
                  }}
                >
                  {l.label}
                </p>
                <p style={{ margin: 0, fontSize: '0.72rem', color: '#94A3B8' }}>{l.region}</p>
              </div>
              {lang === l.code && (
                <span
                  style={{
                    marginLeft: 'auto',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--primary-blue)',
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
