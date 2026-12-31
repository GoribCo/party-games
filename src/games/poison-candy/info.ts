import type { GameInfo } from '../types';

export const poisonCandy = {
  slug: 'poison-candy',
  name: 'Poison Candy',
  bangla: 'বিষ লজেন্স',
  players: { min: 2, max: 6 },
  kinds: ['fun'],
  level: 'easy',
  age: 8,
  text: {
    en: {
      about: 'Poison one candy in secret. Then take turns taking candies, and do not take a poisoned one!',
      rules: [
        'Pass the phone around. Each player marks one candy as poison, in secret, and hides it.',
        'Put the phone in the middle. Take one candy each in turn. A good one is yours, and the next player goes on.',
        'Whoever takes a poisoned candy is out. That can be anybody’s poison, even your own!',
        'The last player left wins. If two players poisoned the same candy, several can win together.',
        'In “Nobody knows”, the phone hides the poisons. There is one fewer than there are players.',
      ],
    },
    bn: {
      about: 'লুকিয়ে একটা লজেন্সে বিষ দিন। তারপর পালা করে লজেন্স তুলুন, বিষেরটা তুললেই আউট!',
      rules: [
        'ফোনটা হাতে হাতে ঘুরবে। সবাই লুকিয়ে একটা করে লজেন্সে বিষ দেবে, তারপর ঢেকে দেবে।',
        'ফোনটা মাঝখানে রাখুন। পালা করে একটা করে লজেন্স তুলুন। ভালো হলে সেটা আপনার, এরপর পরের জনের পালা।',
        'যে বিষ দেওয়া লজেন্স তুলবে, সে আউট। বিষ যারই দেওয়া হোক, নিজের হলেও!',
        'শেষ পর্যন্ত যে থাকবে, সে জিতবে। দুজন একই লজেন্সে বিষ দিলে কয়েকজন একসঙ্গে জিততে পারে।',
        '“কেউ জানে না” নিয়মে ফোন নিজেই বিষ লুকায়। যতজন খেলছে, বিষ তার চেয়ে একটা কম।',
      ],
    },
    es: {
      name: 'Caramelo envenenado',
      about: 'Envenena un caramelo en secreto. Después, tomad caramelos por turnos sin tocar el veneno.',
      rules: [
        'Pasad el teléfono. Cada persona marca en secreto un caramelo como veneno y lo esconde.',
        'Poned el teléfono en el centro. Por turnos, cada persona toma un caramelo. Si es bueno, se lo queda y sigue la siguiente.',
        'Quien toma un caramelo envenenado queda fuera. Vale el veneno de cualquiera, ¡también el propio!',
        'Gana la última persona que queda. Si dos envenenaron el mismo caramelo, pueden ganar varias a la vez.',
        'En «Nadie lo sabe», el teléfono esconde los venenos. Hay uno menos que personas.',
      ],
    },
    pt: {
      name: 'Doce envenenado',
      about: 'Envenene um doce em segredo. Depois, peguem doces um de cada vez, sem tocar no veneno.',
      rules: [
        'Passem o telefone. Cada pessoa marca em segredo um doce como veneno e o esconde.',
        'Coloquem o telefone no centro. Cada pessoa pega um doce na sua vez. Se for bom, fica com ele e a próxima continua.',
        'Quem pega um doce envenenado está fora. Vale o veneno de qualquer pessoa, até o próprio!',
        'Vence a última pessoa que sobrar. Se duas envenenaram o mesmo doce, várias podem vencer juntas.',
        'Em “Ninguém sabe”, o telefone esconde os venenos. Há um a menos que o número de pessoas.',
      ],
    },
    hi: {
      name: 'ज़हरीली टॉफ़ी',
      about: 'छिपकर एक टॉफ़ी में ज़हर डालें। फिर बारी-बारी से टॉफ़ी उठाएँ, ज़हर वाली उठाई तो आउट!',
      rules: [
        'फ़ोन बारी-बारी से सबको दें। हर कोई छिपकर एक टॉफ़ी में ज़हर डाले और फिर उसे ढक दे।',
        'फ़ोन बीच में रखें। बारी-बारी से एक टॉफ़ी उठाएँ। अच्छी निकली तो वह आपकी, फिर अगले की बारी।',
        'जो ज़हरीली टॉफ़ी उठाए, वह आउट। ज़हर किसी का भी हो, अपना भी!',
        'जो आख़िर तक बचे, वह जीतता है। दो लोगों ने एक ही टॉफ़ी में ज़हर डाला हो, तो कई लोग साथ जीत सकते हैं।',
        '“किसी को नहीं पता” में फ़ोन ख़ुद ज़हर छिपाता है। जितने खिलाड़ी हों, ज़हर उससे एक कम होता है।',
      ],
    },
  },
} as const satisfies GameInfo;
