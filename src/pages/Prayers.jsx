import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Internal category keys for filtering
const CAT = {
  ALL: 'all',
  AVE_MARIA: 'ave-maria',
  CONSAGRACAO: 'consagracao',
  ROSARIO: 'rosario',
  APARECIDA: 'aparecida',
  FATIMA: 'fatima',
  GRACAS: 'gracas',
  ENTREGA: 'entrega',
  INTERCESSAO: 'intercessao',
  FAMILIA: 'familia',
  DOR: 'dor',
  GRATIDAO: 'gratidao',
};

const CATEGORY_LABELS = {
  pt: {
    [CAT.ALL]: 'Todas',
    [CAT.AVE_MARIA]: 'Ave-Maria',
    [CAT.CONSAGRACAO]: 'Consagração a Nossa Senhora',
    [CAT.ROSARIO]: 'Santo Rosário',
    [CAT.APARECIDA]: 'Oração a Nossa Senhora Aparecida',
    [CAT.FATIMA]: 'Oração a Nossa Senhora de Fátima',
    [CAT.GRACAS]: 'Oração a Nossa Senhora das Graças',
    [CAT.ENTREGA]: 'Oração de entrega a Maria',
    [CAT.INTERCESSAO]: 'Oração por intercessão de Maria',
    [CAT.FAMILIA]: 'Oração pela família com Maria',
    [CAT.DOR]: 'Oração nos momentos difíceis',
    [CAT.GRATIDAO]: 'Oração de gratidão a Nossa Senhora',
  },
  es: {
    [CAT.ALL]: 'Todas',
    [CAT.AVE_MARIA]: 'Ave María',
    [CAT.CONSAGRACAO]: 'Consagración a Nuestra Señora',
    [CAT.ROSARIO]: 'Santo Rosario',
    [CAT.APARECIDA]: 'Oración a Nuestra Señora Aparecida',
    [CAT.FATIMA]: 'Oración a Nuestra Señora de Fátima',
    [CAT.GRACAS]: 'Oración a Nuestra Señora de las Gracias',
    [CAT.ENTREGA]: 'Oración de entrega a María',
    [CAT.INTERCESSAO]: 'Oración por intercesión de María',
    [CAT.FAMILIA]: 'Oración por la familia con María',
    [CAT.DOR]: 'Oración en los momentos difíciles',
    [CAT.GRATIDAO]: 'Oración de gratitud a Nuestra Señora',
  },
};

