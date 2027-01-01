import type { Lang } from '@/i18n/strings';

const en = {
  intro:
    'Write your numbers into the triangle, one after the other. The circle that stays empty swallows what touches it. Lose as little as you can!',
  facts: ['2 players', 'A few minutes'],
  size: 'Rows of the triangle',
  place: 'Where does your {n} go?',
  next: 'Next number: {n}',
  lost: 'Lost: {n}',
  sums: 'The hole takes {a} from {nameA} and {b} from {nameB}.',
  free: 'Free circle {n}',
  takenBy: 'Circle {n}: {value} of {name}',
  hole: 'The black hole',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    intro: 'একটার পর একটা নিজের সংখ্যা ত্রিভুজে লিখুন। যে গোল্লা খালি থাকে, সে গায়ে লাগা সব গিলে খায়। যত কম পারেন হারান!',
    facts: ['২ জন', 'কয়েক মিনিট'],
    size: 'ত্রিভুজের সারি',
    place: 'আপনার {n} কোথায় যাবে?',
    next: 'পরের সংখ্যা: {n}',
    lost: 'গেছে: {n}',
    sums: 'ব্ল্যাক হোল {nameA}-এর {a} আর {nameB}-এর {b} গিলেছে।',
    free: 'খালি গোল্লা {n}',
    takenBy: 'গোল্লা {n}: {name}-এর {value}',
    hole: 'ব্ল্যাক হোল',
  },
  es: {
    intro:
      'Escribe tus números en el triángulo, uno tras otro. El círculo que queda vacío se traga lo que toca. ¡Pierde lo menos posible!',
    facts: ['2 jugadores', 'Unos minutos'],
    size: 'Filas del triángulo',
    place: '¿Dónde va tu {n}?',
    next: 'Siguiente número: {n}',
    lost: 'Perdido: {n}',
    sums: 'El agujero se lleva {a} de {nameA} y {b} de {nameB}.',
    free: 'Círculo libre {n}',
    takenBy: 'Círculo {n}: {value} de {name}',
    hole: 'El agujero negro',
  },
  pt: {
    intro:
      'Escreva os seus números no triângulo, um após o outro. O círculo que fica vazio engole o que encosta nele. Perca o mínimo possível!',
    facts: ['2 jogadores', 'Alguns minutos'],
    size: 'Fileiras do triângulo',
    place: 'Onde vai o seu {n}?',
    next: 'Próximo número: {n}',
    lost: 'Perdido: {n}',
    sums: 'O buraco leva {a} de {nameA} e {b} de {nameB}.',
    free: 'Círculo livre {n}',
    takenBy: 'Círculo {n}: {value} de {name}',
    hole: 'O buraco negro',
  },
  hi: {
    intro: 'एक के बाद एक अपने अंक त्रिभुज में लिखें। जो गोला ख़ाली रहता है, वह सटे हुए सब अंक निगल जाता है। जितना कम हो सके उतना गँवाएँ!',
    facts: ['2 खिलाड़ी', 'कुछ मिनट'],
    size: 'त्रिभुज की कतारें',
    place: 'आपका {n} कहाँ जाएगा?',
    next: 'अगला अंक: {n}',
    lost: 'गया: {n}',
    sums: 'ब्लैक होल ने {nameA} के {a} और {nameB} के {b} निगल लिए।',
    free: 'ख़ाली गोला {n}',
    takenBy: 'गोला {n}: {name} का {value}',
    hole: 'ब्लैक होल',
  },
};
