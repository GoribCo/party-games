import type { GameInfo } from '../types';

export const theWitch = {
  slug: 'the-witch',
  name: 'The Witch',
  bangla: 'ডাইনি',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'fun'],
  level: 'easy',
  age: 6,
  text: {
    en: {
      about: 'Find the pairs, and get rid of the witch in time.',
      rules: [
        'All number cards come in pairs. Only the witch has no partner. All pairs you are dealt are thrown away at once.',
        'On your turn, draw a card from the next player without seeing it. If it makes a pair with one of yours, both are gone.',
        'Whoever has no cards left is safe.',
        'In the end only the witch is left, and whoever has her loses. Everybody else wins.',
        'Hand the phone over after every turn, and keep a straight face!',
      ],
    },
    bn: {
      about: 'জোড়া খুঁজুন, আর সময় থাকতে ডাইনিকে বিদায় করুন।',
      rules: [
        'সব সংখ্যার কার্ড জোড়ায় জোড়ায়। শুধু ডাইনির জোড়া নেই। শুরুতে হাতে জোড়া থাকলে সেগুলো আগেই ফেলে দেওয়া হয়।',
        'নিজের পালায় পরের জনের একটা কার্ড না দেখে নিন। আপনার কোনো কার্ডের সাথে জোড়া হলে দুটোই চলে যায়।',
        'যার আর কার্ড নেই, সে নিরাপদ।',
        'শেষে শুধু ডাইনি থাকে, আর যার কাছে থাকে সে হারে। বাকি সবাই জেতে।',
        'প্রতি পালার পর ফোন হাতবদল করুন, আর মুখে কিছু বুঝতে দেবেন না!',
      ],
    },
    es: {
      name: 'La bruja',
      about: 'Busca parejas y líbrate de la bruja a tiempo.',
      rules: [
        'Todas las cartas de números van en parejas. Solo la bruja no tiene. Las parejas que te tocan al repartir se descartan enseguida.',
        'En tu turno, toma una carta de la siguiente persona sin verla. Si hace pareja con una tuya, las dos se van.',
        'Quien se queda sin cartas está a salvo.',
        'Al final solo queda la bruja, y quien la tiene pierde. Los demás ganan.',
        'Pasa el teléfono después de cada turno, ¡y que no se te note!',
      ],
    },
    pt: {
      name: 'A bruxa',
      about: 'Ache os pares e livre-se da bruxa a tempo.',
      rules: [
        'Todas as cartas de números vêm em pares. Só a bruxa não tem par. Os pares que você recebe no começo saem na hora.',
        'Na sua vez, pegue uma carta da próxima pessoa sem ver. Se ela faz par com uma sua, as duas saem.',
        'Quem fica sem cartas está a salvo.',
        'No fim só resta a bruxa, e quem está com ela perde. Todos os outros vencem.',
        'Passe o celular depois de cada vez e não dê bandeira!',
      ],
    },
    hi: {
      name: 'चुड़ैल',
      about: 'जोड़े ढूँढें और समय रहते चुड़ैल से छुटकारा पाएँ।',
      rules: [
        'अंकों के सारे कार्ड जोड़ों में हैं। सिर्फ़ चुड़ैल का जोड़ा नहीं है। शुरू में मिले जोड़े तुरंत फेंक दिए जाते हैं।',
        'अपनी बारी में अगले खिलाड़ी का एक कार्ड बिना देखे लें। आपके किसी कार्ड से जोड़ा बने तो दोनों चले जाते हैं।',
        'जिसके पास कार्ड न बचे, वह सुरक्षित है।',
        'आख़िर में सिर्फ़ चुड़ैल बचती है, और जिसके पास हो वह हारता है। बाक़ी सब जीतते हैं।',
        'हर बारी के बाद फ़ोन आगे दें, और चेहरे से कुछ पता न चलने दें!',
      ],
    },
  },
} as const satisfies GameInfo;
