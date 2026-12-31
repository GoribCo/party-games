import type { GameInfo } from '../types';

export const wordLadder = {
  slug: 'word-ladder',
  name: 'Word Ladder',
  bangla: 'শব্দের মই',
  players: { min: 1, max: 6 },
  kinds: ['brain'],
  level: 'middle',
  age: 8,
  trains: ['words'],
  text: {
    en: {
      about: 'Turn one word into another, one letter at a time.',
      rules: [
        'You start with a word and have to reach another one, for example from COLD to WARM.',
        'Tap a letter, and you see letters that make a word there. Choose one. Every step is a word: COLD, CORD, WORD, WARD, WARM.',
        'A letter that is already right is green and has a line under it. Sometimes it has to change again on the way.',
        'Together: one ladder, and everybody changes a letter in turn. A hint shows which letter to change.',
        'Race: everybody has a ladder of their own with the same number of steps. Whoever reaches the goal first wins. The round is always finished, and after 15 rounds whoever is closest wins.',
      ],
    },
    bn: {
      about: 'প্রতিবার একটা অক্ষর বদলে এক শব্দ থেকে আরেক শব্দে যান।',
      rules: [
        'একটা শব্দ দিয়ে শুরু, আর পৌঁছাতে হবে আরেকটা শব্দে, যেমন “মালা” থেকে “কথা”।',
        'একটা অক্ষর ছুঁলে দেখবেন, সেখানে কোন কোন অক্ষর বসালে শব্দ হয়। একটা বেছে নিন। প্রতি ধাপেই একটা শব্দ: মালা, মাথা, কথা। কার-চিহ্নসহ অক্ষর একটাই ধরা হয়।',
        'যে অক্ষর আগেই ঠিক, সেটা সবুজ আর নিচে দাগ দেওয়া। পথে সেটাও আবার বদলাতে হতে পারে।',
        'সবাই মিলে: একটাই মই, পালা করে একটা অক্ষর বদলান। কোন অক্ষর বদলাবেন, ইশারা সেটা দেখায়।',
        'দৌড়: প্রত্যেকের নিজের মই, ধাপ সমান। যে আগে লক্ষ্যে পৌঁছায়, সে জেতে। রাউন্ড সবসময় শেষ হয়, আর ১৫ রাউন্ডের পর যে সবচেয়ে কাছে, সে জেতে।',
      ],
    },
    es: {
      name: 'Escalera de palabras',
      about: 'Convierte una palabra en otra, cambiando una letra cada vez.',
      rules: [
        'Empiezas con una palabra y tienes que llegar a otra, por ejemplo de GATO a PERA.',
        'Toca una letra y verás letras que forman una palabra ahí. Elige una. Cada paso es una palabra: GATO, PATO, PATA, RATA…',
        'Una letra que ya está bien es verde y va subrayada. A veces tiene que cambiar otra vez por el camino.',
        'Juntos: una escalera, y cada uno cambia una letra por turnos. La pista enseña qué letra cambiar.',
        'Carrera: cada uno tiene su escalera con los mismos pasos. Gana quien llega antes a la meta. La ronda siempre se termina, y después de 15 rondas gana quien esté más cerca.',
      ],
    },
    pt: {
      name: 'Escada de palavras',
      about: 'Transforme uma palavra em outra, uma letra por vez.',
      rules: [
        'Você começa com uma palavra e precisa chegar a outra, por exemplo de GATO a BOLA.',
        'Toque em uma letra e veja letras que formam uma palavra ali. Escolha uma. Cada passo é uma palavra: GATO, PATO, PATA, LATA…',
        'Uma letra que já está certa fica verde e sublinhada. Às vezes ela precisa mudar de novo no caminho.',
        'Juntos: uma escada, e cada um muda uma letra na sua vez. A dica mostra qual letra mudar.',
        'Corrida: cada um tem a sua escada com o mesmo número de passos. Vence quem chegar primeiro. A rodada sempre termina, e depois de 15 rodadas vence quem estiver mais perto.',
      ],
    },
    hi: {
      name: 'शब्दों की सीढ़ी',
      about: 'हर बार एक अक्षर बदलकर एक शब्द से दूसरे शब्द तक पहुँचें।',
      rules: [
        'एक शब्द से शुरू करके दूसरे तक पहुँचना है, जैसे “माला” से “पानी”।',
        'एक अक्षर छूने पर दिखता है कि वहाँ कौन-से अक्षर रखने से शब्द बनता है। एक चुनें। हर क़दम पर एक शब्द: माला, माली, नाली, नानी, पानी। मात्रा के साथ अक्षर एक ही गिना जाता है।',
        'जो अक्षर पहले से सही है, वह हरा है और उसके नीचे लकीर है। रास्ते में उसे भी फिर बदलना पड़ सकता है।',
        'सब मिलकर: एक सीढ़ी, और बारी-बारी से सब एक अक्षर बदलते हैं। इशारा बताता है कि कौन-सा अक्षर बदलना है।',
        'दौड़: हर एक की अपनी सीढ़ी, क़दम बराबर। मंज़िल पर पहले पहुँचने वाला जीतता है। राउंड हमेशा पूरा होता है, और 15 राउंड के बाद जो सबसे पास हो, वह जीतता है।',
      ],
    },
  },
} as const satisfies GameInfo;
