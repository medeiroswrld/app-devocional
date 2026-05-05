import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, Trash2, Calendar } from 'lucide-react';

const CATEGORIES = ['Gratidão', 'Pedido', 'Reflexão', 'Bênção', 'Desafio'];

export default function Journal() {
  const [journalNotes, setJournalNotes] = useLocalStorage('app_journal_notes', []);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;

    const newNote = {
      id: Date.now().toString(),
      title,
      text,
      category,
      date: new Date().toLocaleDateString('pt-BR')
    };

    setJournalNotes([newNote, ...journalNotes]);
    setIsAdding(false);
    setTitle('');
    setText('');
    setCategory(CATEGORIES[0]);
  };

  const deleteNote = (id) => {
    setJournalNotes(journalNotes.filter(note => note.id !== id));
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="mb-1" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>Diário</h1>
          <p className="text-sm" style={{ color: '#64748B', margin: 0 }}>Suas reflexões espirituais.</p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <Plus size={20} /> Nova
          </button>
        )}
      </div>

      {isAdding && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--primary-blue)' }}>
          <h3 className="mb-4 text-blue">Nova Anotação</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            
            <input 
              type="text" 
              placeholder="Título da reflexão" 
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            
            <textarea 
              placeholder="Escreva sua reflexão aqui..." 
              className="input-field"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button type="button" onClick={() => setIsAdding(false)} className="btn btn-outline" style={{ flex: 1 }}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                Salvar
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {journalNotes.map(note => (
          <div key={note.id} className="card" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <div>
                <span className="text-xs font-bold text-blue">{note.category}</span>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-dark)', marginTop: '0.25rem' }}>{note.title}</h4>
              </div>
              <button 
                onClick={() => deleteNote(note.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', padding: '0.25rem' }}
                title="Excluir"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>
              {note.text}
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#94A3B8', fontSize: '0.8rem' }}>
              <Calendar size={14} /> {note.date}
            </div>
          </div>
        ))}
        
        {journalNotes.length === 0 && !isAdding && (
          <div className="card text-center" style={{ padding: '3rem 1.5rem', backgroundColor: 'transparent', border: '1px dashed #CBD5E1', boxShadow: 'none' }}>
            <p style={{ color: '#64748B' }}>Você ainda não tem nenhuma anotação no diário.</p>
          </div>
        )}
      </div>
    </div>
  );
}
