import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { devotionalDays } from '../data/devotionalDays';
import { devotionalDaysEs } from '../data/devotionalDays_es';
import { Flower2, ChevronRight, BookOpen, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const esMap = Object.fromEntries(devotionalDaysEs.map(d => [d.day, d]));

export default function Dashboard({ userEmail }) {
  const [completedDays] = useLocalStorage('app_completed_days', []);
  const [journalNotes] = useLocalStorage('app_journal_notes', []);
  const { t, lang } = useLanguage();

  const userName = userEmail ? userEmail.split('@')[0] : 'Filha de Maria';

  const currentDayNum = Math.min(completedDays.length + 1, 365);
  const todayDevotionalPt = devotionalDays.find(d => d.day === currentDayNum) || devotionalDays[0];
  const todayDevotional = (lang === 'es' && esMap[currentDayNum]) ? esMap[currentDayNum] : todayDevotionalPt;

  const lastNote = journalNotes.length > 0 ? journalNotes[journalNotes.length - 1] : null;

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', paddingTop: '3rem' }}>
        <div>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{t('dashboard.greeting')}</p>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{userName}</h1>
        </div>
        <div style={{
          backgroundColor: 'var(--primary-blue)',
          color: 'white',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Flower2 size={20} />
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1.25rem', marginBottom: 0, borderTop: '4px solid var(--accent-gold)' }}>
          <p className="text-sm font-medium text-gold mb-1">{t('dashboard.progress')}</p>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{t('dashboard.day')} {currentDayNum}</h2>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('dashboard.ofDays')}</p>
        </div>

        <div className="card" style={{ padding: '1.25rem', marginBottom: 0, borderTop: '4px solid var(--primary-blue)' }}>
          <p className="text-sm font-medium text-blue mb-1">{t('dashboard.streak')}</p>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{completedDays.length}</h2>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('dashboard.daysWithGod')}</p>
        </div>
      </div>

      <h3 className="mb-2" style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{t('dashboard.todayDevotional')}</h3>
      <Link to={`/devocional/${currentDayNum}`} style={{ display: 'block' }}>
        <div className="card" style={{
          background: 'linear-gradient(135deg, var(--primary-blue), #1e527d)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Flower2 size={120} color="rgba(255,255,255,0.05)" style={{ position: 'absolute', right: '-20px', top: '-20px' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <span style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255,255,255,0.2)',
              padding: '0.25rem 0.75rem',
              borderRadius: '99px',
              fontSize: '0.75rem',
              marginBottom: '1rem'
            }}>
              {t('dashboard.day')} {todayDevotional.day}
            </span>
            <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '0.5rem' }}>{todayDevotional.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {todayDevotional.verse}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--accent-gold)', fontSize: '0.9rem', fontWeight: 500 }}>
              {t('dashboard.readDevotional')} <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </Link>

      <h3 className="mt-6 mb-2" style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{t('dashboard.myJourney')}</h3>

      {lastNote ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="text-xs font-bold text-blue">{lastNote.category}</span>
            <span className="text-xs" style={{ color: '#94A3B8' }}>{lastNote.date}</span>
          </div>
          <h4 style={{ fontSize: '1rem', color: 'var(--text-dark)' }}>{lastNote.title}</h4>
          <p className="text-sm" style={{ color: '#64748B', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {lastNote.text}
          </p>
          <Link to="/diario" className="text-sm font-medium text-blue mt-1" style={{ display: 'flex', alignItems: 'center' }}>
            {t('dashboard.seeFullJournal')} <ChevronRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="card text-center" style={{ padding: '2rem 1.5rem' }}>
          <BookOpen size={32} color="#CBD5E1" style={{ margin: '0 auto 1rem auto' }} />
          <p className="text-sm" style={{ color: '#64748B', marginBottom: '1rem' }}>{t('dashboard.noNotesYet')}</p>
          <Link to="/diario" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            {t('dashboard.writeNow')}
          </Link>
        </div>
      )}

      <h3 className="mt-6 mb-2" style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{t('dashboard.spiritualReading')}</h3>
      <div className="card" style={{ borderLeft: '4px solid var(--success-green)' }}>
        <h4 style={{ fontSize: '1rem', color: 'var(--text-dark)', marginBottom: '0.5rem' }}>{t('dashboard.pathWithMaria')}</h4>
        <p className="text-sm" style={{ color: '#64748B', marginBottom: '1rem' }}>
          {t('dashboard.pathWithMariaDesc')}
        </p>
        <Link to="/comunidade" className="text-sm font-medium text-green" style={{ display: 'flex', alignItems: 'center' }}>
          {t('dashboard.goToAdoration')} <ChevronRight size={14} />
        </Link>
      </div>

      <Link to="/comunidade" style={{ display: 'block', marginTop: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9' }}>
          <div style={{ backgroundColor: '#4CAF50', color: 'white', padding: '0.75rem', borderRadius: '50%' }}>
            <MessageCircle size={24} />
          </div>
          <div>
            <h4 style={{ color: '#2E7D32', marginBottom: '0.25rem' }}>{t('dashboard.exclusiveGroup')}</h4>
            <p className="text-xs" style={{ color: '#43A047' }}>{t('dashboard.exclusiveGroupDesc')}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}
