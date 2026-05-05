import fs from 'fs';
import path from 'path';

const THEMES = [
  { 
    id: 1, 
    name: "O sim de Maria e a confiança na vontade de Deus", 
    days: 30,
    titles: ["A serva fiel do Senhor", "O Sim que mudou o mundo", "Confiança inabalável de Maria", "Abandono nas mãos de Deus", "Ouvindo o chamado como Maria", "A resposta de fé", "Eis aqui a escrava do Senhor", "Alegria da entrega", "Coração disposto ao sim", "Coragem para confiar"],
    verses: ["Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra. Lucas 1:38", "Feliz aquela que acreditou, pois o que lhe foi dito da parte do Senhor será cumprido! Lucas 1:45", "Façam tudo o que ele vos disser. João 2:5"],
    p1: [
      "Maria nos ensina que a verdadeira fé nasce da entrega confiante à vontade de Deus. Diante do anúncio do anjo, ela não compreendeu todos os caminhos que se abririam, mas escolheu confiar. Seu sim não foi apenas uma resposta de palavras, mas uma entrega inteira de vida.",
      "A resposta de Nossa Senhora ao anjo Gabriel ressoa na eternidade como o modelo perfeito de aceitação dos planos de Deus. Em sua pequenez, Maria reconheceu a grandeza do Criador e permitiu que Sua vontade fosse feita nela, tornando-se o vaso sagrado da salvação.",
      "O 'Fiat' (Faça-se) de Maria não foi isento de medos ou incertezas humanas, mas foi sustentado por uma fé inabalável. Quando confiamos em Deus como a Virgem Maria confiou, percebemos que Seus planos são infinitamente maiores e melhores que os nossos.",
      "No silêncio de Nazaré, o sim de uma jovem mulher transformou a história da humanidade. Maria nos mostra que Deus não precisa de grandes feitos aos olhos do mundo, mas sim de corações dóceis e abertos à Sua graça soberana.",
      "A confiança mariana é o abandono seguro nos braços do Pai. Assim como Maria entregou seu futuro sem garantias terrenas, somos chamados a caminhar pela fé, sabendo que Aquele que promete é fiel para cumprir."
    ],
    p2: [
      "Ao contemplar Maria como serva fiel, somos convidados a olhar para nossas próprias resistências. Muitas vezes queremos entender tudo antes de confiar, mas Maria nos mostra que a fé amadurece quando deixamos Deus conduzir nossa história. Com ela, aprendemos a dizer sim mesmo quando o caminho ainda não está claro.",
      "Hoje, peça à Mãe de Jesus que interceda por suas dúvidas e medos. Que o exemplo de Maria ilumine suas decisões e traga a paz que só existe quando nossa vontade se alinha perfeitamente à vontade de Deus.",
      "Seja qual for a dificuldade que você enfrenta hoje, lembre-se da coragem da Virgem de Nazaré. Que a sua fé seja renovada e que você possa, com a ajuda de Nossa Senhora, entregar livremente a direção da sua vida ao Senhor.",
      "Neste dia, renove sua disposição de servir a Deus. Deixe que Maria segure em suas mãos e guie seus passos rumo a uma confiança total, para que a graça do Senhor transborde na sua caminhada diária.",
      "Inspirados por esse sim generoso, coloquemos diante de Deus nossos próprios projetos. Que Maria nos eduque na escola da confiança, ajudando-nos a aceitar os desígnios celestes com serenidade e esperança."
    ]
  },
  { 
    id: 2, 
    name: "Maria como mulher de oração, silêncio e escuta", 
    days: 30,
    titles: ["A escola do silêncio mariano", "Guardando as palavras no coração", "A oração profunda de Maria", "Escutando a voz de Deus", "A Virgem contemplativa", "Silêncio que fala", "Meditação mariana", "Aprendendo a ouvir com Maria", "Oração que transforma", "O refúgio interior"],
    verses: ["Maria, contudo, conservava todas estas palavras, meditando-as no seu coração. Lucas 2:19", "A sua mãe guardava todas estas coisas no seu coração. Lucas 2:51"],
    p1: [
      "Nossa Senhora é a mestra da vida interior. No Evangelho, vemos que ela não multiplicava palavras, mas 'guardava todas as coisas em seu coração'. O silêncio de Maria não é um silêncio vazio, mas uma escuta atenta da voz de Deus.",
      "Em um mundo cheio de ruídos e agitações, a Virgem Maria nos convida ao recolhimento. Ela sabia escutar a Deus porque seu coração estava livre de perturbações terrenas, totalmente voltado para a eternidade.",
      "A oração de Maria era constante e profunda. Desde a Anunciação até o Cenáculo, ela permaneceu em intimidade com o Senhor, ensinando-nos que a verdadeira oração nasce de um coração humilde e disponível.",
      "O silêncio mariano é o espaço onde a Palavra de Deus cria raízes e frutifica. Para ouvir a vontade do Pai, Maria calava suas próprias vontades, tornando-se um sacrário vivo da presença divina.",
      "Contemplar Maria é aprender a arte da escuta sagrada. Ela nos ensina que, antes de falar a Deus de nossas necessidades, precisamos silenciar para ouvir o que Ele tem a nos dizer."
    ],
    p2: [
      "No dia de hoje, procure imitar a atitude contemplativa da Mãe de Jesus. Desligue-se das distrações por alguns minutos e encontre, no silêncio do seu coração, a voz suave de Deus que sempre fala aos que sabem escutar.",
      "Que Nossa Senhora ajude você a cultivar a paz interior. Peça a ela a graça de saber calar quando necessário e de meditar os acontecimentos da vida com o olhar iluminado pela fé.",
      "Ao longo do seu dia, faça pausas para orar junto com Maria. Que o exemplo dela fortaleça sua vida espiritual, tornando suas orações menos apressadas e mais cheias de amor e entrega.",
      "Permita que a Virgem Santíssima eduque sua alma no silêncio fecundo. É na quietude da oração que recebemos a força necessária para enfrentar as tribulações com paciência e sabedoria.",
      "Refugie-se hoje no Imaculado Coração de Maria, o modelo perfeito de oração. Que ela interceda por você, para que sua mente se acalme e seu espírito repouse na certeza do amor do Pai."
    ]
  },
  { 
    id: 3, 
    name: "As virtudes de Maria", 
    days: 30,
    titles: ["A profunda humildade de Maria", "Pureza de coração", "A caridade da Virgem", "Paciência mariana", "A obediência irrestrita", "Modelo de todas as virtudes", "A doçura de Nossa Senhora", "A fortaleza silenciosa", "Fé inabalável", "A graça da mansidão"],
    verses: ["Porque olhou para a humildade de sua serva. Pois eis que de agora em diante todas as gerações me chamarão bem-aventurada. Lucas 1:48", "Bem-aventurados os puros de coração, porque verão a Deus. Mateus 5:8"],
    p1: [
      "A grandeza de Maria reside em sua profunda humildade. Sendo a Mãe de Deus, ela preferiu intitular-se 'serva do Senhor'. Sua vida é um reflexo das mais belas virtudes que um cristão pode almejar.",
      "A pureza do coração de Maria nos mostra a beleza de uma vida intocada pelo pecado e inteiramente dedicada a Deus. Ela é a 'Cheia de Graça', o espelho da santidade e o modelo de pureza para a Igreja.",
      "Na Visitação a Santa Isabel, Maria demonstra a virtude da caridade em ação. O amor autêntico a Deus sempre nos impulsiona ao serviço generoso ao próximo, assim como Nossa Senhora nos ensinou.",
      "A obediência de Maria é o reverso da desobediência de Eva. Ao confiar cegamente nos planos divinos, ela abriu as portas da salvação, provando que a verdadeira liberdade está em obedecer a Deus.",
      "A paciência da Virgem, especialmente diante do sofrimento de Seu Filho, é um testemunho de fortaleza inigualável. Maria suportou as provações com dignidade, nunca perdendo a esperança na ressurreição."
    ],
    p2: [
      "Ao meditarmos sobre as virtudes de Nossa Senhora, peçamos a ela a graça de imitá-la. Que a humildade dela cure o nosso orgulho e que a sua pureza nos livre das amarras do mundo.",
      "Hoje, deixe que o exemplo de Maria inspire suas ações. Pratique a caridade em sua casa ou no trabalho, servindo aos irmãos com a mesma alegria e prontidão da Mãe de Jesus.",
      "Busque na Virgem Maria a força para ser paciente. Quando as coisas não saírem como o planejado, invoque-a, pedindo que ela lhe ensine a esperar o tempo de Deus com confiança.",
      "Peça à Virgem Maria que purifique suas intenções e eduque seu coração na obediência filial. Que a sua vida diária seja um reflexo do amor mariano que atrai o olhar de compaixão do Senhor.",
      "Consagre hoje as suas atitudes ao Imaculado Coração. Sob a orientação materna de Maria, você encontrará o caminho mais seguro para adquirir as virtudes necessárias para a sua salvação."
    ]
  },
  { 
    id: 4, 
    name: "Maria na vida de Jesus", 
    days: 30,
    titles: ["O mistério de Belém", "Na oficina de Nazaré", "O milagre nas Bodas de Caná", "Caminhando com o Filho", "A adoração do Menino", "A primeira discípula", "Maria e o crescimento de Jesus", "A Mãe atenta", "A intercessão em Caná", "Nos passos do Mestre"],
    verses: ["E ela deu à luz o seu filho primogênito, envolveu-o em faixas e o deitou numa manjedoura. Lucas 2:7", "Sua mãe disse aos serventes: 'Fazei tudo o que ele vos disser.' João 2:5"],
    p1: [
      "A vida de Maria está inseparavelmente unida à vida de Jesus. Desde a gruta pobre em Belém, ela foi a primeira adoradora do Verbo Encarnado, guardando o mistério divino em seus braços de mãe.",
      "Em Nazaré, Maria viveu o cotidiano oculto de Jesus. Lá, nas tarefas diárias de uma casa simples, santificou a vida familiar, ensinando-nos que a presença de Deus pode ser encontrada no trabalho humilde e no dia a dia.",
      "Nas Bodas de Caná, Maria revela sua profunda sensibilidade materna ao notar que 'eles não têm mais vinho'. Sua antecipação cuidadosa e sua intercessão garantiram o primeiro milagre de Cristo.",
      "Maria não foi apenas a Mãe biológica, mas a primeira e mais perfeita discípula de Jesus. Ela seguiu Seus passos desde a infância até o Calvário, sempre com o coração moldado pela Sua palavra.",
      "A vida oculta em Nazaré nos recorda o valor do escondimento. Junto a São José e Jesus, Nossa Senhora formou a Sagrada Família, o modelo perfeito de santidade no lar e de amor puro."
    ],
    p2: [
      "No dia de hoje, convide a Sagrada Família para reinar no seu lar. Que Maria o ajude a encontrar Jesus na simplicidade das suas tarefas diárias, santificando o seu trabalho e a sua família.",
      "Aprenda com Maria em Caná a confiar suas necessidades a Jesus antes mesmo delas se tornarem desespero. Apresente suas faltas de 'vinho' — sua falta de alegria, de saúde ou de paz — à Mãe, pois ela sabe como pedir ao Filho.",
      "Faça como Maria e seja um fiel seguidor de Cristo. Peça à Virgem que lhe conceda a graça de ouvir a voz do Seu Filho e de agir conforme Seus ensinamentos, sendo um verdadeiro discípulo no mundo atual.",
      "Olhe para o presépio espiritual da sua alma. Maria deseja gerar Jesus dentro de você, nutrindo a sua fé com o amor incondicional que ela mesma dedicou ao seu Divino Menino.",
      "Confie na intercessão poderosa da Mãe de Jesus. Ela, que cuidou Dele com tanto zelo, está atenta às suas necessidades hoje, pronta para sussurrar ao coração do Filho: 'Eles precisam da Sua graça'."
    ]
  },
  { 
    id: 5, 
    name: "Maria aos pés da cruz", 
    days: 30,
    titles: ["A Senhora das Dores", "Firme aos pés da cruz", "A espada da dor", "A co-redenção de Maria", "Esperança no Calvário", "A entrega do Filho", "A dor suportada em silêncio", "Fidelidade até o fim", "O olhar materno na Paixão", "Compaixão de Mãe"],
    verses: ["Junto à cruz de Jesus estavam de pé sua mãe, a irmã de sua mãe, Maria, mulher de Cléofas, e Maria Madalena. João 19:25", "Simeão os abençoou e disse a Maria, sua mãe: '...e a ti, uma espada transpassará a tua alma.' Lucas 2:34-35"],
    p1: [
      "O ápice da fé mariana se revela aos pés da cruz. Enquanto a maioria dos discípulos fugiu, Maria permaneceu de pé. Sua dor foi imensa, como a de uma espada que transpassou sua alma, mas sua fidelidade foi maior.",
      "Nossa Senhora das Dores nos ensina como enfrentar o sofrimento cristão. Ela não se revoltou contra Deus nem se desesperou; ela uniu seu sofrimento ao sacrifício de Jesus para a salvação do mundo.",
      "No Calvário, Maria tornou-se não apenas Mãe do Redentor, mas nossa co-redentora e Mãe espiritual, entregando Seu Filho mais precioso por amor a nós, pecadores.",
      "A firmeza de Maria aos pés da cruz é o maior exemplo de força e coragem. O seu silêncio doloroso é uma oração poderosa que apoia Jesus em Seus últimos momentos de agonia.",
      "Na Sexta-feira da Paixão, o mundo parecia desabar, mas a Virgem das Dores manteve a chama da esperança viva. Sua fé não vacilou mesmo diante da escuridão da morte."
    ],
    p2: [
      "Quando o sofrimento e a cruz baterem à sua porta, olhe para Maria. Peça a ela a coragem para permanecer de pé e a fé para entender que o calvário não é o fim, mas a passagem para a ressurreição.",
      "Una as suas dores de hoje ao coração sofredor da Mãe de Jesus. Que Nossa Senhora lhe ensine a dar um sentido redentor ao seu próprio sofrimento, aproximando-o cada vez mais do amor de Cristo.",
      "Console o Coração da Virgem Santíssima através da sua perseverança na oração. Deixe que o amor materno dela seja o seu consolo nas horas mais difíceis, lembrando que você nunca carrega sua cruz sozinho.",
      "Nas horas de profunda angústia, recorra a Nossa Senhora das Dores. Ela entende a sua dor porque sentiu a maior dor possível, e hoje lhe oferece seu colo materno para aliviar suas feridas.",
      "Que a exemplo de Maria, você mantenha a esperança inabalável mesmo nos piores momentos. Peça a intercessão da Virgem para que o Espírito Santo renove a sua força espiritual diante das provações."
    ]
  },
  { 
    id: 6, 
    name: "Maria como Mãe da Igreja", 
    days: 30,
    titles: ["Mãe de todos os povos", "No Cenáculo com os Apóstolos", "A Mãe da Igreja", "A oração por Pentecostes", "O Filho nos confia à Mãe", "Presença materna na comunidade", "A Estrela da Evangelização", "Refúgio dos pecadores", "Coração materno da Igreja", "A comunhão com Maria"],
    verses: ["Mulher, eis aí o teu filho... Eis aí a tua mãe. E dessa hora em diante, o discípulo a levou para sua casa. João 19:26-27", "Todos estes perseveravam unanimemente em oração, com as mulheres, com Maria, mãe de Jesus. Atos 1:14"],
    p1: [
      "Do alto da cruz, Jesus realizou o Seu último e grande testamento: entregou Maria como Mãe ao apóstolo João e, nele, a toda a humanidade. A Virgem tornou-se ali a Mãe amorosa da Igreja nascente.",
      "No Cenáculo, aguardando a vinda do Espírito Santo, Maria era o centro de unidade dos Apóstolos. A presença orante de Nossa Senhora sustentava a fé da primeira comunidade cristã e continua a nos sustentar hoje.",
      "Maria é a Mãe da Igreja porque é a Mãe de Cristo, Cabeça do Corpo Místico. Seu amor materno abraça cada batizado, guiando-nos incessantemente pelos caminhos da fé e da salvação.",
      "A proteção materna de Maria é o refúgio seguro de todos os fiéis. Como boa mãe, ela conhece as necessidades de cada filho da Igreja e intercede perpetuamente diante do trono da Graça.",
      "Pentecostes aconteceu com a presença ativa de Maria. Ela, que já havia concebido Jesus pelo Espírito Santo, tornou-se o canal de oração perfeito para o derramamento do Espírito sobre a Igreja."
    ],
    p2: [
      "Hoje, acolha Maria na sua vida, assim como fez o apóstolo João. Reconheça-a como sua Mãe espiritual e permita que ela eduque o seu coração na vivência da fé católica e no amor profundo a Jesus.",
      "Nas horas de fraqueza e solidão espiritual, lembre-se de que a Igreja nasceu amparada pelo olhar cuidadoso de Maria. Busque nela a força para perseverar na oração e na unidade com os irmãos.",
      "Reze pela Igreja, pelo Papa e por todos os sacerdotes, unindo a sua oração à intercessão de Nossa Senhora. Que a Mãe de Deus proteja a comunidade cristã de todos os males e divisões.",
      "Sinta-se abraçado pelo manto sagrado de Maria. Como filho e filha da Igreja, você tem o privilégio inestimável de chamar a Mãe do Salvador de sua própria Mãe.",
      "Invoque a Mãe da Igreja nos seus momentos de adoração. Peça que, assim como no Cenáculo, ela clame um novo Pentecostes sobre a sua vida, renovando os dons do Espírito Santo em você."
    ]
  },
  { 
    id: 7, 
    name: "Nossa Senhora e seus títulos", 
    days: 30,
    titles: ["A Virgem de Fátima e a oração", "Nossa Senhora Aparecida", "Nossa Senhora de Lourdes", "A Senhora das Graças", "Nossa Senhora do Rosário", "A Mãe Rainha", "Virgem do Carmo", "Nossa Senhora Desatadora dos Nós", "Maria Auxiliadora", "Mãe da Divina Providência"],
    verses: ["Apareceu um grande sinal no céu: uma mulher vestida do sol, com a lua debaixo dos pés e uma coroa de doze estrelas na cabeça. Apocalipse 12:1", "Todas as gerações me chamarão bem-aventurada. Lucas 1:48"],
    p1: [
      "Os inúmeros títulos de Nossa Senhora demonstram as diversas facetas do seu amor por nós. Seja como Nossa Senhora de Fátima, pedindo a conversão do mundo, ou como Aparecida, resgatando a dignidade dos oprimidos, sua mensagem é sempre de retorno a Jesus.",
      "Quando recordamos as aparições marianas, percebemos que o céu nunca se esquece da terra. Em Lourdes, ela se apresentou como a 'Imaculada Conceição', trazendo cura aos enfermos e nos ensinando o valor da penitência e da água da graça.",
      "A devoção a Nossa Senhora das Graças, através da Medalha Milagrosa, nos lembra que suas mãos estão repletas de bênçãos que Deus deseja derramar sobre os corações que confiam nela.",
      "Invocada como Desatadora dos Nós ou Auxiliadora dos Cristãos, Maria se mostra como a intercessora poderosa capaz de resolver as situações mais emaranhadas de nossas vidas através do poder do seu Divino Filho.",
      "Nossa Senhora do Rosário nos estendeu a arma espiritual definitiva. Em suas mensagens ao mundo, ela insiste na oração diária do Terço como o caminho seguro para alcançar a paz e a salvação das almas."
    ],
    p2: [
      "Aproxime-se hoje de Maria invocando o seu título favorito. Seja qual for a sua devoção, lembre-se de que é a mesma Mãe que o escuta e que deseja ardentemente levá-lo para os braços de Cristo.",
      "Peça a Nossa Senhora Aparecida que pesque o seu coração nas águas das dificuldades, transformando a tristeza em alegria e a falta de fé em um testemunho brilhante do amor de Deus.",
      "Atenda aos apelos da Virgem de Fátima. Ofereça hoje pequenos sacrifícios e orações pela conversão dos pecadores, cumprindo assim o doce pedido que a Mãe do Céu nos fez.",
      "Carregue a confiança de que as mãos de Nossa Senhora estão estendidas sobre você hoje. Peça a ela as graças necessárias para o seu caminho espiritual e para a paz na sua família.",
      "Sinta a proteção do manto da Virgem Mãe. Quando se sentir desamparado, corra para ela, a Medianeira de todas as Graças, com a certeza de que nenhum filho fiel foi por ela abandonado."
    ]
  },
  { 
    id: 8, 
    name: "O Santo Rosário", 
    days: 30,
    titles: ["A força do Santo Terço", "Meditando os Mistérios Gozosos", "A dor dos Mistérios Dolorosos", "A glória da Ressurreição", "Os Mistérios Luminosos", "As rosas oferecidas a Maria", "O Terço em família", "Arma contra o mal", "Contemplando o rosto de Cristo", "A corrente que nos liga a Deus"],
    verses: ["Jesus dizia: 'Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua'. Lucas 22:42", "O anjo lhe disse: 'Não temas, Maria, pois encontraste graça diante de Deus'. Lucas 1:30"],
    p1: [
      "O Santo Rosário não é apenas uma repetição de orações, mas uma verdadeira contemplação do rosto de Cristo através dos olhos e do coração de Maria. É a oração mais amada pela Virgem, capaz de mover o coração de Deus.",
      "Cada Ave-Maria rezada é como uma rosa oferecida a Nossa Senhora. Ao meditar os mistérios do Rosário, caminhamos lado a lado com Maria pelos eventos centrais da nossa redenção, desde a Anunciação até a Glória celeste.",
      "A Virgem Maria nos ensina que o Rosário é uma poderosa arma contra as investidas do mal. Nos momentos de tentação e angústia, o desfiar das contas nos liga diretamente ao céu, trazendo paz e livramento.",
      "A oração do Terço em família tem o poder de unir os laços e afastar as discórdias. Onde Maria entra e é reverenciada, a paz de Cristo logo se estabelece, expulsando todo o medo e ressentimento.",
      "Ao contemplarmos os mistérios dolorosos com Maria, aprendemos a amar a cruz. Nos mistérios gloriosos, cultivamos a esperança. E através dessa meditação contínua, nossa vida vai sendo transformada e purificada pela graça."
    ],
    p2: [
      "Faça o propósito de rezar o Terço, ou pelo menos um mistério dele, no dia de hoje. Se o fizer com fé e devoção, verá como a presença serena da Mãe de Deus envolverá a sua rotina.",
      "Se você estiver passando por lutas, agarre-se ao Santo Rosário. Deixe que cada dezena rezada fortaleça a sua alma e entregue nas mãos de Maria as situações que você não consegue resolver sozinho.",
      "No silêncio da sua oração hoje, reflita sobre os mistérios da vida de Jesus. Peça a Virgem Maria que abra o seu entendimento para compreender as escrituras e os desígnios do Pai para a sua vida.",
      "Consagre a sua mente a Nossa Senhora ao meditar no Santo Rosário. Peça que Ela afaste os pensamentos impuros e as inquietações, enchendo o seu interior com o amor de Cristo.",
      "Que o Terço seja a sua corrente de ligação com o céu. Hoje, ao recitar as Ave-Marias, reze não apenas pelas suas necessidades, mas interceda, unido ao Coração de Maria, pelas necessidades do mundo inteiro."
    ]
  },
  { 
    id: 9, 
    name: "Maria como intercessora", 
    days: 30,
    titles: ["A Medianeira de todas as Graças", "Pede à Mãe que o Filho atende", "A intercessão constante", "Auxílio dos Cristãos", "Advogada nossa", "A porta do céu", "Socorro nas aflições", "O olhar misericordioso", "O manto protetor", "Rogai por nós pecadores"],
    verses: ["Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.", "Por isso, ele pode salvar definitivamente aqueles que, por meio dele, se aproximam de Deus, visto que ele vive sempre para interceder por eles. Hebreus 7:25"],
    p1: [
      "A Igreja aclama Maria como a Medianeira de todas as graças. Sendo Mãe do próprio Autor da Graça, ela recebeu o poder de distribuir Seus tesouros divinos aos seus filhos com generosidade inesgotável.",
      "O ditado popular 'Pede à Mãe que o Filho atende' encontra raízes profundas na fé católica e no milagre de Caná. O coração de Jesus não resiste aos pedidos confiantes do Coração Imaculado de Sua amada Mãe.",
      "Nossa Senhora não é uma intercessora distante, mas uma Advogada que se debruça com compaixão sobre as nossas misérias. Ela não olha para o nosso pecado com julgamento, mas com o desejo ardente de nos reconduzir à graça.",
      "Como Auxílio dos Cristãos, Maria tem socorrido a Igreja nos momentos mais difíceis da história. Onde o inimigo tenta destruir, a Virgem Santíssima intervém com a sua poderosa intercessão esmagando a cabeça da serpente.",
      "A oração 'Rogai por nós pecadores, agora e na hora da nossa morte' revela a nossa dependência confiante da Virgem. Ela nos ampara na luta diária e será nossa defesa final quando fecharmos os olhos para este mundo."
    ],
    p2: [
      "Entregue nas mãos puríssimas de Maria a sua causa impossível de hoje. Tenha a ousadia da fé para confiar que ela, como a melhor das advogadas, já está trabalhando em favor da sua paz e da sua família.",
      "Volte o seu olhar para Nossa Senhora e peça que ela cubra você com o seu manto sagrado. Diante das dificuldades, sinta-se protegido e amparado por aquela que nunca desamparou um filho.",
      "Invoque a Virgem Maria nas suas lutas contra os vícios e fraquezas. A intercessão mariana é o caminho mais rápido para vencer as batalhas espirituais e retornar ao coração amoroso do Pai.",
      "No seu dia de hoje, não carregue o fardo sozinho. Divida suas preocupações com Nossa Senhora, converse com ela com a simplicidade de uma criança que confia na sua mãe para tudo.",
      "Reze pelos doentes e aflitos, invocando o olhar misericordioso de Maria. Seja você também um intercessor no mundo, unindo suas preces ao clamor eterno da Virgem pela salvação das almas."
    ]
  },
  { 
    id: 10, 
    name: "O Imaculado Coração", 
    days: 30,
    titles: ["O refúgio do Imaculado Coração", "A chama do amor divino", "A reparação ao Coração de Maria", "Total consagração", "A arca da Nova Aliança", "O triunfo do Imaculado Coração", "A morada do Espírito", "Coração que ama incondicionalmente", "Amor que cura", "A consagração de si mesmo"],
    verses: ["Eu te darei um coração novo e porei dentro de ti um espírito novo. Ezequiel 36:26", "A sua mãe guardava todas estas coisas no seu coração. Lucas 2:51"],
    p1: [
      "O Imaculado Coração de Maria é o sacrário da Santíssima Trindade e o refúgio seguro para os pecadores. Em Fátima, Nossa Senhora nos ensinou que Deus deseja estabelecer no mundo a devoção ao seu Imaculado Coração para a nossa salvação.",
      "Consagrar-se a Maria é entregar-se inteiramente a Jesus por meio de Suas mãos. O Ato de Consagração nos une intimamente à Virgem, fazendo com que ela disponha da nossa vida e orações para o Reino de Deus.",
      "Ao contemplarmos o Coração de Maria, cercado de espinhos pelos pecados da humanidade, somos chamados à reparação. Através de nossa penitência e oração, podemos consolar o coração sofredor da Mãe.",
      "No Imaculado Coração queima a chama inextinguível do amor divino. Maria amou Jesus como nenhuma outra criatura e deseja incendiar nossas almas frias com esse mesmo fogo de caridade e devoção.",
      "A promessa de Fátima ressoa com poder: 'Por fim, o meu Imaculado Coração triunfará'. Essa é a nossa garantia de que, não importa o quão obscuro o mundo pareça, a vitória de Cristo por meio de Maria já está decretada."
    ],
    p2: [
      "Hoje, renove ou faça o propósito de consagrar sua vida ao Imaculado Coração de Maria. Entregue a ela a sua família, o seu trabalho e a sua vocação, confiando que nas mãos dela você está perfeitamente seguro.",
      "Faça um pequeno ato de reparação hoje. Ofereça uma Ave-Maria com muita devoção, ou suporte uma dificuldade com paciência, com a intenção explícita de consolar o coração de Nossa Senhora.",
      "Busque refugiar-se no Coração Imaculado quando as tentações ou a tristeza tentarem dominar você. A paz de Maria é o antídoto mais perfeito contra o medo e as ansiedades do nosso tempo.",
      "Deixe que o Espírito Santo molde o seu coração à semelhança do coração de Maria. Peça a graça da pureza, da mansidão e de um amor ardente e sem reservas pela Santíssima Trindade.",
      "Caminhe hoje com a cabeça erguida e o coração cheio de esperança no Triunfo do Imaculado Coração. Aja no seu cotidiano como um verdadeiro consagrado, levando o perfume do amor de Maria a todos que cruzarem o seu caminho."
    ]
  },
  { 
    id: 11, 
    name: "Caminhar com Maria para se aproximar de Jesus", 
    days: 30,
    titles: ["A Jesus por Maria", "O caminho mais curto", "Moldados pelas mãos de Maria", "A discípula fiel", "A união dos Corações", "O amor a Cristo Eucarístico", "Formando Jesus em nós", "Nas pegadas do Mestre", "A verdadeira devoção mariana", "A Estrela da Manhã"],
    verses: ["Disse-lhe Jesus: Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai, senão por mim. João 14:6", "Eis a tua mãe! João 19:27"],
    p1: [
      "A verdadeira devoção mariana nunca é um fim em si mesma, mas é sempre focada em nos levar a Cristo. São Luís de Montfort nos ensina que Maria é o caminho mais curto, seguro e fácil para chegarmos a Jesus.",
      "A finalidade de Maria é 'formar Jesus em nós'. Assim como o Espírito Santo formou o corpo físico de Cristo no ventre da Virgem, Ele forma o Cristo espiritual na nossa alma com a colaboração ativa da mesma Mãe.",
      "O lema 'A Jesus por Maria' (Ad Jesum per Mariam) revela o segredo dos grandes santos. Amar a Maria não subtrai nada do amor a Deus; pelo contrário, quem mais amou Jesus no mundo nos ensina como amá-Lo melhor.",
      "Nossa Senhora sempre nos aponta para o Santíssimo Sacramento. Como 'Mulher Eucarística', a Virgem Maria deseja nos conduzir ao altar, para que tenhamos uma intimidade profunda com Jesus no pão da vida.",
      "Maria é a Estrela da Manhã que anuncia a chegada do Sol da Justiça. Na noite escura da fé, quando a luz de Cristo parece distante, o brilho amoroso e guia materno de Nossa Senhora ilumina a nossa travessia."
    ],
    p2: [
      "Coloque-se hoje como argila nas mãos de Nossa Senhora. Peça a ela que molde o seu caráter e as suas vontades, para que as pessoas possam ver os traços de Jesus refletidos no seu rosto e nas suas ações.",
      "Examine a sua devoção mariana: ela está o conduzindo a amar mais o Cristo Eucarístico, a Igreja e os irmãos? Peça a Maria que purifique as suas intenções e o atraia cada vez mais para o coração de Jesus.",
      "No momento da sua oração hoje, feche os olhos e imagine Maria o conduzindo pela mão até a presença de Jesus. Entregue os seus pedidos ao Filho por meio das mãos puríssimas da Mãe.",
      "Hoje, deixe-se guiar pela Estrela da Manhã. Nos momentos em que a desorientação e a dúvida tomarem conta, reze uma Salve-Rainha pedindo clareza espiritual e o conforto do Espírito Santo.",
      "Aproxime-se da Eucaristia ou faça uma comunhão espiritual acompanhado pela fé de Maria. Que a mesma reverência e amor com que Ela acolheu Jesus no ventre o inspirem a acolhê-Lo na sua própria alma."
    ]
  },
  { 
    id: 12, 
    name: "Renovação, propósito e consagração", 
    days: 35, // 365 total
    titles: ["A perseverança dos santos", "Uma nova criatura", "Entregando o futuro a Deus", "Vivendo o amor até o fim", "O propósito da caminhada", "Renovação das promessas", "A consagração total", "O selo da graça mariana", "Firmes na esperança", "O encontro definitivo com o Pai"],
    verses: ["Aquele que perseverar até o fim será salvo. Mateus 24:13", "Combati o bom combate, terminei a corrida, guardei a fé. 2 Timóteo 4:7"],
    p1: [
      "Ao longo de toda esta jornada devocional, a presença da Virgem Maria nos preparou para algo maior: a perseverança final. Não basta iniciar a caminhada cristã; é preciso permanecer fiel até o último suspiro, sustentado pela graça divina.",
      "A renovação espiritual exige que nos despojemos diariamente do homem velho para revestir-nos de Cristo. Maria intercede sem cessar para que não desanimemos diante de nossas quedas, mas sempre retornemos aos braços do Pai.",
      "A consagração verdadeira a Nossa Senhora tem como objetivo final a santidade. Fomos criados para o céu, e o grande propósito de caminhar com a Mãe de Jesus é garantir que não nos percamos nos caminhos efêmeros deste mundo.",
      "Nossa jornada com Deus é um constante recomeço. Com o auxílio materno de Maria, podemos oferecer o nosso passado à misericórdia de Cristo e confiar o nosso futuro à divina Providência com total serenidade.",
      "A fé madura e perseverante é aquela que foi provada e não faliu. Maria, a 'Estrela do Mar', continua nos guiando através das tempestades da vida até o porto seguro que é o coração de Cristo Jesus."
    ],
    p2: [
      "Renove hoje as suas promessas de fidelidade a Deus. Reze agradecendo pelos ensinamentos que recebeu de Maria e peça a ela a graça inestimável da perseverança final na fé católica.",
      "Se sentir o cansaço na caminhada espiritual, olhe para Maria coroada no céu. Que a esperança da glória eterna fortaleça a sua vontade hoje, impulsionando-o a viver o amor com mais intensidade e radicalidade.",
      "Faça um balanço da sua jornada interior. Entregue à Virgem Mãe tudo aquilo que você ainda não conseguiu mudar e celebre, com imensa gratidão, as vitórias silenciosas que o Espírito Santo realizou em sua alma.",
      "Hoje, não se preocupe com as ansiedades do amanhã. Consagre todo o seu futuro ao Imaculado Coração de Maria e tenha a coragem de viver a alegria do presente, na presença graciosa do Senhor.",
      "Termine o seu dia com um sorriso de gratidão. Caminhar com Maria e Jesus é o maior tesouro que podemos ter. Que a paz da Virgem Maria guarde o seu coração agora e para sempre. Amém."
    ]
  }
];

