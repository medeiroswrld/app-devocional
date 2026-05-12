import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { devotionalDays } from '../data/devotionalDays';
import { devotionalDaysEs } from '../data/devotionalDays_es';
import { ChevronLeft, CheckCircle2, Circle, Edit3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const esMap = Object.fromEntries(devotionalDaysEs.map(d => [d.day, d]));

export default function DevotionalDetail() {
  const { day } = useParams();
  const navigate = useNavigate();
  const [completedDays, setCompletedDays] = useLocalStorage('app_completed_days', []);
  const { t, lang } = useLanguage();

  const dayNum = parseInt(day, 10);
  const devotionalPt = devotionalDays.find(d => d.day === dayNum);
  const devotional = (lang === 'es' && esMap[dayNum]) ? esMap[dayNum] : devotionalPt;

  if (!devotional) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
        <h2>{t('devotionalDetail.notFound')}</h2>
        <Link to="/devocional" className="btn btn-primary mt-4">{t('devotionalDetail.goBack')}</Link>
      </div>
    );
  }

  const isCompleted = completedDays.includes(dayNum);

  const toggleComplete = () => {
    if (isCompleted) {
      setCompletedDays(completedDays.filter(d => d !== dayNum));
    } else {
      setCompletedDays([...completedDays, dayNum]);
    }
  };

  const paragraphs = devotional.reflection.split('\n\n');

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
        <button onClick={() => navigate('/devocional')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748B' }}>
          <ChevronLeft size={24} /> {t('devotionalDetail.back')}
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <span style={{
          display: 'inline-block',
          backgroundColor: 'rgba(201, 164, 76, 0.15)',
          color: 'var(--accent-gold)',
          padding: '0.25rem 1rem',
          borderRadius: '99px',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '1rem'
        }}>
          {t('devotionalDetail.day')} {devotional.day}
        </span>
        <h1 style={{ fontSize: '1.75rem', color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>
          {devotional.title}
        </h1>
        <p style={{ fontStyle: 'italic', color: '#475569', fontSize: '1.05rem', lineHeight: 1.6, padding: '0 1rem', borderLeft: '3px solid var(--accent-gold)' }}>
          "{devotional.verse}"
        </p>
      </div>

      <div className="card" style={{ marginBottom: '2rem', padding: '2rem 1.5rem' }}>
        {paragraphs.map((p, i) => (
          <p key={i} style={{ color: 'var(--text-dark)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: i === paragraphs.length - 1 ? 0 : '1.25rem' }}>
            {p}
          </p>
        ))}
      </div>

      <h3 className="mb-4" style={{ color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <HeartIcon /> {t('devotionalDetail.prayerOfDay')}
      </h3>
      <div className="card" style={{ backgroundColor: '#f0f7ff', border: 'none', marginBottom: '2rem' }}>
        <p style={{ fontStyle: 'italic', color: '#1e40af', margin: 0 }}>
          "{devotional.prayer}"
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--accent-gold)', marginBottom: 0 }}>
          <h4 className="text-sm font-bold text-gold mb-2">{t('devotionalDetail.practicalChallenge')}</h4>
          <p className="text-sm" style={{ margin: 0 }}>{devotional.challenge}</p>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--primary-blue)', marginBottom: 0 }}>
          <h4 className="text-sm font-bold text-blue mb-2">{t('devotionalDetail.toReflect')}</h4>
          <p className="text-sm mb-4">{devotional.question}</p>
          <Link to="/diario" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', width: '100%' }}>
            <Edit3 size={16} /> {t('devotionalDetail.answerInJournal')}
          </Link>
        </div>
      </div>

      <button
        onClick={toggleComplete}
        className={`btn w-full ${isCompleted ? 'btn-outline' : 'btn-primary'}`}
        style={{
          padding: '1rem',
          borderColor: isCompleted ? 'var(--success-green)' : '',
          color: isCompleted ? 'var(--success-green)' : ''
        }}
      >
        {isCompleted ? (
          <><CheckCircle2 size={20} /> {t('devotionalDetail.completed')}</>
        ) : (
          <><Circle size={20} /> {t('devotionalDetail.markCompleted')}</>
        )}
      </button>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  );
}
