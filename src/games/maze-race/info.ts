import type { GameInfo } from '../types';

export const mazeRace = {
  slug: 'maze-race',
  name: 'Maze Race',
  bangla: 'গোলকধাঁধা দৌড়',
  players: { min: 2, max: 4 },
  kinds: ['luck', 'brain'],
  level: 'easy',
  age: 6,
  trains: ['numbers'],
  text: {
    en: {
      about: 'Everybody runs through the same maze. Roll, find the way and be the first at the flag!',
      rules: [
        'Everybody starts in the top left corner. The flag is in the bottom right corner.',
        'Roll, then walk that many squares. Walls are in the way, and every game has a new maze.',
        'Tap a marked square to walk there. You may use the steps one after the other, and also walk back.',
        'You do not need the exact number to reach the flag.',
        'The round is played to the end, so several people can win together.',
      ],
    },
    bn: {
      about: 'সবাই একই গোলকধাঁধায় ছোটে। ছক্কা চালুন, পথ খুঁজুন, আর সবার আগে পতাকায় পৌঁছান!',
      rules: [
        'সবাই ওপরের বাঁ কোণ থেকে শুরু করে। পতাকা নিচের ডান কোণে।',
        'ছক্কা চালুন, তারপর তত ঘর হাঁটুন। পথে দেয়াল আছে, আর প্রতি খেলায় নতুন গোলকধাঁধা।',
        'দাগ দেওয়া ঘরে চাপ দিলে সেখানে যাবেন। ধাপগুলো ভাগ করে নেওয়া যায়, পেছনেও হাঁটা যায়।',
        'পতাকায় পৌঁছাতে ঠিক সংখ্যা লাগে না।',
        'রাউন্ড শেষ পর্যন্ত খেলা হয়, তাই কয়েকজন একসঙ্গেও জিততে পারে।',
      ],
    },
    es: {
      name: 'Carrera del laberinto',
      about: 'Todos corren por el mismo laberinto. ¡Tira, busca el camino y llega antes a la bandera!',
      rules: [
        'Todos salen de la esquina de arriba a la izquierda. La bandera está abajo a la derecha.',
        'Tira y avanza esa cantidad de casillas. Hay paredes en medio, y cada partida tiene un laberinto nuevo.',
        'Toca una casilla marcada para ir hasta ella. Puedes gastar los pasos poco a poco y también volver atrás.',
        'Para llegar a la bandera no hace falta el número exacto.',
        'La ronda se juega hasta el final, así que pueden ganar varios a la vez.',
      ],
    },
    pt: {
      name: 'Corrida do labirinto',
      about: 'Todos correm pelo mesmo labirinto. Jogue, ache o caminho e chegue primeiro à bandeira!',
      rules: [
        'Todos começam no canto de cima à esquerda. A bandeira fica no canto de baixo à direita.',
        'Jogue e ande essa quantidade de casas. Há paredes no caminho, e cada partida tem um labirinto novo.',
        'Toque em uma casa marcada para andar até ela. Você pode gastar os passos aos poucos e também voltar.',
        'Para chegar à bandeira não precisa do número exato.',
        'A rodada vai até o fim, então várias pessoas podem vencer juntas.',
      ],
    },
    hi: {
      name: 'भूलभुलैया की दौड़',
      about: 'सब एक ही भूलभुलैया में दौड़ते हैं। पासा फेंकें, रास्ता ढूँढें और सबसे पहले झंडे तक पहुँचें!',
      rules: [
        'सब ऊपर बाएँ कोने से शुरू करते हैं। झंडा नीचे दाएँ कोने में है।',
        'पासा फेंकें, फिर उतने खाने चलें। रास्ते में दीवारें हैं, और हर खेल में नई भूलभुलैया।',
        'निशान वाले खाने को छुएँ और वहाँ पहुँचें। क़दम थोड़े-थोड़े करके भी चल सकते हैं, और पीछे भी।',
        'झंडे तक पहुँचने के लिए ठीक वही अंक ज़रूरी नहीं।',
        'राउंड पूरा खेला जाता है, इसलिए कई लोग साथ जीत सकते हैं।',
      ],
    },
  },
} as const satisfies GameInfo;
