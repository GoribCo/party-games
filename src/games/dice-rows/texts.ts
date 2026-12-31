import type { Lang } from '@/i18n/strings';

const en = {
  intro: 'The die gives the column, and your mark takes the next free square. Every three in a row is a point!',
  facts: ['2–4 players', '2 ways to play'],
  rulesOf: {
    three: { title: 'Three in a row', text: 'Three of your own marks in a row are a point.' },
    pattern: { title: 'Round, square, round', text: 'Choose your sign too. Whoever finishes round–square–round gets the point.' },
  },
  start: 'Roll the die: it gives the column.',
  placed: '{name} took a square in column {n}.',
  choose: 'Column {n}: round or square?',
  scored: { one: 'In a row! {n} point for {name}.', many: 'In a row! {n} points for {name}.' },
  signs: { round: 'Round', square: 'Square' },
  board: 'Board, {n} of {all} squares filled',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'ছক্কা বলে কোন সারি, আর আপনার চিহ্ন বসে তার পরের খালি ঘরে। পরপর তিনটা মিললেই এক পয়েন্ট!',
    facts: ['২–৪ জন', '২ রকম নিয়ম'],
    rulesOf: {
      three: { title: 'পরপর তিনটা', text: 'নিজের তিনটা চিহ্ন পরপর মিললে এক পয়েন্ট।' },
      pattern: { title: 'গোল, চারকোনা, গোল', text: 'চিহ্নও নিজে বেছে নিন। যে গোল–চারকোনা–গোল শেষ করে, পয়েন্ট তার।' },
    },
    start: 'ছক্কা চালুন: সেটাই বলবে কোন সারি।',
    placed: '{name} {n} নম্বর সারিতে একটা ঘর নিয়েছে।',
    choose: 'সারি {n}: গোল না চারকোনা?',
    scored: { one: 'মিলে গেছে! {name} পেল {n} পয়েন্ট।', many: 'মিলে গেছে! {name} পেল {n} পয়েন্ট।' },
    signs: { round: 'গোল', square: 'চারকোনা' },
    board: 'বোর্ড, {all}টার মধ্যে {n}টা ঘর ভরা',
  },
  es: {
    intro: 'El dado da la columna y tu marca ocupa la siguiente casilla libre. ¡Cada tres en raya vale un punto!',
    facts: ['2–4 jugadores', '2 formas de jugar'],
    rulesOf: {
      three: { title: 'Tres en raya', text: 'Tres marcas tuyas seguidas valen un punto.' },
      pattern: { title: 'Círculo, cuadrado, círculo', text: 'Elige también el signo. Quien completa círculo–cuadrado–círculo se lleva el punto.' },
    },
    start: 'Tira el dado: él da la columna.',
    placed: '{name} ocupa una casilla en la columna {n}.',
    choose: 'Columna {n}: ¿círculo o cuadrado?',
    scored: { one: '¡En raya! {n} punto para {name}.', many: '¡En raya! {n} puntos para {name}.' },
    signs: { round: 'Círculo', square: 'Cuadrado' },
    board: 'Tablero, {n} de {all} casillas ocupadas',
  },
  pt: {
    intro: 'O dado dá a coluna, e sua marca ocupa a próxima casa livre. Cada três seguidas valem um ponto!',
    facts: ['2–4 jogadores', '2 modos de jogar'],
    rulesOf: {
      three: { title: 'Três seguidas', text: 'Três marcas suas seguidas valem um ponto.' },
      pattern: { title: 'Círculo, quadrado, círculo', text: 'Escolha também o sinal. Quem completa círculo–quadrado–círculo ganha o ponto.' },
    },
    start: 'Jogue o dado: ele dá a coluna.',
    placed: '{name} ocupou uma casa na coluna {n}.',
    choose: 'Coluna {n}: círculo ou quadrado?',
    scored: { one: 'Seguidas! {n} ponto para {name}.', many: 'Seguidas! {n} pontos para {name}.' },
    signs: { round: 'Círculo', square: 'Quadrado' },
    board: 'Tabuleiro, {n} de {all} casas ocupadas',
  },
  hi: {
    intro: 'पासा कॉलम बताता है, और आपका निशान अगले ख़ाली खाने में जाता है। लगातार तीन का एक अंक!',
    facts: ['2–4 खिलाड़ी', 'खेलने के 2 तरीके'],
    rulesOf: {
      three: { title: 'लगातार तीन', text: 'अपने तीन निशान लगातार हों, तो एक अंक।' },
      pattern: { title: 'गोल, चौकोर, गोल', text: 'निशान भी आप चुनें। जो गोल–चौकोर–गोल पूरा करे, अंक उसका।' },
    },
    start: 'पासा फेंकें: वही कॉलम बताएगा।',
    placed: '{name} ने कॉलम {n} में एक खाना लिया।',
    choose: 'कॉलम {n}: गोल या चौकोर?',
    scored: { one: 'लगातार तीन! {name} को {n} अंक।', many: 'लगातार तीन! {name} को {n} अंक।' },
    signs: { round: 'गोल', square: 'चौकोर' },
    board: 'बोर्ड, {all} में से {n} खाने भरे',
  },
};
