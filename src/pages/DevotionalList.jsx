import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { devotionalDays } from '../data/devotionalDays';
import { devotionalDaysEs } from '../data/devotionalDays_es';
import { CheckCircle2, Circle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const esMap = Object.fromEntries(devotionalDaysEs.map(d => [d.day, d]));

export default function DevotionalList() {
  const [completedDays] = useLocalStorage('app_completed_days', []);
  const { t, lang } = useLanguage();

  const progressPercent = Math.round((completedDays.length / 365) * 100);

  const getDay = (dayObj) => (lang === 'es' && esMap[dayObj.day]) ? esMap[dayObj.day] : dayObj;

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{t('devotionalList.title')}</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>{t('devotionalList.subtitle')}</p>

      <div className="card" style={{ marginBottom: '2rem', padding: '1.25rem' }}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">{t('devotionalList.totalProgress')}</span>
          <span className="text-sm font-bold text-blue">{progressPercent}%</span>
        </div>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {devotionalDays.map((dayObj) => {
          const isCompleted = completedDays.includes(dayObj.day);
          const content = getDay(dayObj);
          return (
            <Link key={dayObj.day} to={`/devocional/${dayObj.day}`}>
              <div className="card" style={{
                padding: '1rem',
                marginBottom: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                borderLeft: isCompleted ? '4px solid var(--success-green)' : '4px solid transparent'
              }}>
                <div>
                  {isCompleted ? (
                    <CheckCircle2 size={24} className="text-green" />
                  ) : (
                    <Circle size={24} color="#CBD5E1" />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span className="text-xs font-medium" style={{ color: isCompleted ? 'var(--success-green)' : 'var(--primary-blue)' }}>
                      {t('devotionalList.day')} {dayObj.day}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1rem', color: 'var(--text-dark)' }}>{content.title}</h3>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
