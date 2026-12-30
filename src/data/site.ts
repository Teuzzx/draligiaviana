const C = 'https://draligiaviana.my.canva.site/estetica/images/';
export const NAME = 'Dra. Lígia Viana';
export const DOCTOR = NAME;
export const RETRATO = '/images/dra-ligia-viana.jpg';
export const RETRATO_ALT =
  'Dra. Lígia Viana, biomédica esteta, com óculos de armação dourada e blazer branco.';
export const PHONE_DISPLAY = '(83) 98698-8160';
export const WA_BASE = 'https://wa.me/5583986988160';
export function wa(m: string): string { return `${WA_BASE}?text=${encodeURIComponent(m)}`; }
export const WA_AGENDAR = wa('Olá, Dra. Lígia! Gostaria de agendar uma avaliação.');
export const WA_GERAL = wa('Olá, Dra. Lígia! Gostaria de mais informações.');
export const IG_URL = 'https://www.instagram.com/dra.ligiavianaa';
export const IG_HANDLE = '@dra.ligiavianaa';
export const ADDRESS = { street: 'R. Airton Sena, 895 — Boa Vista', city: 'Picos — PI', cep: 'CEP 64600-580' };
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Clínica de Estética Lígia Viana, R. Airton Sena, 895, Picos - PI');
export const HOURS = [
  { days: 'Segunda a sexta', time: '08h às 19h' },
  { days: 'Sábado', time: '09h às 13h' },
  { days: 'Domingo', time: 'Fechado' },
];
export const NAV = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Procedimentos', href: '#especialidades' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Corpo', href: '#corpo' },
  { label: 'Contato', href: '#contato' },
];
const ask = (n: string) => wa(`Olá, Dra. Lígia! Quero saber sobre ${n}.`);
const t = (title: string, img: string, description: string) => ({ id: title, title, description, img: C + img, alt: title, cta: ask(title) });
export type Treatment = ReturnType<typeof t>;
export const TREATMENTS = [
  t('Harmonização Labial', 'cb30b670e312b5a45b2943c9bffb8ded.jpg', 'Contorno, volume e simetria dos lábios com ácido hialurônico.'),
  t('Rinomodelação', '27612547af48d7353c6d956c4e4ba1ea.jpg', 'Correção de assimetrias do nariz e melhora do perfil do rosto.'),
  t('Limpeza de Pele', '94e8191e14f0f93584005beec23e80d8.jpg', 'Indicada mensalmente para renovar a pele e ajudar a prevenir acne e envelhecimento.'),
  t('Peeling', 'b6708ae4dc94c1a67eb50d8bf604157a.jpg', 'Ácidos que estimulam a renovação celular, para manchas, melasma e rejuvenescimento.'),
];
const m = (name: string, img: string, services: string[]) => ({ id: name, name, services, img: C + img, alt: name, cta: ask(name) });
export const TEAM = [
  m('Gordura localizada', '3cf18d50063124b8b732ad468864915f.jpg', ['Enzimas', 'Contorno corporal', 'Flacidez']),
  m('Estrias', '89757cd02abf4de9664e518681569583.jpg', ['Microagulhamento', 'Estímulo de colágeno']),
  m('PEIM', '004fe78bfd4f115c01d09473aeda5a83.jpg', ['Microvasos', 'Injetável']),
];
export const TEAM_NOTE = 'A indicação de cada procedimento é feita na avaliação. Chame no WhatsApp para agendar.';
const r = (label: string, img: string, note: string) => ({ id: label, label, src: C + img, note, alt: label });
export const RESULTS = [
  r('Microagulhamento', 'b008506a1672274b3379f2747dd247f4.png', 'Estímulo de colágeno para textura, manchas, cicatrizes e linhas de expressão.'),
  r('Preenchimento de olheiras', '97fa3ae90eb083dbc2716cf429ea8294.jpg', 'Ácido hialurônico para pigmentação, profundidade e flacidez.'),
  r('Bioestimulador de colágeno', '74dc7a1e388c35ba9a5087608cd71e98.jpg', 'Sustentação dos tecidos, com efeito lifting.'),
  r('Skinbooster', '1b151eaaa866dd3f9374cd9bc7f77d07.png', 'Hidratação profunda injetável com ácido hialurônico e vitaminas.'),
  r('Fios de PDO', 'd726232e875fe9f9c87aae58a92b4361.jpg', 'Rejuvenescimento da face.'),
  r('Lipo de papada', '477e1ba6f1bff8ba9eba415ae50018b1.png', 'Enzimas que reduzem a gordura abaixo do queixo.'),
];
export const REVIEWS = [
  ['Experiência maravilhosa! Profissional extremamente atenciosa, dedicada e muito caprichosa no que faz.', 'Thais Shaira'],
  ['O atendimento foi impecável, e o ambiente é extremamente agradável, organizado e confortável.', 'Ryan Teixeira'],
  ['Atendeu todas minhas expectativas, além de dar uma renovada na autoestima.', 'Daiane Nunes'],
  ['Me passou confiança todas as vezes e com ótimos resultados sempre!', 'Avaliação no Google'],
];
export const HIGHLIGHTS = [
  {
    num: '01',
    title: 'Personalização',
    text: 'Cada caso é estudado de forma individual — do histórico às expectativas de cada paciente.',
  },
  {
    num: '02',
    title: 'Precisão',
    text: 'Cada etapa é planejada antes, com explicação clara do que será feito.',
  },
  {
    num: '03',
    title: 'Cuidado',
    text: 'Orientações antes e depois do procedimento, com acompanhamento próximo.',
  },
  {
    num: '04',
    title: 'Naturalidade',
    text: 'O resultado busca o equilíbrio entre beleza e naturalidade.',
  },
];

export const EXPERIENCE_STEPS = [
  {
    num: '01',
    title: 'Converse com a equipe',
    text: 'O primeiro contato pode ser pelo WhatsApp, sem compromisso.',
  },
  {
    num: '02',
    title: 'Avaliação',
    text: 'Conversa, exame e entendimento do seu caso.',
  },
  {
    num: '03',
    title: 'Planejamento',
    text: 'Estudo das possibilidades e definição do plano de tratamento.',
  },
  {
    num: '04',
    title: 'Tratamento',
    text: 'Execução conduzida com precisão, com acompanhamento próximo.',
  },
];

export const FAQS = [
  { q: 'Como funciona a avaliação?', a: 'É uma conversa sobre o que você quer cuidar, seu histórico e suas expectativas, seguida da análise da pele e da indicação.' },
  { q: 'Qual procedimento é indicado para mim?', a: 'Só a avaliação responde: cada pele e cada rosto pedem um cuidado diferente.' },
  { q: 'Como agendo?', a: 'Pelo WhatsApp (83) 98698-8160.' },
  { q: 'Onde fica a clínica?', a: 'R. Airton Sena, 895, Boa Vista, Picos — PI.' },
  { q: 'Quais são os horários?', a: 'Segunda a sexta, das 08h às 19h. Sábado, das 09h às 13h. Em feriados, confirme antes.' },
];
