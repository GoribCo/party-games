import type { Lang } from '@/i18n/strings';

const en = {
  rulesOf: {
    classic: { title: 'Classic', text: 'Stop inside the circle to fill one of your circles.' },
    moving: { title: 'Moving circle', text: 'The circle slides from side to side. Time your flick!' },
    bump: {
      title: 'Bump',
      text: 'Caps stay where they stop. You score only if yours is still inside when your next turn comes, so knock the others out.',
    },
  },
  pull: 'Pull back, then let go',
  stays: 'Inside, for now!',
  stillIn: 'Still inside: +1',
  intro:
    'Take turns flicking your cap at the big circle. Stop inside it to fill one of your circles. First to fill them all wins!',
  facts: ['2–6 players', '6–12 circles'],
  /** Names of the players who typed none, in the order of the cap colours. */
  colorNames: ['Yellow', 'Red', 'Blue', 'Green', 'Violet', 'Orange'],
  circles: 'Circles to fill',
  circlesText: 'Each cap that stops inside the big circle fills one of your circles. First to fill all {n} wins.',
  board: 'Board. {list}',
  score: '{name} {n} of {total}',
  hit: 'Hit!',
  miss: 'Miss',
  wonIn: '{hits} hits in {n} flicks',
  hits: '{n} of {total} hits',
  flicks: '{n} flicks',
};

