import type { GameInfo } from '../types';

export const connectTheNumbers = {
  slug: 'connect-the-numbers',
  name: 'Connect the Numbers',
  bangla: 'সংখ্যা মেলাই',
  players: { min: 2, max: 6 },
  kinds: ['brain', 'skill'],
  level: 'middle',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Join two equal numbers with a line that touches nothing. It gets tighter and tighter!',
      rules: [
        'Every number is on the board twice. On your turn, choose any pair and draw from one number to the other without lifting your finger.',
        'The line must not touch another line or another number. Lift your finger early and you may start again.',
        'Most pairs: each pair is a point. If you touch something, the line is gone and your turn is over. You may also skip. The game ends when all pairs are joined or nobody finds a way.',
        'Last one left: whoever touches something or gives up is out. The last one left wins. If all pairs are joined, everybody left wins.',
      ],
    },
    bn: {
      about: 'একই দুই সংখ্যাকে এমন দাগে মেলান যা কিছু ছোঁয় না। জায়গা কমতেই থাকে!',
      rules: [
        'প্রতিটা সংখ্যা বোর্ডে দুবার আছে। নিজের পালায় যেকোনো জোড়া বেছে নিন আর আঙুল না তুলে একটা থেকে অন্যটায় দাগ টানুন।',
        'দাগ অন্য কোনো দাগ বা সংখ্যা ছুঁতে পারবে না। আগেই আঙুল তুলে ফেললে আবার শুরু করতে পারেন।',
        'সবচেয়ে বেশি জোড়া: প্রতি জোড়ায় এক পয়েন্ট। কিছু ছুঁলে দাগ মুছে যায় আর পালা শেষ। পালা ছেড়েও দিতে পারেন। সব জোড়া মিললে বা কেউ পথ না পেলে খেলা শেষ।',
        'শেষ জন: যে কিছু ছোঁয় বা হাল ছাড়ে, সে বাদ। শেষে যে থাকে, সে জেতে। সব জোড়া মিলে গেলে যারা বাকি, সবাই জেতে।',
      ],
    },
    es: {
      name: 'Une los números',
      about: 'Une dos números iguales con una línea que no toque nada. ¡Cada vez hay menos sitio!',
      rules: [
        'Cada número está dos veces. En tu turno, elige una pareja y dibuja de un número al otro sin levantar el dedo.',
        'La línea no puede tocar otra línea ni otro número. Si levantas el dedo antes, puedes volver a empezar.',
        'Más parejas: cada pareja es un punto. Si tocas algo, la línea desaparece y termina tu turno. También puedes pasar. Se acaba cuando todas están unidas o nadie encuentra camino.',
        'El último en pie: quien toca algo o se rinde queda fuera. Gana el último. Si se unen todas las parejas, ganan todos los que quedan.',
      ],
    },
    pt: {
      name: 'Ligue os números',
      about: 'Ligue dois números iguais com uma linha que não toque em nada. O espaço vai acabando!',
      rules: [
        'Cada número aparece duas vezes. Na sua vez, escolha um par e desenhe de um número ao outro sem tirar o dedo.',
        'A linha não pode tocar em outra linha nem em outro número. Se você tirar o dedo antes, pode começar de novo.',
        'Mais pares: cada par vale um ponto. Se tocar em algo, a linha some e a sua vez acaba. Você também pode passar. O jogo acaba quando todos os pares estão ligados ou ninguém acha caminho.',
        'O último que restar: quem toca em algo ou desiste está fora. Vence o último. Se todos os pares forem ligados, vencem todos os que restam.',
      ],
    },
    hi: {
      name: 'जोड़ी मिलाओ',
      about: 'दो एक जैसे अंकों को ऐसी लकीर से जोड़ें जो कुछ न छुए। जगह घटती ही जाती है!',
      rules: [
        'हर अंक बोर्ड पर दो बार है। अपनी बारी में कोई भी जोड़ा चुनें और उँगली उठाए बिना एक से दूसरे तक लकीर खींचें।',
        'लकीर किसी दूसरी लकीर या अंक को नहीं छू सकती। उँगली पहले उठ जाए तो फिर से शुरू कर सकते हैं।',
        'सबसे ज़्यादा जोड़े: हर जोड़े पर एक अंक। कुछ छू गया तो लकीर मिट जाती है और बारी ख़त्म। बारी छोड़ भी सकते हैं। सारे जोड़े मिल जाएँ या किसी को रास्ता न मिले, तो खेल ख़त्म।',
        'आख़िरी बचा खिलाड़ी: जो कुछ छू दे या हार माने, वह बाहर। आख़िर में जो बचे, वह जीतता है। सारे जोड़े मिल जाएँ, तो बचे हुए सभी जीतते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
