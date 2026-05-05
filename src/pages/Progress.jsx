import { useLocalStorage } from '../hooks/useLocalStorage';
import { Target, Trophy, Flame, BookOpen, Heart, Award } from 'lucide-react';

export default function Progress() {
  const [completedDays] = useLocalStorage('app_completed_days', []);
  const [journalNotes] = useLocalStorage('app_journal_notes', []);
  const [favoritePrayers] = useLocalStorage('app_favorite_prayers', []);

  const totalCompleted = completedDays.length;
  const progressPercent = Math.round((totalCompleted / 365) * 100);
  
  // Basic streak calculation (assumes completed = streak for MVP simplicity)
  const streak = totalCompleted;

  let message = "Cada passo conta. Maria te acompanha nesta jornada de fé.";
  if (totalCompleted === 0) message = "Inicie sua jornada hoje. O primeiro passo é o mais importante.";
  else if (totalCompleted >= 365) message = "Parabéns! Você completou os 365 dias. Que jornada abençoada!";
  else if (totalCompleted > 100) message = "Sua constância é admirável. Continue firme, o Senhor se alegra com sua fé.";

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>Meu Progresso</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>Acompanhe sua caminhada espiritual.</p>

      <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(135deg, var(--primary-blue), #1e527d)', color: 'white', marginBottom: '2rem' }}>
        <Trophy size={48} color="var(--accent-gold)" style={{ margin: '0 auto 1rem auto' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>{progressPercent}%</h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem' }}>da jornada concluída</p>
        
        <div style={{ backgroundColor: 'rgba(0,0,0,0.15)', height: '6px', borderRadius: '99px', width: '100%', marginBottom: '1.5rem' }}>
          <div style={{ backgroundColor: 'var(--accent-gold)', height: '100%', borderRadius: '99px', width: `${progressPercent}%` }}></div>
        </div>
        
        <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--accent-gold)' }}>"{message}"</p>
      </div>

      <h3 className="mb-4" style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>Estatísticas</h3>
      
      <div className="grid-2">
        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Target size={28} color="var(--primary-blue)" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{totalCompleted}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>Dias Concluídos</p>
        </div>
        
        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Flame size={28} color="#EA580C" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{streak}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>Sequência Atual</p>
        </div>
        
        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <BookOpen size={28} color="var(--success-green)" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{journalNotes.length}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>Reflexões no Diário</p>
        </div>
        
        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '1.5rem 1rem' }}>
          <Heart size={28} color="#EF4444" style={{ marginBottom: '0.75rem' }} />
          <h4 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', marginBottom: '0.25rem' }}>{favoritePrayers.length}</h4>
          <p className="text-xs" style={{ color: '#64748B' }}>Orações Favoritas</p>
        </div>
      </div>

      <div className="card mt-6" style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--accent-gold)', backgroundColor: 'rgba(201, 164, 76, 0.05)' }}>
        <Award size={36} color="var(--accent-gold)" />
        <div>
          <h4 className="text-gold font-bold mb-1">Próximo Marco</h4>
          <p className="text-sm" style={{ color: '#64748B', margin: 0 }}>
            {totalCompleted < 30 ? "Complete 30 dias para formar o hábito." : "Continue firme na sua jornada."}
          </p>
        </div>
      </div>
    </div>
  );
}
