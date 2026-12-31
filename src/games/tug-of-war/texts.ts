import type { Lang } from '@/i18n/strings';

const en = {
  intro: 'One candy lies in the middle of the road, and both of you want it. Roll the die and pull it to your end!',
  facts: ['2 players', 'One candy'],
  roadTitle: 'Steps to each end',
  begin: 'Roll the die and pull the candy toward you.',
  pulled: '{name} pulls {n}.',
  got: 'The candy has arrived!',
  stepsLeft: { one: '{n} step to go', many: '{n} steps to go' },
  road: 'The candy is {n} steps from {a} and {m} steps from {b}',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'রাস্তার মাঝখানে একটা লজেন্স, আর দুজনেরই সেটা চাই। ছক্কা চালুন, আর নিজের দিকে টানুন!',
    facts: ['২ জন', 'একটাই লজেন্স'],
    roadTitle: 'দুই মাথা পর্যন্ত কয় ধাপ',
    begin: 'ছক্কা চালুন, আর লজেন্স নিজের দিকে টানুন।',
    pulled: '{name} {n} ধাপ টানল।',
    got: 'লজেন্স পৌঁছে গেছে!',
    stepsLeft: { one: 'আর {n} ধাপ', many: 'আর {n} ধাপ' },
    road: 'লজেন্স {a} থেকে {n} ধাপ দূরে, আর {b} থেকে {m} ধাপ দূরে',
  },
  es: {
    intro: 'Hay un caramelo en medio del camino y los dos lo queréis. ¡Tira el dado y llévalo a tu lado!',
    facts: ['2 jugadores', 'Un solo caramelo'],
    roadTitle: 'Pasos hasta cada extremo',
    begin: 'Tira el dado y acerca el caramelo.',
    pulled: '{name} tira {n}.',
    got: '¡El caramelo ha llegado!',
    stepsLeft: { one: 'Falta {n} paso', many: 'Faltan {n} pasos' },
    road: 'El caramelo está a {n} pasos de {a} y a {m} pasos de {b}',
  },
  pt: {
    intro: 'Há uma bala no meio do caminho, e os dois querem. Jogue o dado e puxe para o seu lado!',
    facts: ['2 jogadores', 'Uma só bala'],
    roadTitle: 'Passos até cada ponta',
    begin: 'Jogue o dado e puxe a bala para você.',
    pulled: '{name} puxa {n}.',
    got: 'A bala chegou!',
    stepsLeft: { one: 'Falta {n} passo', many: 'Faltam {n} passos' },
    road: 'A bala está a {n} passos de {a} e a {m} passos de {b}',
  },
  hi: {
    intro: 'रास्ते के बीच में एक टॉफ़ी है, और दोनों को वही चाहिए। पासा फेंकें और उसे अपनी ओर खींचें!',
    facts: ['2 खिलाड़ी', 'एक ही टॉफ़ी'],
    roadTitle: 'हर सिरे तक क़दम',
    begin: 'पासा फेंकें और टॉफ़ी अपनी ओर खींचें।',
    pulled: '{name} ने {n} क़दम खींचा।',
    got: 'टॉफ़ी पहुँच गई!',
    stepsLeft: { one: '{n} क़दम बाक़ी', many: '{n} क़दम बाक़ी' },
    road: 'टॉफ़ी {a} से {n} क़दम और {b} से {m} क़दम दूर है',
  },
};
