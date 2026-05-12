import { useState, useEffect } from 'react';
import { MessageCircle, Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Community() {
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(3 * 60);
  const { t } = useLanguage();

  useEffect(() => {
    let interval = null;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0 && isActive) {
      setIsActive(false);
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
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{t('community.title')}</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>{t('community.subtitle')}</p>

      <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(135deg, #4CAF50, #2E7D32)', color: 'white', marginBottom: '2rem' }}>
        <MessageCircle size={48} color="white" style={{ margin: '0 auto 1rem auto' }} />
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>{t('community.whatsappTitle')}</h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          {t('community.whatsappDesc')}
        </p>
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn" style={{ backgroundColor: 'white', color: '#2E7D32', width: '100%', fontWeight: 600 }}>
          {t('community.joinGroup')}
        </a>
      </div>

      <h3 className="mb-4" style={{ fontSize: '1.25rem', color: 'var(--primary-blue)' }}>{t('community.howToTitle')}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">{t('community.tip1Title')}</h4>
          <p className="text-sm text-gray-600">{t('community.tip1Desc')}</p>
        </div>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">{t('community.tip2Title')}</h4>
          <p className="text-sm text-gray-600">{t('community.tip2Desc')}</p>
        </div>
        <div className="card" style={{ marginBottom: 0, padding: '1.25rem' }}>
          <h4 className="text-blue mb-1">{t('community.tip3Title')}</h4>
          <p className="text-sm text-gray-600">{t('community.tip3Desc')}</p>
        </div>
      </div>

      <h3 className="mb-2" style={{ fontSize: '1.25rem', color: 'var(--primary-blue)' }}>{t('community.adorationTitle')}</h3>
      <p className="text-sm mb-4" style={{ color: '#64748B' }}>{t('community.adorationSubtitle')}</p>

      <div className="card" style={{ backgroundColor: 'var(--primary-blue)', color: 'white', padding: '2rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontStyle: 'italic', color: 'var(--accent-gold)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
          {t('community.quote')}
        </p>

        <div style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '2rem', fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(isActive || timer < selectedDuration ? timer : selectedDuration)}
        </div>

        {!isActive && timer === selectedDuration ? (
          <div>
            <p className="text-sm mb-3 text-white">{t('community.chooseDuration')}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <button onClick={() => startTimer(3)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>3 min</button>
              <button onClick={() => startTimer(5)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>5 min</button>
              <button onClick={() => startTimer(10)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>10 min</button>
              <button onClick={() => startTimer(15)} className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>15 min</button>
            </div>
            <button onClick={() => startTimer(selectedDuration / 60)} className="btn btn-gold w-full">
              {t('community.startSilence')}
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
            <Clock size={16} /> {t('community.stepByStep')}
          </h4>
          <ol style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
            <li style={{ marginBottom: '0.5rem' }}>{t('community.step1')}</li>
            <li style={{ marginBottom: '0.5rem' }}>{t('community.step2')}</li>
            <li style={{ marginBottom: '0.5rem' }}>{t('community.step3')}</li>
            <li>{t('community.step4')}</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