const PRAYERS = [
  "Virgem Maria, Mãe de Deus e nossa mãe, ensina-me a confiar nos planos do Senhor. Intercede por mim nas minhas fraquezas, para que o meu coração seja dócil e fiel como o teu. Amém.",
  "Ó Santa Mãe de Deus, protegei-me sob o vosso manto sagrado. Que o vosso olhar compassivo me cure e que as vossas mãos me conduzam em segurança para perto de Jesus Cristo. Amém.",
  "Nossa Senhora, modelo de todas as virtudes, purifica os meus sentimentos e pensamentos. Rogo a tua intercessão poderosa para que eu seja digno de alcançar as promessas de Cristo. Amém.",
  "Mãe do Perpétuo Socorro, voltai para mim os vossos olhos misericordiosos. Dai-me a força espiritual necessária para vencer as lutas deste dia e glorificar a Santíssima Trindade. Amém.",
  "Ó Maria concebida sem pecado, rogai por nós que recorremos a vós. Ilumina a minha escuridão e afasta de mim todo o mal, mantendo a minha família em paz e no amor de Cristo. Amém."
];

const CHALLENGES = [
  "Hoje, reze o Santo Terço ou uma dezena dele com profunda atenção e fé.",
  "Ofereça uma Ave-Maria pelas almas do purgatório ou por uma pessoa que o feriu.",
  "Pratique a virtude do silêncio mariano: reserve 10 minutos do seu dia sem telas para ouvir a voz de Deus.",
  "Entregue uma situação difícil nas mãos de Nossa Senhora das Graças rezando 'Maria, passa na frente'.",
  "Faça um pequeno sacrifício ou ato de caridade hoje, oferecendo como reparação ao Imaculado Coração de Maria.",
  "Reze a 'Salve Rainha' pedindo a proteção maternal de Maria para a sua família.",
  "Abra o Evangelho e leia um trecho meditando como Nossa Senhora o guardaria em seu coração.",
  "Sorria e seja paciente hoje com quem o irritar, lembrando da doçura da Virgem de Nazaré."
];

