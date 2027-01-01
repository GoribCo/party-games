import type { GameInfo } from '../types';

export const push = {
  slug: 'push',
  name: 'Push',
  bangla: 'ঠেলাঠেলি',
  players: { min: 2, max: 2 },
  kinds: ['luck'],
  level: 'easy',
  age: 4,
  text: {
    en: {
      about:
        'Two sides, two blocks with the same number in every row. Roll the number and push the other side off the table.',
      rules: [
        'One player sits on the left, the other on the right. In every row there is a block of each, with the same number.',
        'Roll the die or draw a card. In the row with that number, both blocks move one step towards the other player.',
        'Each turn has two pushes. Only the very first turn has one, so that it is fair.',
        'Two steps from the middle, the blocks are off the table and stay there. They count for whoever pushed them.',
        'With the die there are 6 rows, and 3 pushed off win. With number cards there are 10 rows, and 5 pushed off win.',
      ],
    },
    bn: {
      about: 'দুই পাশে দুজন, প্রতি সারিতে একই সংখ্যার দুটো ব্লক। সংখ্যা উঠলে ঠেলে টেবিল থেকে ফেলে দিন।',
      rules: [
        'একজন বাঁ পাশে, আরেকজন ডান পাশে। প্রতি সারিতে দুজনের একটা করে ব্লক, দুটোতে একই সংখ্যা।',
        'ছক্কা মারুন বা কার্ড তুলুন। যে সংখ্যা উঠবে, সেই সারির দুটো ব্লকই অন্যজনের দিকে এক ধাপ সরবে।',
        'প্রতি পালায় দুবার ঠেলা যায়। সমান সুযোগের জন্য একদম প্রথম পালায় একবার।',
        'মাঝখান থেকে দুই ধাপ গেলে ব্লক টেবিলের বাইরে, আর ফেরে না। যে ঠেলে ফেলেছে, সেটা তার।',
        'ছক্কায় খেললে ৬ সারি, ৩টা ফেললেই জয়। সংখ্যার কার্ডে ১০ সারি, ৫টা ফেললেই জয়।',
      ],
    },
    es: {
      name: 'Empuja',
      about:
        'Dos lados y, en cada fila, dos bloques con el mismo número. Saca el número y empuja al otro fuera de la mesa.',
      rules: [
        'Una persona está a la izquierda y la otra a la derecha. En cada fila hay un bloque de cada una con el mismo número.',
        'Tira el dado o roba una carta. En la fila de ese número, los dos bloques avanzan un paso hacia la otra persona.',
        'En cada turno hay dos empujones. Solo el primer turno de la partida tiene uno, para que sea justo.',
        'A dos pasos del centro, los bloques caen de la mesa y no vuelven. Cuentan para quien los empujó.',
        'Con el dado hay 6 filas y gana quien tira 3. Con cartas de número hay 10 filas y gana quien tira 5.',
      ],
    },
    pt: {
      name: 'Empurra',
      about:
        'Dois lados e, em cada fileira, dois blocos com o mesmo número. Tire o número e empurre o outro para fora da mesa.',
      rules: [
        'Uma pessoa fica à esquerda e a outra à direita. Em cada fileira há um bloco de cada uma, com o mesmo número.',
        'Jogue o dado ou compre uma carta. Na fileira desse número, os dois blocos andam um passo em direção à outra pessoa.',
        'Cada vez tem dois empurrões. Só a primeira vez do jogo tem um, para ser justo.',
        'A dois passos do meio, os blocos caem da mesa e não voltam. Contam para quem os empurrou.',
        'Com o dado há 6 fileiras e vence quem derrubar 3. Com cartas de número há 10 fileiras e vence quem derrubar 5.',
      ],
    },
    hi: {
      name: 'धक्का',
      about: 'दो तरफ़ दो खिलाड़ी, हर कतार में एक ही अंक के दो ब्लॉक। अंक आए तो धक्का देकर मेज़ से गिरा दें।',
      rules: [
        'एक खिलाड़ी बाईं ओर, दूसरा दाईं ओर। हर कतार में दोनों का एक-एक ब्लॉक है, दोनों पर एक ही अंक।',
        'पासा फेंकें या कार्ड निकालें। जो अंक आए, उस कतार के दोनों ब्लॉक दूसरे खिलाड़ी की ओर एक क़दम खिसकते हैं।',
        'हर बारी में दो धक्के मिलते हैं। बराबरी के लिए खेल की पहली बारी में सिर्फ़ एक।',
        'बीच से दो क़दम जाने पर ब्लॉक मेज़ से गिर जाते हैं और लौटते नहीं। वे उसी के गिने जाते हैं जिसने गिराया।',
        'पासे के साथ 6 कतारें हैं और 3 गिराने पर जीत। अंक कार्डों के साथ 10 कतारें हैं और 5 गिराने पर जीत।',
      ],
    },
  },
} as const satisfies GameInfo;
