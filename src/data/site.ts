/**
 * Todo o conteúdo do site fica neste arquivo.
 * Para trocar texto, valor, foto ou vídeo, edite aqui: os componentes só leem estes dados.
 * Itens marcados com TODO(cliente) esperam confirmação ou material do Styverson.
 */

// TODO(cliente/Lincoln): confirmar o número. O link do catálogo do cliente (wa.me/c/559584283208)
// usa 12 dígitos, sem o 9 extra. Testar no celular antes de publicar.
export const WHATSAPP_NUMBER = "559584283208";

// TODO(cliente): confirmar a grafia. Perfil e criativos usam "Ocultum"; o catálogo do WhatsApp assina "Occultum".
export const BRAND = {
  name: "Andreazza Ocultum",
  person: "Styverson Andreazza",
  tagline: "Ancestralidade, força e direcionamento espiritual.",
  kicker: "O universo fala, só precisa de alguém para ouvir",
  headline: "Oráculos, magias e rituais",
  intro:
    "Atendimento espiritual individual e sigiloso, presencial em Boa Vista (RR) e online, sempre com agendamento.",
  location: "Boa Vista, RR",
};

export const SOCIAL = {
  instagram: { label: "@styverss", url: "https://www.instagram.com/styverss" },
  tiktok: { label: "@styverss", url: "https://www.tiktok.com/@styverss" },
};

export const ABOUT = {
  title: "Quem sou eu",
  paragraphs: [
    "Sou Styverson Andreazza, tenho 21 anos e sete anos de caminho como oraculista, magista, tarólogo, cartomante e zelador espiritual.",
    "Sou dofono de Oxóssi, iniciado para Oxóssi, filho de Rosa Negra e Maria Padilha, e trabalho também com a espiritualidade da Cigana Esmeralda.",
    "Meu trabalho se apoia no ocultismo, na ética e no sigilo absoluto.",
  ],
  // TODO(cliente): história pessoal e como funciona a consulta (ainda não enviados).
};

export type Oracle = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const ORACLES: Oracle[] = [
  { id: "previsao-7", name: "Previsão, 7 cartas", description: "Como será a sua semana.", price: 100 },
  { id: "previsao-21", name: "Previsão, 21 cartas", description: "Como será o seu mês.", price: 300 },
  {
    id: "previsao-completa",
    name: "Previsão, jogo completo",
    description: "Início, meio e fim de ano, detalhando cada mês.",
    price: 500,
  },
  {
    id: "exu",
    name: "Oráculo de Exu",
    description:
      "Búzios africanos: 7 perguntas objetivas sobre a vida em geral, conselhos gerais, perguntas avulsas e direcionamento completo.",
    price: 177,
  },
  {
    id: "tarot-negro",
    name: "Oráculo do Tarot Negro",
    description:
      "Vida antepassada: mensagens de pessoas que não estão mais entre nós. Baralho de 21 cartas e 7 jogos de 3 cartas, com direcionamento espiritual.",
    price: 277,
  },
  {
    id: "cigana-esmeralda",
    name: "Oráculos da Cigana Esmeralda",
    description: "Jogo com cartas ciganas, para conselhos e decisões em momentos confusos.",
    price: 250,
  },
  {
    id: "dadomancia",
    name: "Oráculo de Dadomancia",
    description:
      "Jogo de dados para situações complicadas, na linha da malandragem. Conversa com a entidade (malandro ou malandra) e recado dos guias.",
    price: 270,
  },
  {
    id: "completo",
    name: "Oráculo Completo",
    description:
      "Vida amorosa, espiritual, pessoal, profissional e financeira. Conselho da Cigana Esmeralda, jogo de Exu com 7 perguntas, visão de trabalhos e caminhos, conselho geral e PDF personalizado digital.",
    price: 400,
  },
];
// TODO(cliente): Tarot e Baralho Cigano não aparecem nos criativos; Búzios de Exu ainda sem descrição e valor.

export const FEES: { label: string; value: string }[] = [
  { label: "Atendimento urgente", value: "R$ 377" },
  { label: "Atendimento presencial", value: "R$ 100" },
  { label: "Atendimento por chamada de vídeo", value: "R$ 50" },
  { label: "Reagendamento do atendimento", value: "R$ 77" },
  { label: "Mais 30 minutos de atendimento", value: "R$ 57" },
  { label: "Pergunta acrescentada fora do pacote", value: "R$ 37 cada" },
  { label: "PDF personalizado com a consulta", value: "R$ 50" },
];
// TODO(cliente): texto das condições de atendimento (cancelamento, atraso, pagamento) e o que conta como urgente.

export type Work = {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Modalidades citadas no texto do cliente, quando existem. */
  variants?: string[];
};

