import { useState } from 'react';
import { Flower2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      onLogin(email);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      backgroundColor: 'var(--bg-color)',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 9000 }}>
        <LanguageSelector />
      </div>

      <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center', padding: '3rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            backgroundColor: 'rgba(47, 111, 163, 0.1)',
            padding: '1rem',
            borderRadius: '50%',
            color: 'var(--primary-blue)'
          }}>
            <Flower2 size={48} strokeWidth={1.5} />
          </div>
        </div>

        <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>{t('login.title')}</h1>
        <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.95rem' }}>
          {t('login.subtitle')}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="email"
            placeholder={t('login.placeholder')}
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            {t('login.button')}
          </button>
        </form>

        <p style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '2rem' }}>
          {t('login.footer')}
        </p>
      </div>
    </div>
  );
}
