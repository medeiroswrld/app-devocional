import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Internal keys (always PT) — used as stored values for backward compat
const CATEGORY_KEYS = ['Gratidão', 'Pedido', 'Reflexão', 'Bênção', 'Desafio'];

export default function Journal() {
  const [journalNotes, setJournalNotes] = useLocalStorage('app_journal_notes', []);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState(CATEGORY_KEYS[0]);
  const { t, lang } = useLanguage();

  const categoryLabels = t('journal.categories'); // translated array

  const getCategoryLabel = (storedKey) => {
    const idx = CATEGORY_KEYS.indexOf(storedKey);
    return idx >= 0 && Array.isArray(categoryLabels) ? categoryLabels[idx] : storedKey;
  };

  const formatDate = (dateStr) => {
    // ISO strings start with YYYY- ; old entries are already formatted, display as-is
    if (/^\d{4}-/.test(dateStr)) {
      const locale = lang === 'pt' ? 'pt-BR' : 'es-419';
      return new Date(dateStr).toLocaleDateString(locale);
    }
    return dateStr;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;

    const newNote = {
      id: Date.now().toString(),
      title,
      text,
      category,
      date: new Date().toISOString(),
    };

    setJournalNotes([newNote, ...journalNotes]);
    setIsAdding(false);
    setTitle('');
    setText('');
    setCategory(CATEGORY_KEYS[0]);
  };

  const deleteNote = (id) => {
    setJournalNotes(journalNotes.filter(note => note.id !== id));
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="mb-1" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{t('journal.title')}</h1>
          <p className="text-sm" style={{ color: '#64748B', margin: 0 }}>{t('journal.subtitle')}</p>
        </div>
        {!isAdding && (
          <button onClick={() => setIsAdding(true)} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <Plus size={20} /> {t('journal.newEntry')}
          </button>
        )}
      </div>

      {isAdding && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--primary-blue)' }}>
          <h3 className="mb-4 text-blue">{t('journal.newNote')}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            >
              {CATEGORY_KEYS.map((key, i) => (
                <option key={key} value={key}>
                  {Array.isArray(categoryLabels) ? categoryLabels[i] : key}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder={t('journal.titlePlaceholder')}
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder={t('journal.textPlaceholder')}
              className="input-field"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />

            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button type="button" onClick={() => setIsAdding(false)} className="btn btn-outline" style={{ flex: 1 }}>
                {t('journal.cancel')}
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                {t('journal.save')}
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
                <span className="text-xs font-bold text-blue">{getCategoryLabel(note.category)}</span>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-dark)', marginTop: '0.25rem' }}>{note.title}</h4>
              </div>
              <button
                onClick={() => deleteNote(note.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', padding: '0.25rem' }}
                title={t('journal.deleteTitle')}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>
              {note.text}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#94A3B8', fontSize: '0.8rem' }}>
              <Calendar size={14} /> {formatDate(note.date)}
            </div>
          </div>
        ))}

        {journalNotes.length === 0 && !isAdding && (
          <div className="card text-center" style={{ padding: '3rem 1.5rem', backgroundColor: 'transparent', border: '1px dashed #CBD5E1', boxShadow: 'none' }}>
            <p style={{ color: '#64748B' }}>{t('journal.noNotes')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