const PRAYERS_DATA = [
  {
    id: 1,
    categoryKey: CAT.AVE_MARIA,
    title: { pt: 'Ave Maria', es: 'Ave María' },
    text: {
      pt: 'Ave Maria, cheia de graça, o Senhor é convosco, bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós pecadores, agora e na hora da nossa morte. Amém.',
      es: 'Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita Tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
    },
  },
  {
    id: 2,
    categoryKey: CAT.CONSAGRACAO,
    title: { pt: 'Ó Minha Senhora e Minha Mãe', es: 'Oh Señora y Madre Mía' },
    text: {
      pt: 'Ó minha Senhora e minha Mãe, eu me ofereço todo a vós e, em prova de minha devoção para convosco, vos consagro neste dia meus olhos, meus ouvidos, minha boca, meu coração e, inteiramente, todo o meu ser. E porque assim sou vosso, ó incomparável Mãe, guardai-me e defendei-me como coisa e propriedade vossa. Amém.',
      es: 'Oh Señora mía, oh Madre mía, yo me ofrezco del todo a Vos; y en prueba de mi filial afecto, os consagro en este día mis ojos, mis oídos, mi lengua, mi corazón; en una palabra, todo mi ser. Ya que soy todo vuestro, oh Madre bondadosísima, guardadme y defendedme como cosa y posesión vuestra. Amén.',
    },
  },
  {
    id: 3,
    categoryKey: CAT.ROSARIO,
    title: { pt: 'Salve Rainha', es: 'Salve Regina' },
    text: {
      pt: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro nos mostrai Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus. Para que sejamos dignos das promessas de Cristo. Amém.',
      es: 'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra. Dios te salve. A Ti llamamos los desterrados hijos de Eva. A Ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos. Y después de este destierro, muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María! Ruega por nosotros, Santa Madre de Dios. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.',
    },
  },
  {
    id: 4,
    categoryKey: CAT.APARECIDA,
    title: { pt: 'A Nossa Senhora Aparecida', es: 'A Nuestra Señora Aparecida' },
    text: {
      pt: 'Ó incomparável Senhora da Conceição Aparecida. Mãe de meu Deus, Rainha dos Anjos, Advogada dos pecadores, Refúgio e Consolação dos aflitos e atribulados, ó Virgem Santíssima; cheia de poder e bondade, lançai sobre nós um olhar favorável, para que sejamos socorridos em todas as nossas necessidades. Socorrei-nos, defendei-nos, e protegei o nosso lar. Amém.',
      es: 'Oh incomparable Señora de la Concepción Aparecida, Madre de mi Dios, Reina de los Ángeles, Abogada de los pecadores, Refugio y Consuelo de los afligidos y atribulados, oh Virgen Santísima; llena de poder y bondad, volved sobre nosotros una mirada favorable, para que seamos socorridos en todas nuestras necesidades. Socorrednos, defendednos y proteged nuestro hogar. Amén.',
    },
  },
  {
    id: 5,
    categoryKey: CAT.FATIMA,
    title: { pt: 'A Nossa Senhora de Fátima', es: 'A Nuestra Señora de Fátima' },
    text: {
      pt: 'Santíssima Virgem, que nos montes de Fátima vos dignastes revelar a três humildes pastorinhos os tesouros de graças contidos na prática de vosso santo Rosário; incuti profundamente em nossa alma o apreço em que devemos ter esta devoção. Concedei-nos a graça de amá-la cada vez mais e de sempre seguir vossos pedidos maternos. Amém.',
      es: 'Santísima Virgen, que en los montes de Fátima os dignasteis revelar a tres humildes pastorcillos los tesoros de gracias contenidos en la práctica de vuestro Santo Rosario; infundid profundamente en nuestra alma el aprecio que debemos tener a esta devoción. Concedednos la gracia de amarla cada vez más y de seguir siempre vuestros maternales pedidos. Amén.',
    },
  },
  {
    id: 6,
    categoryKey: CAT.GRACAS,
    title: { pt: 'A Nossa Senhora das Graças', es: 'A Nuestra Señora de las Gracias' },
    text: {
      pt: 'Ó Maria concebida sem pecado, rogai por nós que recorremos a vós! Virgem Santíssima, eu vos consagro hoje e para sempre a minha inteligência, os meus olhos, meus ouvidos, a minha boca, e o meu coração, para que ele só ame a Deus e aos meus irmãos. Amém.',
      es: 'Oh María concebida sin pecado, rogad por nosotros que recurrimos a Vos. Virgen Santísima, os consagro hoy y para siempre mi inteligencia, mis ojos, mis oídos, mi boca y mi corazón, para que sólo ame a Dios y a mis hermanos. Amén.',
    },
  },
  {
    id: 7,
    categoryKey: CAT.ENTREGA,
    title: { pt: 'Entrega Confiante', es: 'Entrega Confiada' },
    text: {
      pt: 'Mãe Imaculada, deposito em tuas mãos a minha vida, os meus projetos e os meus sonhos. Toma conta de mim e de tudo o que é meu. Que a tua vontade maternal me guie para fazer sempre a vontade do Teu Filho Jesus. Amém.',
      es: 'Madre Inmaculada, deposito en tus manos mi vida, mis proyectos y mis sueños. Cuida de mí y de todo lo que es mío. Que tu voluntad maternal me guíe para hacer siempre la voluntad de Tu Hijo Jesús. Amén.',
    },
  },
  {
    id: 8,
    categoryKey: CAT.INTERCESSAO,
    title: { pt: 'Lembrai-vos (Memorare)', es: 'Memorare' },
    text: {
      pt: 'Lembrai-vos, ó piíssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção, implorado a vossa assistência, e reclamado o vosso socorro, fosse por vós desamparado. Animado eu, pois, com igual confiança, a vós, Virgem entre todas singular, como a Mãe recorro, de vós me valho. Amém.',
      es: 'Acordaos, oh piadosísima Virgen María, que jamás se ha oído decir que ninguno de los que han acudido a vuestra protección, implorado vuestra asistencia y reclamado vuestro socorro, haya sido desamparado. Animado por esta confianza, a Vos recurro, oh Madre, Virgen entre las vírgenes, y aunque gimiendo bajo el peso de mis pecados, me atrevo a comparecer ante vuestra presencia soberana. Amén.',
    },
  },
  {
    id: 9,
    categoryKey: CAT.FAMILIA,
    title: { pt: 'Proteção do Lar', es: 'Protección del Hogar' },
    text: {
      pt: 'Virgem Maria, Mãe das famílias cristãs, abençoa o meu lar. Que em nossa casa reine a paz, a alegria, o perdão e o amor. Defende-nos de todas as discórdias e nos aproxima do Coração do teu Filho. Amém.',
      es: 'Virgen María, Madre de las familias cristianas, bendice nuestro hogar. Que en nuestra casa reine la paz, la alegría, el perdón y el amor. Defiéndenos de todas las discordias y acércanos al Corazón de tu Hijo. Amén.',
    },
  },
  {
    id: 10,
    categoryKey: CAT.DOR,
    title: { pt: 'Refúgio na Dor', es: 'Refugio en el Dolor' },
    text: {
      pt: 'Nossa Senhora das Dores, tu que permaneceste firme aos pés da cruz, ensina-me a não me desesperar nas dificuldades. Dá-me a tua força para suportar a dor e a tua esperança para aguardar o tempo de Deus. Amém.',
      es: 'Nuestra Señora de los Dolores, Tú que permaneciste firme al pie de la cruz, enséñame a no desesperarme en las dificultades. Dame tu fortaleza para soportar el dolor y tu esperanza para aguardar el tiempo de Dios. Amén.',
    },
  },
  {
    id: 11,
    categoryKey: CAT.GRATIDAO,
    title: { pt: 'Ação de Graças Mariana', es: 'Acción de Gracias Mariana' },
    text: {
      pt: 'Doce Mãe, venho hoje não para pedir, mas para agradecer. Agradeço pelo teu manto protetor que me cobre a cada dia, pelas graças silenciosas que recebo de tuas mãos e por me guiares no caminho da salvação. Amém.',
      es: 'Dulce Madre, vengo hoy no a pedir, sino a agradecer. Te agradezco por tu manto protector que me cubre cada día, por las gracias silenciosas que recibo de tus manos y por guiarme en el camino de la salvación. Amén.',
    },
  },
];

