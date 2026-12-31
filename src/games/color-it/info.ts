import type { GameInfo } from '../types';

export const colorIt = {
  slug: 'color-it',
  name: 'Color It',
  bangla: 'রং করো',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Kites, caterpillars or lines: roll or draw, count, and color.',
      rules: [
        'There are three ways to play. The dice or a card always say how much you color.',
        'Kites: every kite has four parts, and everybody colors the same kites. Roll one die and color that many parts. Whoever colors the last part of a kite gets it. Most kites wins.',
        'Caterpillars: everybody has a board. Roll two dice and color as many parts as the difference between them. Two equal dice color nothing. The first full board wins.',
        'Lines: draw a card from 0 to 9 and cross out that many lines. At the end the card must fit exactly: a higher one does nothing.',
        'With caterpillars and lines the round is always finished, so several players can win together.',
      ],
    },
    bn: {
      about: 'ঘুড়ি, শুঁয়োপোকা বা দাগ: চালুন বা তুলুন, গুনুন, আর রং করুন।',
      rules: [
        'তিন রকম নিয়মে খেলা যায়। কতটা রং করবেন, সেটা সবসময় ছক্কা বা কার্ড বলে।',
        'ঘুড়ি: প্রতিটা ঘুড়ির চারটা অংশ, আর সবাই একই ঘুড়ি রং করে। একটা ছক্কা চেলে তত অংশ রং করুন। ঘুড়ির শেষ অংশ যে রং করে, ঘুড়ি তার। যার ঘুড়ি বেশি, সে জেতে।',
        'শুঁয়োপোকা: সবার নিজের বোর্ড আছে। দুটো ছক্কা চালুন, আর দুটোর তফাত যত, তত অংশ রং করুন। দুটো সমান পড়লে কিছুই হয় না। যার বোর্ড আগে ভরে, সে জেতে।',
        'দাগ: ০ থেকে ৯-এর একটা কার্ড তুলুন, আর ততগুলো দাগ কাটুন। শেষে ঠিকঠাক মিলতে হবে: বেশি পড়লে কিছুই হয় না।',
        'শুঁয়োপোকা আর দাগে রাউন্ড সবসময় শেষ হয়, তাই কয়েকজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'A colorear',
      about: 'Cometas, orugas o rayas: tira o roba, cuenta y colorea.',
      rules: [
        'Hay tres formas de jugar. Los dados o una carta siempre dicen cuánto coloreas.',
        'Cometas: cada cometa tiene cuatro partes y todos colorean las mismas. Tira un dado y colorea tantas partes. Quien colorea la última parte de una cometa se la queda. Gana quien tiene más cometas.',
        'Orugas: cada persona tiene un tablero. Tira dos dados y colorea tantas partes como la diferencia entre ellos. Dos dados iguales no colorean nada. Gana el primer tablero lleno.',
        'Rayas: roba una carta del 0 al 9 y tacha tantas rayas. Al final la carta tiene que ser exacta: una más alta no hace nada.',
        'Con orugas y rayas la ronda siempre se termina, así que pueden ganar varios juntos.',
      ],
    },
    pt: {
      name: 'Hora de pintar',
      about: 'Pipas, lagartas ou riscos: jogue ou compre, conte e pinte.',
      rules: [
        'Há três modos de jogar. Os dados ou uma carta sempre dizem quanto você pinta.',
        'Pipas: cada pipa tem quatro partes, e todos pintam as mesmas pipas. Jogue um dado e pinte esse número de partes. Quem pinta a última parte de uma pipa fica com ela. Vence quem tiver mais pipas.',
        'Lagartas: cada pessoa tem um tabuleiro. Jogue dois dados e pinte tantas partes quanto a diferença entre eles. Dois dados iguais não pintam nada. O primeiro tabuleiro cheio vence.',
        'Riscos: compre uma carta de 0 a 9 e corte esse número de riscos. No fim a carta precisa ser exata: uma mais alta não faz nada.',
        'Com lagartas e riscos a rodada sempre termina, então vários podem vencer juntos.',
      ],
    },
    hi: {
      name: 'रंग भरो',
      about: 'पतंग, इल्लियाँ या लकीरें: फेंकें या निकालें, गिनें और रंग भरें।',
      rules: [
        'खेलने के तीन तरीके हैं। कितना रँगना है, यह हमेशा पासा या कार्ड बताता है।',
        'पतंग: हर पतंग के चार हिस्से हैं, और सब एक ही पतंगें रँगते हैं। एक पासा फेंकें और उतने हिस्से रँगें। पतंग का आख़िरी हिस्सा जो रँगे, पतंग उसकी। सबसे ज़्यादा पतंगों वाला जीतता है।',
        'इल्लियाँ: हर किसी का अपना बोर्ड है। दो पासे फेंकें और दोनों में जितना अंतर हो, उतने हिस्से रँगें। दोनों बराबर हों तो कुछ नहीं। पहला पूरा बोर्ड जीतता है।',
        'लकीरें: 0 से 9 का एक कार्ड निकालें और उतनी लकीरें काटें। आख़िर में कार्ड ठीक-ठीक बैठना चाहिए: ज़्यादा हो तो कुछ नहीं होता।',
        'इल्लियों और लकीरों में राउंड हमेशा पूरा होता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
