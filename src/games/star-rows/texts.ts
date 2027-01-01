import type { Lang } from '@/i18n/strings';

const en = {
  intro:
    'Roll and color circle after circle. Only the last one in a row brings the star, so do not set it up for the others!',
  facts: ['2–4 players', 'Six stars to win'],
  rulesOf: {
    two: { title: 'Two dice', text: 'You choose one of the two numbers.' },
    one: { title: 'One die', text: 'Pure luck, for the youngest.' },
  },
  rollFirst: 'Roll, and color a circle in that row.',
  chooseOne: 'Which row do you take?',
  take: 'Row {n}',
  gotStar: '{name} gets the star of row {n}!',
  colors1: '{name}: row {n}.',
  end: 'All rows are full.',
  stars: { one: '{n} star', many: '{n} stars' },
  row: 'Row {n}: {done} of {all} circles colored',
  rowOf: 'Row {n}: the star belongs to {name}',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'ছক্কা চালুন আর একটার পর একটা গোল্লা রং করুন। শুধু সারির শেষটাই তারা আনে, তাই অন্যদের জন্য সাজিয়ে দেবেন না!',
    facts: ['২–৪ জন', 'জেতার জন্য ছয়টা তারা'],
    rulesOf: {
      two: { title: 'দুটো ছক্কা', text: 'দুটো সংখ্যার একটা আপনি বাছবেন।' },
      one: { title: 'একটা ছক্কা', text: 'পুরোটাই ভাগ্য, ছোটদের জন্য।' },
    },
    rollFirst: 'ছক্কা চালুন, আর সেই সারিতে একটা গোল্লা রং করুন।',
    chooseOne: 'কোন সারিটা নেবেন?',
    take: 'সারি {n}',
    gotStar: 'সারি {n}-এর তারা পেল {name}!',
    colors1: '{name}: সারি {n}।',
    end: 'সব সারি ভরে গেছে।',
    stars: { one: '{n}টা তারা', many: '{n}টা তারা' },
    row: 'সারি {n}: {all}টার মধ্যে {done}টা গোল্লা রং করা',
    rowOf: 'সারি {n}: তারাটা {name}-এর',
  },
  es: {
    intro:
      'Tira y pinta círculo tras círculo. Solo el último de una fila trae la estrella, ¡así que no se la prepares a los demás!',
    facts: ['2–4 jugadores', 'Seis estrellas en juego'],
    rulesOf: {
      two: { title: 'Dos dados', text: 'Eliges uno de los dos números.' },
      one: { title: 'Un dado', text: 'Pura suerte, para los más pequeños.' },
    },
    rollFirst: 'Tira y pinta un círculo de esa fila.',
    chooseOne: '¿Qué fila eliges?',
    take: 'Fila {n}',
    gotStar: '¡{name} se lleva la estrella de la fila {n}!',
    colors1: '{name}: fila {n}.',
    end: 'Todas las filas están llenas.',
    stars: { one: '{n} estrella', many: '{n} estrellas' },
    row: 'Fila {n}: {done} de {all} círculos pintados',
    rowOf: 'Fila {n}: la estrella es de {name}',
  },
  pt: {
    intro:
      'Jogue e pinte círculo após círculo. Só o último de cada fileira traz a estrela, então não prepare o caminho para os outros!',
    facts: ['2–4 jogadores', 'Seis estrelas em jogo'],
    rulesOf: {
      two: { title: 'Dois dados', text: 'Você escolhe um dos dois números.' },
      one: { title: 'Um dado', text: 'Pura sorte, para os menores.' },
    },
    rollFirst: 'Jogue e pinte um círculo nessa fileira.',
    chooseOne: 'Qual fileira você escolhe?',
    take: 'Fileira {n}',
    gotStar: '{name} leva a estrela da fileira {n}!',
    colors1: '{name}: fileira {n}.',
    end: 'Todas as fileiras estão cheias.',
    stars: { one: '{n} estrela', many: '{n} estrelas' },
    row: 'Fileira {n}: {done} de {all} círculos pintados',
    rowOf: 'Fileira {n}: a estrela é de {name}',
  },
  hi: {
    intro: 'पासा फेंकें और एक के बाद एक गोला रंगें। तारा सिर्फ़ कतार के आख़िरी गोले से मिलता है, इसलिए दूसरों के लिए रास्ता न बनाएँ!',
    facts: ['2–4 खिलाड़ी', 'जीतने को छह तारे'],
    rulesOf: {
      two: { title: 'दो पासे', text: 'दोनों में से एक अंक आप चुनते हैं।' },
      one: { title: 'एक पासा', text: 'सिर्फ़ क़िस्मत, सबसे छोटों के लिए।' },
    },
    rollFirst: 'पासा फेंकें और उस कतार का एक गोला रंगें।',
    chooseOne: 'कौन सी कतार लेंगे?',
    take: 'कतार {n}',
    gotStar: 'कतार {n} का तारा {name} को मिला!',
    colors1: '{name}: कतार {n}।',
    end: 'सारी कतारें भर गईं।',
    stars: { one: '{n} तारा', many: '{n} तारे' },
    row: 'कतार {n}: {all} में से {done} गोले रंगे हुए',
    rowOf: 'कतार {n}: तारा {name} का है',
  },
};
