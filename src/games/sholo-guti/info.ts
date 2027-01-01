import type { GameInfo } from '../types';

export const sholoGuti = {
  slug: 'sholo-guti',
  name: 'Sholo Guti',
  bangla: 'ষোল গুটি',
  players: { min: 2, max: 2 },
  kinds: ['brain'],
  level: 'hard',
  age: 8,
  computer: true,
  text: {
    en: {
      about: 'Sixteen pieces against sixteen. Move along the lines, jump over the others and take them all!',
      rules: [
        'An old game from Bangladesh and its neighbors, often drawn on the ground with chalk. Each player has 16 pieces, and the middle row is empty.',
        'In your turn, move one piece along a line to the next place, in any direction, if that place is free.',
        'Or jump in a straight line over a piece of the other player to the free place behind it, and take that piece. Nobody has to jump.',
        'After a jump the same piece may jump again, as long as it finds another one. You can also stop.',
        'Whoever has no pieces or no move left loses. After 40 moves without a piece being taken, more pieces win.',
        '“Ten each” is the same game on the square alone, for a shorter game.',
      ],
    },
    bn: {
      about: 'ষোলটা গুটির বিপক্ষে ষোলটা। দাগ ধরে চলুন, টপকে যান আর সব গুটি খেয়ে ফেলুন!',
      rules: [
        'বাংলাদেশ আর আশপাশের পুরোনো খেলা, অনেক সময় মাটিতে চক দিয়ে আঁকা হয়। দুজনের ১৬টা করে গুটি, মাঝের সারি খালি।',
        'নিজের পালায় একটা গুটি দাগ ধরে পাশের খালি ঘরে সরান, যেকোনো দিকে।',
        'অথবা অন্যের গুটির ওপর দিয়ে সোজা টপকে পেছনের খালি ঘরে যান, আর গুটিটা খেয়ে ফেলুন। টপকানো বাধ্যতামূলক নয়।',
        'টপকানোর পর সেই গুটি আবার টপকাতে পারে, যতক্ষণ সুযোগ আছে। চাইলে থামতেও পারেন।',
        'যার গুটি বা চাল শেষ, সে হারে। ৪০ চালে কোনো গুটি না খাওয়া হলে, যার গুটি বেশি সে জেতে।',
        '“দশটা করে” একই খেলা, শুধু চারকোনা ঘরে, তাড়াতাড়ি শেষ হয়।',
      ],
    },
    es: {
      about: 'Dieciséis piezas contra dieciséis. ¡Muévete por las líneas, salta sobre las otras y cómelas todas!',
      rules: [
        'Un juego antiguo de Bangladés y sus vecinos, a menudo dibujado con tiza en el suelo. Cada jugador tiene 16 piezas, y la fila del medio está vacía.',
        'En tu turno, mueve una pieza por una línea al sitio vecino, en cualquier dirección, si está libre.',
        'O salta en línea recta sobre una pieza del otro jugador al sitio libre de detrás, y cómela. No es obligatorio saltar.',
        'Tras un salto, la misma pieza puede saltar otra vez mientras encuentre a quién. También puedes parar.',
        'Pierde quien se queda sin piezas o sin movimiento. Tras 40 jugadas sin comer nada, gana quien tenga más piezas.',
        '“Diez cada uno” es el mismo juego solo en el cuadrado, para una partida más corta.',
      ],
    },
    pt: {
      about: 'Dezesseis peças contra dezesseis. Ande pelas linhas, pule as outras e coma todas!',
      rules: [
        'Um jogo antigo de Bangladesh e dos vizinhos, muitas vezes desenhado no chão com giz. Cada jogador tem 16 peças, e a fileira do meio está vazia.',
        'Na sua vez, mova uma peça por uma linha até o lugar vizinho, em qualquer direção, se estiver livre.',
        'Ou pule em linha reta por cima de uma peça do outro até o lugar livre atrás dela, e coma essa peça. Ninguém é obrigado a pular.',
        'Depois de um pulo, a mesma peça pode pular de novo enquanto encontrar outra. Você também pode parar.',
        'Perde quem fica sem peças ou sem jogada. Depois de 40 jogadas sem comer nada, vence quem tem mais peças.',
        '“Dez cada” é o mesmo jogo só no quadrado, para uma partida mais curta.',
      ],
    },
    hi: {
      name: 'सोलह गोटी',
      about: 'सोलह गोटियों के सामने सोलह। लकीरों पर चलें, कूदकर दूसरे की सब गोटियाँ मार लें!',
      rules: [
        'बांग्लादेश और आसपास का पुराना खेल, अक्सर ज़मीन पर चॉक से बनाया जाता है। हर खिलाड़ी की 16 गोटियाँ, बीच की कतार ख़ाली।',
        'अपनी बारी में एक गोटी लकीर पर बग़ल की ख़ाली जगह पर सरकाएँ, किसी भी दिशा में।',
        'या सीधी लकीर में दूसरे की गोटी के ऊपर से पीछे की ख़ाली जगह पर कूदें और वह गोटी मार लें। कूदना ज़रूरी नहीं।',
        'एक बार कूदने के बाद वही गोटी फिर कूद सकती है, जब तक मौक़ा मिले। चाहें तो रुक भी सकते हैं।',
        'जिसकी गोटियाँ या चालें ख़त्म हों, वह हारता है। 40 चालों तक कोई गोटी न मरे, तो ज़्यादा गोटियों वाला जीतता है।',
        '“दस-दस” वही खेल है, सिर्फ़ चौकोर पर, छोटी बाज़ी के लिए।',
      ],
    },
  },
} as const satisfies GameInfo;
