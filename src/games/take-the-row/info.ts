import type { GameInfo } from '../types';

export const takeTheRow = {
  slug: 'take-the-row',
  name: 'Take the Row',
  bangla: 'সারি জেতা',
  players: { min: 2, max: 4 },
  kinds: ['brain', 'luck'],
  level: 'middle',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Fill the rows from 1 to 4. The last card takes the whole row.',
      rules: [
        'There is a row for each of four colors, and the 2 lies in it from the start. Everybody has three cards.',
        'On your turn, put down a 1, 3 or 4 that is still missing in the row of its color. Then you get a new card.',
        'Whoever puts down the last missing card takes the row, and a new one begins. Every color comes twice.',
        'If none of your cards fits, change one of them.',
        'Try not to leave a row with only one card missing. When all rows are taken, most rows wins.',
      ],
    },
    bn: {
      about: 'সারিতে ১ থেকে ৪ পুরো করুন। শেষ কার্ডটা যে দেয়, পুরো সারি তার।',
      rules: [
        'চার রঙের চারটা সারি, শুরু থেকেই প্রতিটায় ২ আছে। সবার হাতে তিনটা কার্ড।',
        'নিজের পালায় এমন একটা ১, ৩ বা ৪ দিন, যা তার রঙের সারিতে এখনো নেই। তারপর নতুন একটা কার্ড পাবেন।',
        'যে শেষ কার্ডটা দেয়, সারিটা তার, আর নতুন সারি শুরু হয়। প্রতিটা রং দুবার আসে।',
        'কোনো কার্ড না মিললে একটা কার্ড বদলান।',
        'খেয়াল রাখুন, যেন সারিতে একটামাত্র কার্ড বাকি রেখে না যান। সব সারি শেষ হলে যার বেশি সারি, সে জেতে।',
      ],
    },
    es: {
      name: 'Llévate la fila',
      about: 'Completa las filas del 1 al 4. La última carta se lleva la fila entera.',
      rules: [
        'Hay una fila para cada uno de los cuatro colores, y el 2 ya está puesto. Cada persona tiene tres cartas.',
        'En tu turno, pon un 1, 3 o 4 que todavía falte en la fila de su color. Después recibes otra carta.',
        'Quien pone la última carta que falta se lleva la fila, y empieza una nueva. Cada color sale dos veces.',
        'Si ninguna de tus cartas encaja, cambia una.',
        'Procura no dejar una fila a la que solo le falte una carta. Cuando no quedan filas, gana quien tiene más.',
      ],
    },
    pt: {
      name: 'Leve a fileira',
      about: 'Complete as fileiras de 1 a 4. A última carta leva a fileira inteira.',
      rules: [
        'Há uma fileira para cada uma das quatro cores, e o 2 já está lá. Cada pessoa tem três cartas.',
        'Na sua vez, ponha um 1, 3 ou 4 que ainda falta na fileira da cor dele. Depois você recebe outra carta.',
        'Quem põe a última carta que falta leva a fileira, e começa uma nova. Cada cor vem duas vezes.',
        'Se nenhuma das suas cartas servir, troque uma.',
        'Tente não deixar uma fileira com só uma carta faltando. Quando as fileiras acabam, vence quem tiver mais.',
      ],
    },
    hi: {
      name: 'कतार जीतो',
      about: 'कतारों में 1 से 4 पूरा करें। आख़िरी कार्ड पूरी कतार ले जाता है।',
      rules: [
        'चार रंगों की चार कतारें हैं, और 2 शुरू से रखा है। सबके पास तीन कार्ड हैं।',
        'अपनी बारी में ऐसा 1, 3 या 4 रखें जो उसके रंग की कतार में अभी नहीं है। फिर आपको नया कार्ड मिलता है।',
        'जो आख़िरी कार्ड रखे, कतार उसकी, और नई कतार शुरू होती है। हर रंग दो बार आता है।',
        'कोई कार्ड न बैठे तो एक बदल लें।',
        'कोशिश करें कि कतार में सिर्फ़ एक कार्ड बाक़ी न छोड़ें। सारी कतारें ख़त्म होने पर ज़्यादा कतारों वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