export const TEXTS: Record<Lang, typeof en> = {
  en,
  bn: {
    rulesOf: {
      classic: { title: 'সাধারণ', text: 'বৃত্তের ভেতরে থামলেই আপনার একটা বৃত্ত ভরবে।' },
      moving: { title: 'চলন্ত বৃত্ত', text: 'বৃত্তটা এপাশ-ওপাশ চলে। সময় বুঝে টোকা মারুন!' },
      bump: {
        title: 'ধাক্কা',
        text: 'ছিপি যেখানে থামে সেখানেই থাকে। আপনার পরের পালা পর্যন্ত ভেতরে থাকলে তবেই পয়েন্ট, তাই অন্যদের ধাক্কা মেরে বের করে দিন।',
      },
    },
    pull: 'পেছনে টেনে ছেড়ে দিন',
    stays: 'আপাতত ভেতরে!',
    stillIn: 'এখনও ভেতরে: +১',
    intro: 'পালা করে ছিপিতে টোকা মেরে বড় বৃত্তে পাঠান। ভেতরে থামলে আপনার একটা বৃত্ত ভরবে। যে আগে সব ভরবে, সে জিতবে!',
    facts: ['২–৬ জন', '৬–১২ বৃত্ত'],
    colorNames: ['হলুদ', 'লাল', 'নীল', 'সবুজ', 'বেগুনি', 'কমলা'],
    circles: 'কয়টা বৃত্ত',
    circlesText: 'ছিপি বড় বৃত্তের ভেতরে থামলেই আপনার একটা বৃত্ত ভরবে। যে আগে {n}টা ভরবে, সে জিতবে।',
    board: 'বোর্ড। {list}',
    score: '{name} {total}-এর মধ্যে {n}',
    hit: 'লেগেছে!',
    miss: 'হলো না',
    wonIn: '{n} টোকায় {hits} বার ভেতরে',
    hits: '{total} বারের মধ্যে {n} বার ভেতরে',
    flicks: '{n} টোকা',
  },
  es: {
    rulesOf: {
      classic: { title: 'Clásico', text: 'Párate dentro del círculo para llenar uno de los tuyos.' },
      moving: { title: 'Círculo móvil', text: 'El círculo va de lado a lado. ¡Calcula el momento!' },
      bump: {
        title: 'Choque',
        text: 'Las chapas se quedan donde paran. Solo puntúas si la tuya sigue dentro en tu siguiente turno, así que echa a las demás.',
      },
    },
    pull: 'Tira atrás y suelta',
    stays: '¡Dentro, por ahora!',
    stillIn: 'Sigue dentro: +1',
    intro:
      'Lanzad por turnos la chapa al círculo grande. Si se para dentro, llenas uno de tus círculos. ¡Gana quien los llena todos primero!',
    facts: ['2–6 jugadores', '6–12 círculos'],
    colorNames: ['Amarillo', 'Rojo', 'Azul', 'Verde', 'Violeta', 'Naranja'],
    circles: 'Círculos por llenar',
    circlesText:
      'Cada chapa que se para dentro del círculo grande llena uno de tus círculos. Gana quien llena primero los {n}.',
    board: 'Tablero. {list}',
    score: '{name} {n} de {total}',
    hit: '¡Dentro!',
    miss: 'Fuera',
    wonIn: '{hits} aciertos en {n} tiros',
    hits: '{n} de {total} aciertos',
    flicks: '{n} tiros',
  },
  pt: {
    rulesOf: {
      classic: { title: 'Clássico', text: 'Pare dentro do círculo para preencher um dos seus.' },
      moving: { title: 'Círculo móvel', text: 'O círculo vai de um lado para o outro. Acerte o momento!' },
      bump: {
        title: 'Batida',
        text: 'As tampinhas ficam onde param. Você só pontua se a sua ainda estiver dentro na sua próxima vez, então tire as outras de lá.',
      },
    },
    pull: 'Puxe para trás e solte',
    stays: 'Dentro, por enquanto!',
    stillIn: 'Ainda dentro: +1',
    intro:
      'Lancem a tampinha no círculo grande, um de cada vez. Se parar dentro, você preenche um dos seus círculos. Vence quem preencher todos primeiro!',
    facts: ['2–6 jogadores', '6–12 círculos'],
    colorNames: ['Amarelo', 'Vermelho', 'Azul', 'Verde', 'Violeta', 'Laranja'],
    circles: 'Círculos a preencher',
    circlesText:
      'Cada tampinha que para dentro do círculo grande preenche um dos seus círculos. Vence quem preencher primeiro os {n}.',
    board: 'Tabuleiro. {list}',
    score: '{name} {n} de {total}',
    hit: 'Dentro!',
    miss: 'Fora',
    wonIn: '{hits} acertos em {n} lances',
    hits: '{n} de {total} acertos',
    flicks: '{n} lances',
  },
  hi: {
    rulesOf: {
      classic: { title: 'साधारण', text: 'घेरे के अंदर रुकें और अपना एक घेरा भरें।' },
      moving: { title: 'चलता घेरा', text: 'घेरा इधर-उधर खिसकता है। सही समय पर उछालें!' },
      bump: {
        title: 'टक्कर',
        text: 'ढक्कन जहाँ रुके वहीं रहता है। अगली बारी तक अंदर रहा तभी अंक मिलेगा, इसलिए दूसरों को टक्कर मारकर बाहर करें।',
      },
    },
    pull: 'पीछे खींचें, फिर छोड़ें',
    stays: 'अभी तो अंदर!',
    stillIn: 'अब भी अंदर: +1',
    intro: 'बारी-बारी से अपना ढक्कन बड़े घेरे की ओर उछालें। अंदर रुका तो आपका एक घेरा भरेगा। जो पहले सारे घेरे भरे, वह जीतता है!',
    facts: ['2–6 खिलाड़ी', '6–12 घेरे'],
    colorNames: ['पीला', 'लाल', 'नीला', 'हरा', 'बैंगनी', 'नारंगी'],
    circles: 'कितने घेरे भरने हैं',
    circlesText: 'जो ढक्कन बड़े घेरे के अंदर रुके, वह आपका एक घेरा भरता है। जो पहले सारे {n} भरे, वह जीतता है।',
    board: 'बोर्ड। {list}',
    score: '{name} {total} में से {n}',
    hit: 'अंदर!',
    miss: 'चूक गए',
    wonIn: '{n} बार में {hits} निशाने',
    hits: '{total} में से {n} निशाने',
    flicks: '{n} बार',
  },
};
