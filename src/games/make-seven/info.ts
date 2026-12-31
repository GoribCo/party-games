import type { GameInfo } from '../types';

export const makeSeven = {
  slug: 'make-seven',
  name: 'Make Seven',
  bangla: 'সাত বানাও',
  players: { min: 2, max: 4 },
  kinds: ['brain', 'luck'],
  level: 'easy',
  age: 8,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Make 7 with your secret cards, and take a seven from the table.',
      rules: [
        'Seven cards with a 7 lie on the table. Everybody gets three secret cards.',
        'On your turn, draw a card. Then you may take a 7: pay with two or more cards from your hand that make 7 together.',
        'Plus only: add the cards, like 3 + 4. Plus and minus: you may also take away, like 9 − 2.',
        'Cards you do not need stay in your hand. With six cards, one of them has to go.',
        'Two players: the first with four sevens wins. Three or four players: when the table is empty, most sevens wins.',
        'Ten fives: ten cards with a 5 lie on the table, and you make 5, with plus and minus. With two players, six fives win.',
      ],
    },
    bn: {
      about: 'নিজের গোপন কার্ড দিয়ে ৭ বানান, আর টেবিল থেকে একটা সাত নিন।',
      rules: [
        'টেবিলে ৭ লেখা সাতটা কার্ড থাকে। সবাই তিনটা করে গোপন কার্ড পায়।',
        'নিজের পালায় একটা কার্ড তুলুন। তারপর একটা ৭ নিতে পারেন: হাতের দুটো বা তার বেশি কার্ড দিন, যেগুলো মিলে ৭ হয়।',
        'শুধু যোগ: কার্ড যোগ করুন, যেমন ৩ + ৪। যোগ আর বিয়োগ: বিয়োগও করা যায়, যেমন ৯ − ২।',
        'যে কার্ড লাগে না, সেগুলো হাতে থাকে। ছয়টা হয়ে গেলে একটা ফেলতে হয়।',
        'দুজন হলে যে আগে চারটা সাত পায়, সে জেতে। তিন বা চারজন হলে টেবিল খালি হওয়ার পর যার সাত বেশি, সে জেতে।',
        'দশটা পাঁচ: টেবিলে ৫ লেখা দশটা কার্ড থাকে, আর যোগ-বিয়োগ করে ৫ বানাতে হয়। দুজন হলে ছয়টা পাঁচে জয়।',
      ],
    },
    es: {
      name: 'Suma siete',
      about: 'Haz 7 con tus cartas secretas y llévate un siete de la mesa.',
      rules: [
        'En la mesa hay siete cartas con un 7. Cada persona recibe tres cartas secretas.',
        'En tu turno, roba una carta. Después puedes llevarte un 7: paga con dos o más cartas de tu mano que juntas den 7.',
        'Solo sumar: suma las cartas, como 3 + 4. Sumar y restar: también puedes restar, como 9 − 2.',
        'Las cartas que no necesitas se quedan en tu mano. Con seis cartas, una tiene que irse.',
        'Dos jugadores: gana quien tenga antes cuatro sietes. Tres o cuatro: cuando la mesa está vacía, gana quien tiene más.',
        'Diez cincos: hay diez cartas con un 5 en la mesa y hay que dar 5, sumando y restando. Con dos jugadores ganan seis cincos.',
      ],
    },
    pt: {
      name: 'Faça sete',
      about: 'Faça 7 com suas cartas secretas e pegue um sete da mesa.',
      rules: [
        'Há sete cartas com um 7 na mesa. Cada pessoa recebe três cartas secretas.',
        'Na sua vez, compre uma carta. Depois você pode pegar um 7: pague com duas ou mais cartas da mão que juntas dão 7.',
        'Só somar: some as cartas, como 3 + 4. Somar e subtrair: você também pode subtrair, como 9 − 2.',
        'As cartas de que você não precisa ficam na mão. Com seis cartas, uma tem que sair.',
        'Dois jogadores: vence quem tiver quatro setes primeiro. Três ou quatro: quando a mesa ficar vazia, vence quem tiver mais.',
        'Dez cincos: há dez cartas com um 5 na mesa e é preciso fazer 5, somando e subtraindo. Com dois jogadores, seis cincos vencem.',
      ],
    },
    hi: {
      name: 'सात बनाओ',
      about: 'अपने गुप्त कार्डों से 7 बनाएँ और मेज़ से एक सात उठाएँ।',
      rules: [
        'मेज़ पर 7 वाले सात कार्ड रखे हैं। हर किसी को तीन गुप्त कार्ड मिलते हैं।',
        'अपनी बारी में एक कार्ड निकालें। फिर आप एक 7 ले सकते हैं: हाथ के दो या ज़्यादा ऐसे कार्ड दें जो मिलकर 7 बनें।',
        'सिर्फ़ जोड़: कार्ड जोड़ें, जैसे 3 + 4। जोड़ और घटाव: घटा भी सकते हैं, जैसे 9 − 2।',
        'जिन कार्डों की ज़रूरत नहीं, वे हाथ में रहते हैं। छह कार्ड हो जाएँ, तो एक हटाना पड़ता है।',
        'दो खिलाड़ी: जिसके पास पहले चार सात हों, वह जीतता है। तीन या चार: मेज़ ख़ाली होने पर सबसे ज़्यादा सात वाला जीतता है।',
        'दस पाँच: मेज़ पर 5 वाले दस कार्ड होते हैं, और जोड़-घटाव से 5 बनाना होता है। दो खिलाड़ी हों तो छह पाँच से जीत।',
      ],
    },
  },
} as const satisfies GameInfo;