const ALL_CATEGORY_KEYS = [CAT.ALL, ...Object.values(CAT).filter(k => k !== CAT.ALL)];

export default function Prayers() {
  const [activeCategory, setActiveCategory] = useState(CAT.ALL);
  const [favoritePrayers, setFavoritePrayers] = useLocalStorage('app_favorite_prayers', []);
  const { t, lang } = useLanguage();

  const labels = CATEGORY_LABELS[lang] || CATEGORY_LABELS.pt;

  const toggleFavorite = (id) => {
    if (favoritePrayers.includes(id)) {
      setFavoritePrayers(favoritePrayers.filter(pId => pId !== id));
    } else {
      setFavoritePrayers([...favoritePrayers, id]);
    }
  };

  const filteredPrayers = activeCategory === CAT.ALL
    ? PRAYERS_DATA
    : PRAYERS_DATA.filter(p => p.categoryKey === activeCategory);

  return (
    <div className="container">
      <h1 className="mb-2" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>{t('prayers.title')}</h1>
      <p className="text-sm mb-6" style={{ color: '#64748B' }}>{t('prayers.subtitle')}</p>

      <div style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '0.5rem',
        paddingBottom: '1rem',
        margin: '0 -1.5rem 1rem -1.5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        scrollbarWidth: 'none',
      }}>
        {ALL_CATEGORY_KEYS.map(key => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '99px',
              border: 'none',
              backgroundColor: activeCategory === key ? 'var(--primary-blue)' : '#F1F5F9',
              color: activeCategory === key ? 'white' : '#475569',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {labels[key]}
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
                    {labels[prayer.categoryKey]}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-dark)', marginTop: '0.25rem' }}>
                    {prayer.title[lang] || prayer.title.pt}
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
                "{prayer.text[lang] || prayer.text.pt}"
              </p>
            </div>
          );
        })}
        {filteredPrayers.length === 0 && (
          <p style={{ textAlign: 'center', color: '#64748B', marginTop: '2rem' }}>{t('prayers.noFound')}</p>
        )}
      </div>
    </div>
  );
}
