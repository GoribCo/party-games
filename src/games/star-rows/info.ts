import type { GameInfo } from '../types';

export const starRows = {
  slug: 'star-rows',
  name: 'Star Rows',
  bangla: 'তারার সারি',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Six rows and six stars. Color the last circle of a row and its star is yours!',
      rules: [
        'Everybody plays on the same six rows, one for each number of the die. Some rows are longer than others.',
        'Roll, and color the next circle in the row of your number.',
        'With two dice you choose one of the two numbers.',
        'Whoever colors the last circle of a row gets its star. The dice do not show full rows any more.',
        'When all rows are full, most stars wins.',
      ],
    },
    bn: {
      about: 'ছয়টা সারি, ছয়টা তারা। সারির শেষ গোল্লা যে রং করে, তারাটা তার!',
      rules: [
        'সবাই একই ছয়টা সারিতে খেলে, ছক্কার প্রতিটা সংখ্যার জন্য একটা। কোনো সারি লম্বা, কোনোটা ছোট।',
        'ছক্কা চালুন, আর নিজের সংখ্যার সারিতে পরের গোল্লাটা রং করুন।',
        'দুটো ছক্কা হলে দুটোর একটা সংখ্যা বেছে নিন।',
        'সারির শেষ গোল্লা যে রং করে, তারা সে পায়। ভরা সারির সংখ্যা ছক্কায় আর ওঠে না।',
        'সব সারি ভরে গেলে, যার তারা বেশি সে জেতে।',
      ],
    },
    es: {
      name: 'Filas con estrella',
      about: 'Seis filas y seis estrellas. ¡Pinta el último círculo de una fila y su estrella es tuya!',
      rules: [
        'Todos juegan en las mismas seis filas, una por cada número del dado. Unas son más largas que otras.',
        'Tira y pinta el siguiente círculo de la fila de tu número.',
        'Con dos dados eliges uno de los dos números.',
        'Quien pinta el último círculo de una fila se lleva la estrella. Los dados ya no muestran las filas llenas.',
        'Cuando todas las filas están llenas, gana quien tenga más estrellas.',
      ],
    },
    pt: {
      name: 'Fileiras de estrelas',
      about: 'Seis fileiras e seis estrelas. Pinte o último círculo de uma fileira e a estrela é sua!',
      rules: [
        'Todos jogam nas mesmas seis fileiras, uma para cada número do dado. Algumas são mais longas que outras.',
        'Jogue e pinte o próximo círculo na fileira do seu número.',
        'Com dois dados você escolhe um dos dois números.',
        'Quem pinta o último círculo de uma fileira leva a estrela. Os dados não mostram mais as fileiras cheias.',
        'Quando todas as fileiras estão cheias, ganha quem tem mais estrelas.',
      ],
    },
    hi: {
      name: 'तारों की कतारें',
      about: 'छह कतारें, छह तारे। कतार का आख़िरी गोला जो रंगे, तारा उसका!',
      rules: [
        'सब एक ही छह कतारों पर खेलते हैं, पासे के हर अंक की एक कतार। कुछ कतारें लंबी हैं, कुछ छोटी।',
        'पासा फेंकें और अपने अंक की कतार का अगला गोला रंगें।',
        'दो पासे हों तो दोनों में से एक अंक चुनें।',
        'कतार का आख़िरी गोला रंगने वाले को तारा मिलता है। भरी कतारों के अंक पासे पर फिर नहीं आते।',
        'सब कतारें भर जाएँ, तो ज़्यादा तारों वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
