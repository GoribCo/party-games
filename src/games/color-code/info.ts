import type { GameInfo } from '../types';

export const colorCode = {
  slug: 'color-code',
  name: 'Color Code',
  bangla: 'রঙের সংকেত',
  players: { min: 1, max: 4 },
  kinds: ['brain'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Little tasks with colors, numbers and shapes for small children.',
      rules: [
        'Choose what to play: arrows, raindrops, color numbers, a table or shapes.',
        'Arrows, raindrops and color numbers have a key at the top. It says which color belongs to a direction or a number. It is different in every game.',
        'In the table, the color says which column, and the dots say which row.',
        'With shapes, plus puts two figures together, and minus takes one away.',
        'Tap the answer. A mistake costs nothing: just try again. After ten tasks everybody has won. Several children take turns.',
        'Every color has a white shape in it too.',
      ],
    },
    bn: {
      about: 'ছোটদের জন্য রং, সংখ্যা আর আকৃতির ছোট্ট ছোট্ট কাজ।',
      rules: [
        'কী খেলবেন বাছুন: তীর, বৃষ্টির ফোঁটা, রঙের সংখ্যা, ছক বা আকৃতি।',
        'তীর, ফোঁটা আর রঙের সংখ্যায় উপরে সংকেত থাকে। কোন দিক বা সংখ্যার কোন রং, সেটা বলে দেয়। প্রতি খেলায় সংকেত বদলায়।',
        'ছকে রং বলে কোন কলাম, আর ফোঁটা বলে কোন সারি।',
        'আকৃতিতে যোগ মানে দুটো একসাথে, বিয়োগ মানে একটা সরানো।',
        'উত্তরে ছুঁয়ে দিন। ভুল হলে কিছু হয় না: আবার চেষ্টা করুন। দশটা কাজের পর সবাই জিতেছে। কয়েকজন হলে পালা করে খেলে।',
        'প্রতিটা রঙের ভেতরে একটা সাদা আকৃতিও আছে।',
      ],
    },
    es: {
      name: 'Clave de colores',
      about: 'Pequeñas tareas con colores, números y figuras para los más pequeños.',
      rules: [
        'Elige a qué jugar: flechas, gotas de lluvia, números de color, una tabla o figuras.',
        'Las flechas, las gotas y los números de color tienen una clave arriba. Dice qué color va con cada dirección o número. Cambia en cada partida.',
        'En la tabla, el color dice la columna y los puntos dicen la fila.',
        'Con las figuras, más junta dos y menos quita una.',
        'Toca la respuesta. Un error no cuesta nada: prueba otra vez. Después de diez tareas, todos han ganado. Si son varios, juegan por turnos.',
        'Cada color lleva dentro una figura blanca.',
      ],
    },
    pt: {
      name: 'Código de cores',
      about: 'Tarefinhas com cores, números e formas para crianças pequenas.',
      rules: [
        'Escolha o que jogar: setas, gotas de chuva, números das cores, uma tabela ou formas.',
        'Setas, gotas e números das cores têm uma chave em cima. Ela diz que cor combina com cada direção ou número. Muda a cada jogo.',
        'Na tabela, a cor diz a coluna, e os pontos dizem a linha.',
        'Nas formas, mais junta duas figuras, e menos tira uma.',
        'Toque na resposta. Errar não custa nada: tente de novo. Depois de dez tarefas, todos venceram. Várias crianças jogam uma de cada vez.',
        'Cada cor também tem uma forma branca dentro.',
      ],
    },
    hi: {
      name: 'रंगों का संकेत',
      about: 'छोटे बच्चों के लिए रंगों, अंकों और आकृतियों के छोटे सवाल।',
      rules: [
        'चुनें क्या खेलना है: तीर, बारिश की बूँदें, रंगों के अंक, तालिका या आकृतियाँ।',
        'तीर, बूँदों और रंगों के अंक में ऊपर एक संकेत है। वह बताता है कि किस दिशा या अंक का कौन सा रंग है। हर खेल में वह बदलता है।',
        'तालिका में रंग स्तंभ बताता है, और बिंदियाँ कतार बताती हैं।',
        'आकृतियों में जोड़ दो को साथ रखता है, और घटाव एक को हटाता है।',
        'जवाब छुएँ। ग़लती से कुछ नहीं बिगड़ता: फिर कोशिश करें। दस सवालों के बाद सब जीत जाते हैं। कई बच्चे बारी-बारी से खेलते हैं।',
        'हर रंग के अंदर एक सफ़ेद आकृति भी है।',
      ],
    },
  },
} as const satisfies GameInfo;
