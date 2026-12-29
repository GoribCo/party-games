import type { GameInfo } from '../types';

export const diceRace = {
  slug: 'dice-race',
  name: 'Dice Race',
  bangla: 'ডাইস রেস',
  players: { min: 2, max: 6 },
  text: {
    en: {
      about: 'Roll, add it up and stack ice cream scoops. The biggest total wins.',
      rules: [
        'Take turns rolling the dice.',
        'Your roll is added to your running total, which goes in the next scoop on your cone.',
        'When every cone is full, the highest total wins. Choose 3 to 15 scoops.',
      ],
    },
    bn: {
      about: 'ছক্কা মারুন, যোগ করুন, আইসক্রিমের স্কুপ সাজান। যোগফল যার বড়, সে জেতে।',
      rules: [
        'পালা করে ছক্কা মারুন।',
        'যা উঠবে তা আপনার যোগফলে যোগ হবে, আর সেটা কোনের পরের স্কুপে বসবে।',
        'সব কোন ভরে গেলে সবচেয়ে বড় যোগফল জেতে। ৩ থেকে ১৫টা স্কুপ বেছে নিন।',
      ],
    },
    es: {
      about: 'Tira el dado, suma y apila bolas de helado. Gana el total más alto.',
      rules: [
        'Tirad el dado por turnos.',
        'Tu tirada se suma a tu total, que aparece en la siguiente bola de tu cucurucho.',
        'Cuando todos los cucuruchos están llenos, gana el total más alto. Elige de 3 a 15 bolas.',
      ],
    },
    pt: {
      about: 'Jogue o dado, some e empilhe bolas de sorvete. O maior total vence.',
      rules: [
        'Joguem o dado, um de cada vez.',
        'O número é somado ao seu total, que aparece na próxima bola da sua casquinha.',
        'Quando todas as casquinhas estão cheias, o maior total vence. Escolha de 3 a 15 bolas.',
      ],
    },
    hi: {
      about: 'पासा फेंकें, जोड़ें और आइसक्रीम के स्कूप सजाएँ। सबसे बड़ा जोड़ जीतता है।',
      rules: [
        'बारी-बारी से पासा फेंकें।',
        'जो अंक आए वह आपके जोड़ में जुड़ता है और कोन के अगले स्कूप पर लिखा जाता है।',
        'सारे कोन भर जाने पर सबसे बड़ा जोड़ जीतता है। 3 से 15 स्कूप चुनें।',
      ],
    },
  },
} as const satisfies GameInfo;
