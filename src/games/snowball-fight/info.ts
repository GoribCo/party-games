import type { GameInfo } from '../types';

export const snowballFight = {
  slug: 'snowball-fight',
  name: 'Snowball Fight',
  bangla: 'বরফের লড়াই',
  players: { min: 2, max: 2 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 4,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Roll, throw, and knock down every snowman on the other side.',
      rules: [
        'Each player has a yard full of snowmen, small ones and big ones with a hat.',
        'Roll the die: that is how many snowballs you have. Tap the snowmen of the other player to hit them.',
        'A small snowman falls after one snowball. A big one needs two in the same turn, so think about how to share them.',
        'Whoever knocks down all snowmen of the other player wins. Both have equally many turns, so both can win together.',
      ],
    },
    bn: {
      about: 'ছক্কা চালুন, গোলা ছুড়ুন, আর ওপাশের সব তুষারমানব ফেলে দিন।',
      rules: [
        'দুজনেরই উঠানভরা তুষারমানব: ছোটগুলো, আর টুপি পরা বড়গুলো।',
        'ছক্কা চালুন: যত উঠবে, ততগুলো গোলা। অন্যজনের তুষারমানব ছুঁলেই গোলা লাগবে।',
        'ছোট তুষারমানব এক গোলায় পড়ে। বড়টা ফেলতে একই পালায় দুটো লাগে, তাই ভেবে ভাগ করুন।',
        'যে অন্যজনের সব তুষারমানব ফেলে দেয়, সে জেতে। দুজনের পালা সমান, তাই দুজন একসাথেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Guerra de nieve',
      about: 'Tira el dado, lanza y derriba todos los muñecos de nieve del otro lado.',
      rules: [
        'Cada jugador tiene un patio lleno de muñecos de nieve: pequeños y grandes con sombrero.',
        'Tira el dado: ese es el número de bolas que tienes. Toca los muñecos del otro jugador para darles.',
        'Un muñeco pequeño cae con una bola. Uno grande necesita dos en el mismo turno, así que piensa cómo repartirlas.',
        'Gana quien derriba todos los muñecos del otro. Los dos tienen los mismos turnos, así que pueden ganar juntos.',
      ],
    },
    pt: {
      name: 'Guerra de neve',
      about: 'Jogue o dado, atire e derrube todos os bonecos de neve do outro lado.',
      rules: [
        'Cada jogador tem um quintal cheio de bonecos de neve: pequenos e grandes, de chapéu.',
        'Jogue o dado: esse é o número de bolas que você tem. Toque nos bonecos do outro jogador para acertar.',
        'Um boneco pequeno cai com uma bola. Um grande precisa de duas na mesma vez, então pense em como dividir.',
        'Vence quem derruba todos os bonecos do outro. Os dois têm o mesmo número de vezes, então podem vencer juntos.',
      ],
    },
    hi: {
      name: 'बर्फ़ की लड़ाई',
      about: 'पासा फेंकें, गोले मारें और दूसरी ओर के सारे हिममानव गिरा दें।',
      rules: [
        'हर खिलाड़ी का आँगन हिममानवों से भरा है: छोटे, और टोपी वाले बड़े।',
        'पासा फेंकें: जितना आए, उतने गोले। दूसरे खिलाड़ी के हिममानव को छूने से गोला लगता है।',
        'छोटा हिममानव एक गोले से गिरता है। बड़े को एक ही बारी में दो चाहिए, इसलिए सोचकर बाँटें।',
        'जो दूसरे के सारे हिममानव गिरा दे, वह जीतता है। दोनों की बारियाँ बराबर हैं, इसलिए दोनों साथ भी जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
