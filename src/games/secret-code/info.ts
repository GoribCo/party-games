import type { GameInfo } from '../types';

export const secretCode = {
  slug: 'secret-code',
  name: 'Secret Code',
  bangla: 'গোপন কোড',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'One safe, one code. Draw cards and lay all its digits before the others!',
      rules: [
        'Everybody sees the code of the safe. No digit comes twice.',
        'On your turn, draw a card. If its digit is in the code, it is laid in its place. Otherwise it goes away.',
        'Each player has ten cards of their own, 0 to 9, so nobody has to wait for ever.',
        'The first with the whole code opens the safe. The round is played to the end, so several people can win together.',
      ],
    },
    bn: {
      about: 'একটা সিন্দুক, একটা কোড। কার্ড তুলুন, আর সবার আগে সব অঙ্ক বসান!',
      rules: [
        'সিন্দুকের কোড সবাই দেখতে পায়। কোনো অঙ্ক দুবার আসে না।',
        'নিজের পালায় একটা কার্ড তুলুন। অঙ্কটা কোডে থাকলে নিজের জায়গায় বসে, না থাকলে বাদ।',
        'প্রত্যেকের নিজের দশটা কার্ড আছে, ০ থেকে ৯, তাই কাউকে অনন্তকাল অপেক্ষা করতে হয় না।',
        'যার কোড আগে পুরো হয়, সে সিন্দুক খোলে। রাউন্ড শেষ পর্যন্ত খেলা হয়, তাই কয়েকজন একসঙ্গেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Código secreto',
      about: 'Una caja fuerte, un código. ¡Saca cartas y coloca todas sus cifras antes que los demás!',
      rules: [
        'Todos ven el código de la caja fuerte. Ninguna cifra se repite.',
        'En tu turno, saca una carta. Si su cifra está en el código, se coloca en su sitio. Si no, se descarta.',
        'Cada jugador tiene sus propias diez cartas, del 0 al 9, así que nadie espera para siempre.',
        'Quien completa antes el código abre la caja. La ronda se juega hasta el final, así que pueden ganar varios a la vez.',
      ],
    },
    pt: {
      name: 'Código secreto',
      about: 'Um cofre, um código. Tire cartas e coloque todos os algarismos antes dos outros!',
      rules: [
        'Todos veem o código do cofre. Nenhum algarismo se repete.',
        'Na sua vez, tire uma carta. Se o algarismo está no código, ela vai para o lugar dele. Se não, é descartada.',
        'Cada jogador tem dez cartas próprias, de 0 a 9, então ninguém espera para sempre.',
        'Quem completa o código primeiro abre o cofre. A rodada vai até o fim, então várias pessoas podem vencer juntas.',
      ],
    },
    hi: {
      name: 'गुप्त कोड',
      about: 'एक तिजोरी, एक कोड। पत्ते खींचें और सबसे पहले सारे अंक रखें!',
      rules: [
        'तिजोरी का कोड सबको दिखता है। कोई अंक दो बार नहीं आता।',
        'अपनी बारी में एक पत्ता खींचें। उसका अंक कोड में हो तो वह अपनी जगह रखा जाता है, नहीं तो हट जाता है।',
        'हर खिलाड़ी के पास अपने दस पत्ते हैं, 0 से 9, इसलिए किसी को हमेशा इंतज़ार नहीं करना पड़ता।',
        'जिसका कोड पहले पूरा हो, वह तिजोरी खोलता है। राउंड पूरा खेला जाता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
