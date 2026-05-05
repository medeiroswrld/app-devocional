import { useState, useEffect } from 'react';
import { MessageCircle, Play, Pause, RotateCcw, Clock } from 'lucide-react';

export default function Community() {
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(3 * 60);

  useEffect(() => {
    let interval = null;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0 && isActive) {
      setIsActive(false);
      // Could play a sound here
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  const startTimer = (minutes) => {
    setSelectedDuration(minutes * 60);
    setTimer(minutes * 60);
    setIsActive(true);
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimer(selectedDuration);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>Comunidade</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>Conecte-se com outras mulheres de fé.</p>

      <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(135deg, #4CAF50, #2E7D32)', color: 'white', marginBottom: '2rem' }}>
        <MessageCircle size={48} color="white" style={{ margin: '0 auto 1rem auto' }} />
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Grupo Exclusivo no WhatsApp</h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Entre em nossa comunidade de mulheres que caminham com Maria, compartilham orações, reflexões, testemunhos e fortalecem sua fé diariamente.
        </p>
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn" style={{ backgroundColor: 'white', color: '#2E7D32', width: '100%', fontWeight: 600 }}>
          Entrar no grupo agora
        </a>
      </div>

      <h3 className="mb-4" style={{ fontSize: '1.25rem', color: 'var(--primary-blue)' }}>Como aproveitar sua jornada</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">Devocional Mariano 365 dias</h4>
          <p className="text-sm text-gray-600">Uma leitura diária com reflexões baseadas na fé e no exemplo de Maria.</p>
        </div>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">Leitura e Reflexão Pessoal</h4>
          <p className="text-sm text-gray-600">Medite as perguntas diárias e aplique os ensinamentos no seu dia a dia.</p>
        </div>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">Oração e Diário Espiritual</h4>
          <p className="text-sm text-gray-600">Escreva seus pedidos e gratidões, acompanhando sua evolução ao longo do ano.</p>
        </div>
      </div>

      <h3 className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--primary-blue)' }}>Momento de Adoração</h3>
      <p className="text-sm mb-4" style={{ color: '#64748B' }}>Encontre paz no silêncio com Deus.</p>

      <div className="card" style={{ backgroundColor: 'var(--primary-blue)', color: 'white', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontStyle: 'italic', color: 'var(--accent-gold)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
          "O silêncio é a linguagem de Deus; tudo o mais é uma tradução."
        </p>
        
        <div style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '2rem', fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(isActive || timer < selectedDuration ? timer : selectedDuration)}
        </div>

        {!isActive && timer === selectedDuration ? (
          <div>
            <p className="text-sm mb-3 text-white">Escolha o tempo de silêncio:</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <button onClick={() => startTimer(3)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>3 min</button>
              <button onClick={() => startTimer(5)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>5 min</button>
              <button onClick={() => startTimer(10)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>10 min</button>
              <button onClick={() => startTimer(15)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>15 min</button>
            </div>
            <button onClick={() => startTimer(selectedDuration / 60)} className="btn btn-gold w-full">
              Iniciar momento de silêncio
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={toggleTimer} className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-blue)', width: '60px', height: '60px', borderRadius: '50%', padding: 0 }}>
              {isActive ? <Pause fill="currentColor" /> : <Play fill="currentColor" style={{ marginLeft: '4px' }} />}
            </button>
            <button onClick={resetTimer} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)', width: '60px', height: '60px', borderRadius: '50%', padding: 0 }}>
              <RotateCcw />
            </button>
          </div>
        )}
        
        <div style={{ marginTop: '2rem', textAlign: 'left', backgroundColor: 'rgba(0,0,0,0.1)', padding: '1rem', borderRadius: '12px' }}>
          <h4 className="text-gold mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
            <Clock size={16} /> Passo a Passo
          </h4>
          <ol style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
            <li style={{ marginBottom: '0.5rem' }}>Encontre um lugar tranquilo.</li>
            <li style={{ marginBottom: '0.5rem' }}>Respire fundo 3 vezes.</li>
            <li style={{ marginBottom: '0.5rem' }}>Entregue seus pensamentos a Deus.</li>
            <li>Apenas permaneça na presença Dele.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