// TODO(cliente): trocar pelas descrições completas do catálogo do WhatsApp, como ele escreveu.
export const WORKS: Work[] = [
  {
    id: "amarracao-santo-antonio",
    name: "Amarração Amorosa de Santo Antônio",
    description:
      "Ritual na tradição de Santo Antônio, voltado à reconciliação e à reaproximação amorosa. Primeiras movimentações esperadas entre 7 e 14 dias, sem garantia de prazo ou resultado.",
    price: 3900,
  },
  {
    id: "dominacao-espiritual",
    name: "Dominação Espiritual",
    description: "Atua sobre resistências, comportamentos, pensamentos e padrões energéticos.",
    price: 1400,
    variants: ["Amorosa", "Sexual", "Espiritual", "Dos pensamentos", "De atitudes", "Emocional", "Profissional"],
  },
  {
    id: "vira-pensamento",
    name: "Vira Pensamento",
    description:
      "Direciona pensamentos e muda a perspectiva diante de uma situação. Sem garantia de mudança na vontade de terceiros.",
    price: 1350,
    variants: ["Amoroso", "Financeiro", "Espiritual", "Sexual"],
  },
  {
    id: "adocamento-espiritual",
    name: "Adoçamento Espiritual",
    description: "Suaviza sentimentos e relações. Os resultados variam conforme cada caso.",
    price: 950,
    variants: ["Amoroso", "Familiar", "Profissional", "Autoadoçamento", "De situações"],
  },
  {
    id: "coracao-manso",
    name: "Coração Manso",
    description:
      "Trabalho espiritual voltado à suavização dos sentimentos e ao equilíbrio emocional, indicado especialmente para pessoas que apresentam irritabilidade, impaciência e orgulho excessivo e acabam descontando suas frustrações dentro do relacionamento e do ambiente familiar. O ritual busca despertar a humildade, a tranquilidade, a compreensão e o carinho, favorecendo uma convivência mais harmoniosa, com menos conflitos e mais diálogo dentro de casa. Cada pessoa responde de maneira diferente ao processo espiritual.",
    price: 750,
  },
];

export const WORKS_NOTE =
  "Todos os trabalhos são realizados de forma individual, personalizada e sigilosa, com acompanhamento espiritual.";

export type Photo = { src: string; alt: string };
export type Clip = { id: string; src: string; poster: string };

export const PHOTOS: Photo[] = [
  { src: "/fotos/IMG_5109.jpg", alt: "Altar de ritual com velas vermelhas, frutas, pétalas e garrafas" },
  { src: "/fotos/IMG_5108.jpg", alt: "Altar em formato de coração com velas, pipoca e pétalas de rosa" },
  { src: "/fotos/IMG_5117.jpg", alt: "Altar com folhas metálicas vermelhas, frutas e velas" },
  { src: "/fotos/IMG_5106.jpg", alt: "Altar com velas acesas, frutas e imagem de santo" },
];

export const CLIPS: Clip[] = [
  { id: "IMG_1153", src: "/videos/IMG_1153.mp4", poster: "/posters/IMG_1153.jpg" },
  { id: "IMG_1173", src: "/videos/IMG_1173.mp4", poster: "/posters/IMG_1173.jpg" },
  { id: "IMG_3917", src: "/videos/IMG_3917.mp4", poster: "/posters/IMG_3917.jpg" },
  { id: "IMG_5090", src: "/videos/IMG_5090.mp4", poster: "/posters/IMG_5090.jpg" },
  { id: "IMG_5095", src: "/videos/IMG_5095.mp4", poster: "/posters/IMG_5095.jpg" },
  { id: "IMG_5007", src: "/videos/IMG_5007.mp4", poster: "/posters/IMG_5007.jpg" },
  { id: "IMG_4998", src: "/videos/IMG_4998.mp4", poster: "/posters/IMG_4998.jpg" },
  { id: "IMG_3918", src: "/videos/IMG_3918.mp4", poster: "/posters/IMG_3918.jpg" },
  { id: "IMG_3920", src: "/videos/IMG_3920.mp4", poster: "/posters/IMG_3920.jpg" },
];

export type GalleryItem = {
  id: string;
  type: "photo" | "video";
  src: string;
  /** Presente apenas em vídeos. */
  poster?: string;
  alt: string;
  // TODO(cliente): legendas reais para cada item da galeria
  label: string;
};

// Ordem: fotos de altar → vídeos sem animais → vídeos com animais (anteriormente "sensitive").
export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "foto-5109", type: "photo", src: "/fotos/IMG_5109.jpg", alt: "Altar de ritual com velas vermelhas, frutas, pétalas e garrafas", label: "Altar" },
  { id: "foto-5108", type: "photo", src: "/fotos/IMG_5108.jpg", alt: "Altar em formato de coração com velas, pipoca e pétalas de rosa", label: "Altar" },
  { id: "foto-5117", type: "photo", src: "/fotos/IMG_5117.jpg", alt: "Altar com folhas metálicas vermelhas, frutas e velas", label: "Altar" },
  { id: "foto-5106", type: "photo", src: "/fotos/IMG_5106.jpg", alt: "Altar com velas acesas, frutas e imagem de santo", label: "Altar" },
  { id: "vid-1153", type: "video", src: "/videos/IMG_1153.mp4", poster: "/posters/IMG_1153.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-1173", type: "video", src: "/videos/IMG_1173.mp4", poster: "/posters/IMG_1173.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-3917", type: "video", src: "/videos/IMG_3917.mp4", poster: "/posters/IMG_3917.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-5090", type: "video", src: "/videos/IMG_5090.mp4", poster: "/posters/IMG_5090.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-5095", type: "video", src: "/videos/IMG_5095.mp4", poster: "/posters/IMG_5095.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-5007", type: "video", src: "/videos/IMG_5007.mp4", poster: "/posters/IMG_5007.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-4998", type: "video", src: "/videos/IMG_4998.mp4", poster: "/posters/IMG_4998.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-3918", type: "video", src: "/videos/IMG_3918.mp4", poster: "/posters/IMG_3918.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
  { id: "vid-3920", type: "video", src: "/videos/IMG_3920.mp4", poster: "/posters/IMG_3920.jpg", alt: "Vídeo de ritual", label: "Ritual em vídeo" },
];

export type Testimonial = { id: string; text: string; signature: string };

/**
 * Depoimentos: a seção só aparece quando esta lista tem itens.
 * Cada relato precisa de autorização escrita do consulente, sem nome, foto ou número.
 * TODO(Lincoln): definir o formato dos cartões.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const NOTICE =
  "Serviço de caráter espiritual. Não substitui acompanhamento médico, psicológico ou jurídico.";
