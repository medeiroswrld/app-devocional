import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Heart } from 'lucide-react';

const PRAYERS_DATA = [
  { id: 1, category: 'Ave-Maria', title: 'Ave Maria', text: 'Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte. Amém.' },
  { id: 2, category: 'Consagração a Nossa Senhora', title: 'Ó Minha Senhora e Minha Mãe', text: 'Ó minha Senhora e minha Mãe, eu me ofereço todo a vós e, em prova de minha devoção para convosco, vos consagro neste dia meus olhos, meus ouvidos, minha boca, meu coração e, inteiramente, todo o meu ser. E porque assim sou vosso, ó incomparável Mãe, guardai-me e defendei-me como coisa e propriedade vossa. Amém.' },
  { id: 3, category: 'Santo Rosário', title: 'Salve Rainha', text: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro nos mostrai Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus. Para que sejamos dignos das promessas de Cristo. Amém.' },
  { id: 4, category: 'Oração a Nossa Senhora Aparecida', title: 'A Nossa Senhora Aparecida', text: 'Ó incomparável Senhora da Conceição Aparecida. Mãe de meu Deus, Rainha dos Anjos, Advogada dos pecadores, Refúgio e Consolação dos aflitos e atribulados, ó Virgem Santíssima; cheia de poder e bondade, lançai sobre nós um olhar favorável, para que sejamos socorridos em todas as nossas necessidades. Socorrei-nos, defendei-nos, e protegei o nosso lar. Amém.' },
  { id: 5, category: 'Oração a Nossa Senhora de Fátima', title: 'A Nossa Senhora de Fátima', text: 'Santíssima Virgem, que nos montes de Fátima vos dignastes revelar a três humildes pastorinhos os tesouros de graças contidos na prática de vosso santo Rosário; incuti profundamente em nossa alma o apreço em que devemos ter esta devoção. Concedei-nos a graça de amá-la cada vez mais e de sempre seguir vossos pedidos maternos. Amém.' },
  { id: 6, category: 'Oração a Nossa Senhora das Graças', title: 'A Nossa Senhora das Graças', text: 'Ó Maria concebida sem pecado, rogai por nós que recorremos a vós! Virgem Santíssima, eu vos consagro hoje e para sempre a minha inteligência, os meus olhos, meus ouvidos, a minha boca, e o meu coração, para que ele só ame a Deus e aos meus irmãos. Amém.' },
  { id: 7, category: 'Oração de entrega a Maria', title: 'Entrega Confiante', text: 'Mãe Imaculada, deposito em tuas mãos a minha vida, os meus projetos e os meus sonhos. Toma conta de mim e de tudo o que é meu. Que a tua vontade maternal me guie para fazer sempre a vontade do Teu Filho Jesus. Amém.' },
  { id: 8, category: 'Oração por intercessão de Maria', title: 'Lembrai-vos (Memorare)', text: 'Lembrai-vos, ó piíssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção, implorado a vossa assistência, e reclamado o vosso socorro, fosse por vós desamparado. Animado eu, pois, com igual confiança, a vós, Virgem entre todas singular, como a Mãe recorro, de vós me valho. Amém.' },
  { id: 9, category: 'Oração pela família com Maria', title: 'Proteção do Lar', text: 'Virgem Maria, Mãe das famílias cristãs, abençoa o meu lar. Que em nossa casa reine a paz, a alegria, o perdão e o amor. Defende-nos de todas as discórdias e nos aproxima do Coração do teu Filho. Amém.' },
  { id: 10, category: 'Oração nos momentos difíceis', title: 'Refúgio na Dor', text: 'Nossa Senhora das Dores, tu que permaneceste firme aos pés da cruz, ensina-me a não me desesperar nas dificuldades. Dá-me a tua força para suportar a dor e a tua esperança para aguardar o tempo de Deus. Amém.' },
  { id: 11, category: 'Oração de gratidão a Nossa Senhora', title: 'Ação de Graças Mariana', text: 'Doce Mãe, venho hoje não para pedir, mas para agradecer. Agradeço pelo teu manto protetor que me cobre a cada dia, pelas graças silenciosas que recebo de tuas mãos e por me guiares no caminho da salvação. Amém.' }
];

const CATEGORIES = [
  'Todas', 'Ave-Maria', 'Consagração a Nossa Senhora', 'Santo Rosário', 
  'Oração a Nossa Senhora Aparecida', 'Oração a Nossa Senhora de Fátima', 
  'Oração a Nossa Senhora das Graças', 'Oração de entrega a Maria', 
  'Oração por intercessão de Maria', 'Oração pela família com Maria', 
  'Oração nos momentos difíceis', 'Oração de gratidão a Nossa Senhora'
];

export default function Prayers() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [favoritePrayers, setFavoritePrayers] = useLocalStorage('app_favorite_prayers', []);

  const toggleFavorite = (id) => {
    if (favoritePrayers.includes(id)) {
      setFavoritePrayers(favoritePrayers.filter(pId => pId !== id));
    } else {
      setFavoritePrayers([...favoritePrayers, id]);
    }
  };

  const filteredPrayers = activeCategory === 'Todas' 
    ? PRAYERS_DATA 
    : PRAYERS_DATA.filter(p => p.category === activeCategory);

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>Orações Marianas</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>365 dias de oração, reflexão e entrega a Deus pelas mãos de Maria.</p>

      {/* Categories Scroll */}
      <div style={{ 
        display: 'flex', 
        overflowX: 'auto', 
        gap: '0.5rem', 
        paddingBottom: '1rem',
        margin: '0 -1.5rem 1rem -1.5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        scrollbarWidth: 'none' // Firefox
      }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '99px',
              border: 'none',
              backgroundColor: activeCategory === cat ? 'var(--primary-blue)' : '#F1F5F9',
              color: activeCategory === cat ? 'white' : '#475569',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredPrayers.map(prayer => {
          const isFav = favoritePrayers.includes(prayer.id);
          return (
            <div key={prayer.id} className="card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span className="text-xs font-medium" style={{ color: 'var(--accent-gold)' }}>
                    {prayer.category}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-dark)', marginTop: '0.25rem' }}>
                    {prayer.title}
                  </h3>
                </div>
                <button 
                  onClick={() => toggleFavorite(prayer.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: isFav ? '#EF4444' : '#CBD5E1' }}
                >
                  <Heart size={24} fill={isFav ? '#EF4444' : 'none'} />
                </button>
              </div>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                "{prayer.text}"
              </p>
            </div>
          );
        })}
        {filteredPrayers.length === 0 && (
          <p style={{ textAlign: 'center', color: '#64748B', marginTop: '2rem' }}>Nenhuma oração encontrada nesta categoria.</p>
        )}
      </div>
    </div>
  );
}
