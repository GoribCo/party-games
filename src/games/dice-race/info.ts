import type { GameInfo } from '../types';

export const diceRace = {
  slug: 'dice-race',
  name: 'Ice Cream Dice',
  bangla: 'আইসক্রিম ছক্কা',
  players: { min: 2, max: 6 },
  kinds: ['luck'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll, add it up and stack ice cream scoops. The biggest total wins.',
      rules: [
        'Take turns rolling the dice.',
        'Your roll is added to your running total, which goes in the next scoop on your cone.',
        'When everyone has rolled the same number of times, the highest total wins. Choose 3 to 15 scoops.',
        'Two more ways to play: roll two dice at once, or Melting, where a 1 takes away your top scoop.',
      ],
    },
    bn: {
      about: 'ছক্কা মারুন, যোগ করুন, আইসক্রিমের স্কুপ সাজান। যোগফল যার বড়, সে জেতে।',
      rules: [
        'পালা করে ছক্কা মারুন।',
        'যা উঠবে তা আপনার যোগফলে যোগ হবে, আর সেটা কোনের পরের স্কুপে বসবে।',
        'সবাই সমান সংখ্যক দান খেললে সবচেয়ে বড় যোগফল জেতে। ৩ থেকে ১৫টা স্কুপ বেছে নিন।',
        'আরও দুই নিয়মে খেলা যায়: একসঙ্গে দুই ছক্কা, অথবা গলে যাওয়া, যেখানে ১ উঠলে ওপরের স্কুপ চলে যায়।',
      ],
    },
    es: {
      name: 'Dados de helado',
      about: 'Tira el dado, suma y apila bolas de helado. Gana el total más alto.',
      rules: [
        'Tirad el dado por turnos.',
        'Tu tirada se suma a tu total, que aparece en la siguiente bola de tu cucurucho.',
        'Cuando todos han tirado las mismas veces, gana el total más alto. Elige de 3 a 15 bolas.',
        'Hay dos formas más de jugar: dos dados a la vez, o Se derrite, donde un 1 te quita la bola de arriba.',
      ],
    },
    pt: {
      name: 'Dados de sorvete',
      about: 'Jogue o dado, some e empilhe bolas de sorvete. O maior total vence.',
      rules: [
        'Joguem o dado, um de cada vez.',
        'O número é somado ao seu total, que aparece na próxima bola da sua casquinha.',
        'Quando todos jogaram o mesmo número de vezes, o maior total vence. Escolha de 3 a 15 bolas.',
        'Há mais dois modos: dois dados de uma vez, ou Derretendo, em que um 1 tira a sua bola de cima.',
      ],
    },
    hi: {
      name: 'आइसक्रीम पासा',
      about: 'पासा फेंकें, जोड़ें और आइसक्रीम के स्कूप सजाएँ। सबसे बड़ा जोड़ जीतता है।',
      rules: [
        'बारी-बारी से पासा फेंकें।',
        'जो अंक आए वह आपके जोड़ में जुड़ता है और कोन के अगले स्कूप पर लिखा जाता है।',
        'सबके बराबर बार फेंक लेने पर सबसे बड़ा जोड़ जीतता है। 3 से 15 स्कूप चुनें।',
        'खेलने के दो और तरीके: एक साथ दो पासे, या पिघलती, जिसमें 1 आने पर ऊपर वाला स्कूप चला जाता है।',
      ],
    },
  },
} as const satisfies GameInfo;
