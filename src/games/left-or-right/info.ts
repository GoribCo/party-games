import type { GameInfo } from '../types';

export const leftOrRight = {
  slug: 'left-or-right',
  name: 'Left or Right',
  bangla: 'ডানে না বাঁয়ে',
  players: { min: 1, max: 6 },
  kinds: ['skill'],
  level: 'easy',
  age: 6,
  text: {
    en: {
      about: 'Circles to the left, squares to the right. Who sorts the whole row the fastest?',
      rules: [
        'Everybody gets the same row of circles and squares, one after the other, on one phone.',
        'The lowest piece is next. Press the left button for a circle and the right one for a square. The colors do not matter.',
        'Switching sides: now and then the two sides change places. Look at the buttons!',
        'A piece on the wrong side stays where it is and costs 2 seconds.',
        'The shortest time wins.',
      ],
    },
    bn: {
      about: 'গোল বাঁয়ে, চৌকো ডানে। পুরো সারি সবচেয়ে তাড়াতাড়ি কে সাজাবে?',
      rules: [
        'এক ফোনেই একে একে সবাই গোল আর চৌকোর একই সারি পায়।',
        'সবার নিচেরটা এখন সাজাতে হবে। গোল হলে বাঁ বোতাম, চৌকো হলে ডান বোতাম। রঙে কিছু আসে যায় না।',
        'পাশ বদল: মাঝে মাঝে দুই পাশ জায়গা বদলায়। বোতামের দিকে খেয়াল রাখুন!',
        'ভুল পাশে দিলে গুটি নড়ে না, আর ২ সেকেন্ড যোগ হয়।',
        'যার সময় সবচেয়ে কম, সে জেতে।',
      ],
    },
    es: {
      name: 'Izquierda o derecha',
      about: 'Círculos a la izquierda, cuadrados a la derecha. ¿Quién ordena antes toda la fila?',
      rules: [
        'Todos reciben la misma fila de círculos y cuadrados, uno tras otro, en un solo móvil.',
        'Toca la pieza de más abajo. Pulsa el botón izquierdo para un círculo y el derecho para un cuadrado. Los colores no importan.',
        'Cambio de lados: de vez en cuando los dos lados se intercambian. ¡Fíjate en los botones!',
        'Una pieza en el lado equivocado se queda donde está y cuesta 2 segundos.',
        'Gana el tiempo más corto.',
      ],
    },
    pt: {
      name: 'Esquerda ou direita',
      about: 'Círculos para a esquerda, quadrados para a direita. Quem arruma a fila inteira mais rápido?',
      rules: [
        'Todos recebem a mesma fila de círculos e quadrados, um após o outro, em um só celular.',
        'A peça mais baixa é a próxima. Aperte o botão esquerdo para um círculo e o direito para um quadrado. As cores não importam.',
        'Troca de lados: de vez em quando os dois lados trocam de lugar. Olhe para os botões!',
        'Uma peça no lado errado fica onde está e custa 2 segundos.',
        'Ganha o menor tempo.',
      ],
    },
    hi: {
      name: 'बाएँ या दाएँ',
      about: 'गोले बाएँ, चौकोर दाएँ। पूरी कतार सबसे तेज़ कौन छाँटेगा?',
      rules: [
        'एक ही फ़ोन पर सबको बारी-बारी से गोलों और चौकोरों की वही कतार मिलती है।',
        'सबसे नीचे वाली चीज़ की बारी है। गोले के लिए बायाँ बटन दबाएँ, चौकोर के लिए दायाँ। रंगों से फ़र्क़ नहीं पड़ता।',
        'तरफ़ें बदलना: कभी-कभी दोनों तरफ़ें आपस में बदल जाती हैं। बटनों को देखें!',
        'ग़लत तरफ़ भेजी चीज़ वहीं रहती है और 2 सेकंड जुड़ जाते हैं।',
        'सबसे कम समय वाला जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
