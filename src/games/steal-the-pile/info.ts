import type { GameInfo } from '../types';

export const stealThePile = {
  slug: 'steal-the-pile',
  name: 'Steal the Pile',
  bangla: 'গাদা চুরি',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 6,
  trains: ['memory'],
  text: {
    en: {
      about: 'Take matching cards, or steal the whole pile of another player.',
      rules: [
        'Some cards lie open on the table, and everybody has three in the hand.',
        'Play a card. If the same number lies on the table, you take both cards onto your own pile.',
        "If the same number lies on top of another player's pile, you steal that whole pile. That comes before the table.",
        'If nothing matches, your card stays on the table. After every turn you get a new card.',
        'When all cards are played, most cards wins.',
      ],
    },
    bn: {
      about: 'মেলানো কার্ড নিন, অথবা অন্যের পুরো গাদা চুরি করুন।',
      rules: [
        'টেবিলে কিছু কার্ড খোলা থাকে, আর সবার হাতে তিনটা।',
        'একটা কার্ড দিন। একই সংখ্যা টেবিলে থাকলে দুটো কার্ডই আপনার গাদায় যায়।',
        'একই সংখ্যা অন্য কারও গাদার উপরে থাকলে তার পুরো গাদা আপনার। টেবিলের আগে এটাই হয়।',
        'কিছু না মিললে কার্ডটা টেবিলে থেকে যায়। প্রতি পালার পর একটা নতুন কার্ড পাবেন।',
        'সব কার্ড খেলা হলে যার বেশি কার্ড, সে জেতে।',
      ],
    },
    es: {
      name: 'Roba el montón',
      about: 'Llévate cartas iguales o roba el montón entero de otra persona.',
      rules: [
        'En la mesa hay algunas cartas a la vista, y cada persona tiene tres en la mano.',
        'Juega una carta. Si el mismo número está en la mesa, te llevas las dos a tu montón.',
        'Si el mismo número está encima del montón de otra persona, le robas el montón entero. Eso va antes que la mesa.',
        'Si nada coincide, tu carta se queda en la mesa. Después de cada turno recibes otra carta.',
        'Cuando se han jugado todas las cartas, gana quien tiene más.',
      ],
    },
    pt: {
      name: 'Rouba monte',
      about: 'Pegue cartas iguais ou roube o monte inteiro de outra pessoa.',
      rules: [
        'Algumas cartas ficam abertas na mesa, e cada pessoa tem três na mão.',
        'Jogue uma carta. Se o mesmo número está na mesa, você leva as duas para o seu monte.',
        'Se o mesmo número está em cima do monte de outra pessoa, você rouba o monte inteiro. Isso vem antes da mesa.',
        'Se nada combina, a sua carta fica na mesa. Depois de cada vez você recebe outra carta.',
        'Quando todas as cartas foram jogadas, vence quem tiver mais.',
      ],
    },
    hi: {
      name: 'ढेर चुराओ',
      about: 'मिलते हुए कार्ड लें, या किसी का पूरा ढेर चुरा लें।',
      rules: [
        'मेज़ पर कुछ कार्ड खुले हैं, और सबके हाथ में तीन हैं।',
        'एक कार्ड खेलें। वही अंक मेज़ पर हो तो दोनों कार्ड आपके ढेर में जाते हैं।',
        'वही अंक किसी और के ढेर के ऊपर हो तो पूरा ढेर आपका। यह मेज़ से पहले आता है।',
        'कुछ न मिले तो आपका कार्ड मेज़ पर रह जाता है। हर बारी के बाद एक नया कार्ड मिलता है।',
        'सारे कार्ड खेलने के बाद ज़्यादा कार्ड वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
