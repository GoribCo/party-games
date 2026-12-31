import type { GameInfo } from '../types';

export const drawAndRemember = {
  slug: 'draw-and-remember',
  name: 'Draw and Remember',
  bangla: 'আঁকি আর মনে রাখি',
  players: { min: 1, max: 6 },
  kinds: ['fun', 'brain'],
  level: 'middle',
  age: 8,
  trains: ['words', 'memory'],
  text: {
    en: {
      about: 'Draw many words very fast, then find out what your scribbles were meant to be.',
      rules: [
        'Each player gets 8, 12 or 16 words, one after the other, and draws each one in 3, 5 or 8 seconds.',
        'When everybody has drawn, the drawings come back in a different order. Say the word aloud, then show it. The group decides whether it was right.',
        'Remember your own: a point for each of your own drawings you still know. Also good alone.',
        'Guess the others: you name the drawings of the player before you. A right word is a point for both of you.',
      ],
    },
    bn: {
      about: 'খুব তাড়াতাড়ি অনেকগুলো শব্দ আঁকুন, তারপর বের করুন আঁকিবুঁকিগুলো আসলে কী ছিল।',
      rules: [
        'প্রত্যেকে একটার পর একটা ৮, ১২ বা ১৬টা শব্দ পায়, আর প্রতিটা ৩, ৫ বা ৮ সেকেন্ডে আঁকে।',
        'সবার আঁকা শেষ হলে ছবিগুলো এলোমেলো হয়ে ফিরে আসে। শব্দটা জোরে বলুন, তারপর দেখান। ঠিক হলো কি না, সবাই মিলে ঠিক করে।',
        'নিজেরটা মনে রাখুন: নিজের যে কয়টা ছবি চিনতে পারেন, তত পয়েন্ট। একাও খেলা যায়।',
        'অন্যেরটা চিনুন: আপনি আগের জনের আঁকা চিনবেন। ঠিক হলে দুজনই এক পয়েন্ট পান।',
      ],
    },
    es: {
      name: 'Dibuja y recuerda',
      about: 'Dibuja muchas palabras muy deprisa y luego averigua qué eran tus garabatos.',
      rules: [
        'Cada jugador recibe 8, 12 o 16 palabras, una tras otra, y dibuja cada una en 3, 5 u 8 segundos.',
        'Cuando todos han dibujado, los dibujos vuelven en otro orden. Di la palabra en voz alta y luego muéstrala. El grupo decide si era correcta.',
        'Recuerda los tuyos: un punto por cada dibujo tuyo que reconozcas. También se puede jugar a solas.',
        'Adivina los de otros: nombras los dibujos del jugador anterior. Cada acierto da un punto a los dos.',
      ],
    },
    pt: {
      name: 'Desenhe e lembre',
      about: 'Desenhe muitas palavras bem rápido e depois descubra o que eram os seus rabiscos.',
      rules: [
        'Cada jogador recebe 8, 12 ou 16 palavras, uma depois da outra, e desenha cada uma em 3, 5 ou 8 segundos.',
        'Quando todos desenharam, os desenhos voltam em outra ordem. Diga a palavra em voz alta e depois mostre. O grupo decide se estava certa.',
        'Lembre os seus: um ponto para cada desenho seu que você reconhecer. Dá para jogar sozinho também.',
        'Adivinhe os outros: você diz o que são os desenhos do jogador anterior. Cada acerto dá um ponto para os dois.',
      ],
    },
    hi: {
      name: 'बनाओ और याद रखो',
      about: 'बहुत तेज़ी से कई शब्दों के चित्र बनाएँ, फिर पता करें कि वे लकीरें क्या थीं।',
      rules: [
        'हर खिलाड़ी को एक-एक करके 8, 12 या 16 शब्द मिलते हैं और वह हर एक को 3, 5 या 8 सेकंड में बनाता है।',
        'जब सब बना लें, तो चित्र दूसरे क्रम में लौटते हैं। शब्द ज़ोर से बोलें, फिर उसे दिखाएँ। सही था या नहीं, सब मिलकर तय करते हैं।',
        'अपने याद रखो: अपना जो भी चित्र पहचान लें, उस पर एक अंक। अकेले भी खेल सकते हैं।',
        'दूसरों के पहचानो: आप अपने से पहले वाले के चित्र पहचानते हैं। सही होने पर दोनों को एक अंक।',
      ],
    },
  },
} as const satisfies GameInfo;
