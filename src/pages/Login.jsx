import { useState } from 'react';
import { Flower2 } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');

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
      backgroundColor: 'var(--bg-color)'
    }}>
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
        
        <h1 style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>365 Dias com Maria</h1>
        <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '0.95rem' }}>
          365 dias de oração, reflexão e entrega a Deus pelas mãos de Maria.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="email"
            placeholder="Seu e-mail de acesso"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            Entrar no Devocional
          </button>
        </form>
        
        <p style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '2rem' }}>
          Ambiente seguro e exclusivo para membros.
        </p>
      </div>
    </div>
  );
}
