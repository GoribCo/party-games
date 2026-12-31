import type { GameInfo } from '../types';

export const matchTheDots = {
  slug: 'match-the-dots',
  name: 'Match the Dots',
  bangla: 'মিলিয়ে দাও',
  players: { min: 1, max: 4 },
  kinds: ['fun'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'For small children: join what belongs together. Nobody loses.',
      rules: [
        'Same color: join each spot of paint with the thing in the same color. The small signs help too.',
        'Count the dots: join each number with the card that has as many dots.',
        'Copy the shape: draw the shape again, from dot to dot.',
        'Draw with a finger, or tap one and then the other. Lines may cross, and a wrong line simply goes away.',
        'With several players, everybody gets a picture in turn. When all pictures are finished, everybody has won.',
      ],
    },
    bn: {
      about: 'ছোটদের জন্য: যেটার সাথে যেটা মেলে, মেলাও। কেউ হারে না।',
      rules: [
        'একই রং: প্রতিটা রঙের সাথে একই রঙের জিনিসটা মেলাও। ছোট চিহ্নগুলোও সাহায্য করে।',
        'ফোঁটা গোনো: প্রতিটা সংখ্যার সাথে ততগুলো ফোঁটার কার্ড মেলাও।',
        'একই ছবি আঁকো: ফোঁটা থেকে ফোঁটায় দাগ টেনে ছবিটা আবার আঁকো।',
        'আঙুল দিয়ে দাগ টানো, বা একটা ছুঁয়ে তারপর অন্যটা। দাগের ওপর দাগ চলে, আর ভুল দাগ নিজেই মুছে যায়।',
        'কয়েকজন হলে পালা করে সবাই একটা করে ছবি পায়। সব ছবি শেষ হলে সবাই জেতে।',
      ],
    },
    es: {
      name: 'Une los puntos',
      about: 'Para niños pequeños: une lo que va junto. Nadie pierde.',
      rules: [
        'Mismo color: une cada mancha de pintura con la cosa del mismo color. Los signos pequeños también ayudan.',
        'Cuenta los puntos: une cada número con la tarjeta que tiene tantos puntos.',
        'Copia la figura: dibuja la figura otra vez, de punto a punto.',
        'Dibuja con el dedo, o toca uno y luego el otro. Las líneas pueden cruzarse, y una línea equivocada desaparece sola.',
        'Con varios jugadores, cada uno recibe un dibujo por turnos. Cuando todos están terminados, todos han ganado.',
      ],
    },
    pt: {
      name: 'Ligue os pontos',
      about: 'Para crianças pequenas: ligue o que combina. Ninguém perde.',
      rules: [
        'Mesma cor: ligue cada mancha de tinta à coisa da mesma cor. Os sinais pequenos também ajudam.',
        'Conte os pontos: ligue cada número ao cartão com essa quantidade de pontos.',
        'Copie a figura: desenhe a figura de novo, de ponto a ponto.',
        'Desenhe com o dedo, ou toque em um e depois no outro. As linhas podem se cruzar, e uma linha errada some sozinha.',
        'Com vários jogadores, cada um recebe um desenho por vez. Quando todos estiverem prontos, todos venceram.',
      ],
    },
    hi: {
      name: 'मिलाओ बिंदु',
      about: 'छोटे बच्चों के लिए: जो साथ जाता है, उसे जोड़ो। कोई नहीं हारता।',
      rules: [
        'एक जैसा रंग: हर रंग को उसी रंग की चीज़ से जोड़ो। छोटे निशान भी मदद करते हैं।',
        'बिंदु गिनो: हर अंक को उतने ही बिंदुओं वाले कार्ड से जोड़ो।',
        'वैसा ही बनाओ: बिंदु से बिंदु तक लकीर खींचकर आकृति फिर से बनाओ।',
        'उँगली से खींचो, या एक को छूकर फिर दूसरे को। लकीरें एक-दूसरे को काट सकती हैं, और ग़लत लकीर अपने आप हट जाती है।',
        'कई खिलाड़ी हों, तो हर किसी को बारी-बारी से एक तस्वीर मिलती है। सारी तस्वीरें पूरी हों, तो सब जीते।',
      ],
    },
  },
} as const satisfies GameInfo;
