import type { GameInfo } from '../types';

export const colorNumbers = {
  slug: 'color-numbers',
  name: 'Color Numbers',
  bangla: 'রঙিন সংখ্যা',
  players: { min: 2, max: 4 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Cross out the numbers in your colors, or bring every card to its place.',
      rules: [
        'Two colors: each of two players has two colors with a row of numbers. Draw a card: whoever has its color crosses out its number.',
        'Who crosses out both colors first, wins.',
        'Every card to its place: everybody has twenty face-down cards, 1 to 5 in four colors. Turn one over and put it at its place, in its color and beside its number.',
        'Then go on with the card that lay there. If a card belongs where your turn began, the next player goes on.',
        'The first with every card at its place wins. The round is always finished, so several players can win together.',
        'Every color has a sign too: circle, triangle, square and diamond.',
      ],
    },
    bn: {
      about: 'নিজের রঙের সংখ্যাগুলো কাটুন, অথবা প্রতিটা কার্ড তার জায়গায় রাখুন।',
      rules: [
        'দুই রং: দুজনের প্রত্যেকের দুটো রং, আর তাতে এক সারি সংখ্যা। কার্ড তুলুন: যার রং, তার সংখ্যা কাটা যায়।',
        'যে আগে দুটো রংই কেটে ফেলে, সে জেতে।',
        'প্রতিটা কার্ড নিজের ঘরে: সবার বিশটা উল্টানো কার্ড, চার রঙে ১ থেকে ৫। একটা উল্টান, আর তার রং আর সংখ্যার জায়গায় রাখুন।',
        'তারপর সেখানে যে কার্ড ছিল সেটা নিয়ে এগিয়ে যান। কোনো কার্ড যদি পালা শুরুর জায়গাতেই বসে, তখন পরের জনের পালা।',
        'যার সব কার্ড আগে নিজের জায়গায়, সে জেতে। রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
        'প্রতিটা রঙের একটা চিহ্নও আছে: গোল, ত্রিভুজ, চারকোনা আর রুইতন।',
      ],
    },
    es: {
      name: 'Números de colores',
      about: 'Tacha los números de tus colores o lleva cada carta a su sitio.',
      rules: [
        'Dos colores: cada uno de los dos jugadores tiene dos colores con una fila de números. Roba una carta: quien tiene su color tacha su número.',
        'Gana quien tacha antes sus dos colores.',
        'Cada carta a su sitio: cada persona tiene veinte cartas boca abajo, del 1 al 5 en cuatro colores. Da la vuelta a una y ponla en su sitio, según su color y su número.',
        'Después sigue con la carta que estaba allí. Si una carta va donde empezó tu turno, le toca a la siguiente persona.',
        'Gana quien tiene antes todas las cartas en su sitio. La ronda siempre se termina, así que pueden ganar varios juntos.',
        'Cada color tiene también un signo: círculo, triángulo, cuadrado y rombo.',
      ],
    },
    pt: {
      name: 'Números coloridos',
      about: 'Risque os números das suas cores ou leve cada carta ao lugar dela.',
      rules: [
        'Duas cores: cada um dos dois jogadores tem duas cores com uma fila de números. Compre uma carta: quem tem a cor dela risca o número.',
        'Vence quem riscar as duas cores primeiro.',
        'Cada carta no seu lugar: cada pessoa tem vinte cartas viradas para baixo, de 1 a 5 em quatro cores. Vire uma e ponha no lugar dela, pela cor e pelo número.',
        'Depois continue com a carta que estava ali. Se uma carta fica onde a sua vez começou, é a vez da próxima pessoa.',
        'Vence quem tiver primeiro todas as cartas no lugar. A rodada sempre termina, então vários podem vencer juntos.',
        'Cada cor também tem um sinal: círculo, triângulo, quadrado e losango.',
      ],
    },
    hi: {
      name: 'रंगीन अंक',
      about: 'अपने रंगों के अंक काटें, या हर कार्ड को उसकी जगह पहुँचाएँ।',
      rules: [
        'दो रंग: दोनों खिलाड़ियों के पास दो-दो रंग हैं, हर रंग में अंकों की एक कतार। कार्ड निकालें: जिसका रंग हो, उसका अंक कटता है।',
        'जो पहले अपने दोनों रंग काट ले, वह जीतता है।',
        'हर कार्ड अपनी जगह: सबके पास बीस उल्टे कार्ड हैं, चार रंगों में 1 से 5। एक पलटें और उसे उसके रंग और अंक की जगह रखें।',
        'फिर वहाँ जो कार्ड था उसे लेकर आगे बढ़ें। अगर कोई कार्ड वहीं का हो जहाँ से बारी शुरू हुई थी, तो अगले खिलाड़ी की बारी।',
        'जिसके सारे कार्ड पहले अपनी जगह पहुँचें, वह जीतता है। राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
        'हर रंग का एक चिह्न भी है: गोला, तिकोना, चौकोर और ईंट।',
      ],
    },
  },
} as const satisfies GameInfo;
