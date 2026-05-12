import { useLocalStorage } from '../hooks/useLocalStorage';
import { Target, Trophy, Flame, BookOpen, Heart, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Progress() {
  const [completedDays] = useLocalStorage('app_completed_days', []);
  const [journalNotes] = useLocalStorage('app_journal_notes', []);
  const [favoritePrayers] = useLocalStorage('app_favorite_prayers', []);
  const { t } = useLanguage();

  const totalCompleted = completedDays.length;
  const progressPercent = Math.round((totalCompleted / 365) * 100);
  const streak = totalCompleted;

  let message = t('progress.msgDefault');
  if (totalCompleted === 0) message = t('progress.msg0');
  else if (totalCompleted >= 365) message = t('progress.msg365');
  else if (totalCompleted > 100) message = t('progress.msg100');

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{t('progress.title')}</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>{t('progress.subtitle')}</p>

      <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(135deg, var(--primary-blue), #1e527d)', color: 'white', marginBottom: '2rem' }}>
        <Trophy size={48} color="var(--accent-gold)" style={{ margin: '0 auto 1rem auto' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>{progressPercent}%</h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem' }}>{t('progress.journeyCompleted')}</p>

        <div style={{ backgroundColor: 'rgba(0,0,0,0.15)', height: '6px', borderRadius: '99px', width: '100%', marginBottom: '1.5rem' }}>
          <div style={{ backgroundColor: 'var(--accent-gold)', height: '100%', borderRadius: '99px', width: `${progressPercent}%` }}></div>
        </div>

        <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--accent-gold)' }}>"{message}"</p>
      </div>

      <h3 className="mb-4" style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{t('progress.statistics')}</h3>

      <div className="grid-2">
        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Target size={28} color="var(--primary-blue)" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{totalCompleted}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('progress.completedDays')}</p>
        </div>

        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Flame size={28} color="#EA580C" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{streak}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('progress.currentStreak')}</p>
        </div>

        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <BookOpen size={28} color="var(--success-green)" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{journalNotes.length}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('progress.journalReflections')}</p>
        </div>

        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Heart size={28} color="#EF4444" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{favoritePrayers.length}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>{t('progress.favoritePrayers')}</p>
        </div>
      </div>

      <div className="card mt-6" style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--accent-gold)', backgroundColor: 'rgba(201, 164, 76, 0.05)' }}>
        <Award size={36} color="var(--accent-gold)" />
        <div>
          <h4 className="text-gold font-bold mb-1">{t('progress.nextMilestone')}</h4>
          <p className="text-sm" style={{ color: '#64748B', margin: 0 }}>
            {totalCompleted < 30 ? t('progress.milestoneMsg30') : t('progress.milestoneMsg')}
          </p>
        </div>
      </div>
    </div>
  );
}