const QUESTIONS = [
  "Em qual área da minha vida eu preciso dar um 'Sim' mais confiante a Deus, a exemplo de Maria?",
  "Como eu posso fazer para ter uma vida de oração mais silenciosa e profunda, imitando Nossa Senhora?",
  "O que está faltando em mim para que eu tenha as virtudes da paciência e da humildade de Maria?",
  "Onde eu tenho depositado a minha confiança nos momentos de cruz e de dor?",
  "Estou permitindo que a Virgem Maria atue como a minha Mãe e advogada perante Jesus?",
  "O que posso aprender hoje com o olhar materno, misericordioso e dócil de Nossa Senhora?",
  "A minha devoção mariana tem me tornado uma pessoa melhor e mais próxima de Cristo na Eucaristia?"
];

let dayCount = 1;
const devotionals = [];

THEMES.forEach((theme) => {
  for (let i = 0; i < theme.days; i++) {
    // Math logic to ensure uniqueness within the block without repeating exactly
    const title = theme.titles[i % theme.titles.length];
    const verse = theme.verses[i % theme.verses.length];
    const p1 = theme.p1[i % theme.p1.length];
    
    // Offset p2 and others to avoid duplicating combinations
    const p2Offset = (i * 2 + 1) % theme.p2.length;
    const p2 = theme.p2[p2Offset];
    
    const reflection = `${p1}\n\n${p2}`;
    
    const prayer = PRAYERS[(dayCount + i) % PRAYERS.length];
    const challenge = CHALLENGES[(dayCount * 3 + i) % CHALLENGES.length];
    const question = QUESTIONS[(dayCount * 5 + i) % QUESTIONS.length];
    
    devotionals.push({
      day: dayCount,
      title: `${title} - Dia ${dayCount}`,
      verse: verse,
      reflection: reflection,
      prayer: prayer,
      challenge: challenge,
      question: question
    });
    
    dayCount++;
  }
});

const fileContent = `// Gerado automaticamente - ${devotionals.length} devocionais marianos autênticos\n\nexport const devotionalDays = ${JSON.stringify(devotionals, null, 2)};\n`;

const dir = path.resolve('src/data');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}
fs.writeFileSync(path.join(dir, 'devotionalDays.js'), fileContent, 'utf-8');

console.log(`Gerados com sucesso ${devotionals.length} devocionais de identidade Católica e Mariana!`);
