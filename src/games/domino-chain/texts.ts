import type { Lang } from '@/i18n/strings';

const en = {
  intro:
    'Roll two dice, and they become a domino. Does it fit the end of your chain? Then add it, and be the first with a full chain!',
  facts: ['2–4 players', 'Two tries each turn'],
  lengthTitle: 'Dominoes in a chain',
  need: 'One of the dice must be a {n}.',
  fits: 'It fits!',
  noFit: 'No match.',
  again: 'One more try!',
  full: 'The chain is full!',
  has: '{n} of {all} dominoes',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'দুটো ছক্কা চালুন, আর সেটাই একটা ডমিনো। শিকলের শেষে মেলে? তাহলে জুড়ে দিন, আর সবার আগে শিকল পুরো করুন!',
    facts: ['২–৪ জন', 'প্রতি পালায় দুবার চেষ্টা'],
    lengthTitle: 'শিকলে কয়টা ডমিনো',
    need: 'একটা ছক্কায় {n} লাগবে।',
    fits: 'মিলে গেছে!',
    noFit: 'মিলল না।',
    again: 'আরেকবার!',
    full: 'শিকল পুরো!',
    has: '{all}টার মধ্যে {n}টা ডমিনো',
  },
  es: {
    intro:
      'Tira dos dados y tendrás un dominó. ¿Encaja al final de tu cadena? Añádelo y completa tu cadena antes que nadie.',
    facts: ['2–4 jugadores', 'Dos intentos por turno'],
    lengthTitle: 'Fichas en la cadena',
    need: 'Uno de los dados tiene que ser un {n}.',
    fits: '¡Encaja!',
    noFit: 'No encaja.',
    again: '¡Otro intento!',
    full: '¡La cadena está completa!',
    has: '{n} de {all} fichas',
  },
  pt: {
    intro:
      'Jogue dois dados e eles viram um dominó. Encaixa no fim da sua corrente? Então junte, e complete a corrente primeiro!',
    facts: ['2–4 jogadores', 'Duas tentativas por vez'],
    lengthTitle: 'Peças na corrente',
    need: 'Um dos dados precisa ser {n}.',
    fits: 'Encaixou!',
    noFit: 'Não encaixa.',
    again: 'Mais uma tentativa!',
    full: 'A corrente está completa!',
    has: '{n} de {all} peças',
  },
  hi: {
    intro: 'दो पासे फेंकें, और वे एक डोमिनो बन जाते हैं। क्या वह आपकी कड़ी के सिरे से मिलता है? तो जोड़ें और सबसे पहले कड़ी पूरी करें!',
    facts: ['2–4 खिलाड़ी', 'हर बारी में दो मौक़े'],
    lengthTitle: 'कड़ी में कितने डोमिनो',
    need: 'एक पासे पर {n} चाहिए।',
    fits: 'मिल गया!',
    noFit: 'नहीं मिला।',
    again: 'एक और मौक़ा!',
    full: 'कड़ी पूरी!',
    has: '{all} में से {n} डोमिनो',
  },
};
