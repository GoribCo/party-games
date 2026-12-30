import type { GameInfo } from '../types';

export const chorDakat = {
  slug: 'chor-dakat',
  name: 'Chor Dakat',
  bangla: 'চোর ডাকাত',
  players: { min: 2, max: 4 },
  computer: true,
  text: {
    en: {
      about: 'Chor Dakat Babu Police: take a secret chit, then the Police must find the thief.',
      rules: [
        'Four folded chits lie on the table: Babu, Police, Dakat (robber) and Chor (thief). Pass the phone around. Each player takes one, looks in secret and hides it.',
        'Babu and Police show their chits. The Police must find the Chor in one round and the Dakat in the next.',
        'Babu gets 100 points, Police 80, Dakat 60 and Chor 40. Whoever the Police find gets 0. If the Police are wrong, they get 0 instead.',
        'After the last round, the most points wins. The computer plays any empty seats.',
      ],
    },
    bn: {
      about: 'চোর ডাকাত বাবু পুলিশ: লুকিয়ে একটা চিরকুট তুলুন, তারপর পুলিশকে চোর ধরতে হবে।',
      rules: [
        'চারটা ভাঁজ করা চিরকুট থাকে: বাবু, পুলিশ, ডাকাত আর চোর। ফোনটা হাতে হাতে ঘুরবে। সবাই একটা করে তুলে লুকিয়ে দেখে আবার ঢেকে রাখবে।',
        'বাবু আর পুলিশ নিজেদের চিরকুট দেখায়। পুলিশকে এক রাউন্ডে চোর, পরের রাউন্ডে ডাকাত খুঁজে বের করতে হয়।',
        'বাবু পায় ১০০ পয়েন্ট, পুলিশ ৮০, ডাকাত ৬০ আর চোর ৪০। পুলিশ যাকে ঠিকমতো ধরে, সে পায় ০। পুলিশ ভুল করলে পুলিশই পায় ০।',
        'শেষ রাউন্ডের পর যার পয়েন্ট বেশি, সে জেতে। খালি জায়গায় কম্পিউটার খেলে।',
      ],
    },
    es: {
      about: 'Toma un papelito en secreto; después, la policía tiene que encontrar al ladrón.',
      rules: [
        'Hay cuatro papelitos doblados: Babu (señor), Police (policía), Dakat (bandido) y Chor (ladrón). Pasad el teléfono: cada uno toma un papelito, lo mira en secreto y lo esconde.',
        'Babu y Police enseñan su papelito. Police debe encontrar al Chor en una ronda y al Dakat en la siguiente.',
        'Babu gana 100 puntos, Police 80, Dakat 60 y Chor 40. Quien es descubierto se queda con 0. Si Police se equivoca, es Police quien se queda con 0.',
        'Después de la última ronda, gana quien tiene más puntos. El ordenador ocupa los asientos libres.',
      ],
    },
    pt: {
      about: 'Pegue um papelzinho em segredo; depois, a polícia precisa encontrar o ladrão.',
      rules: [
        'Há quatro papéis dobrados: Babu (senhor), Police (polícia), Dakat (bandido) e Chor (ladrão). Passem o telefone: cada um pega um papel, olha em segredo e esconde.',
        'Babu e Police mostram seus papéis. Police precisa encontrar o Chor em uma rodada e o Dakat na seguinte.',
        'Babu ganha 100 pontos, Police 80, Dakat 60 e Chor 40. Quem é descoberto fica com 0. Se Police errar, é Police quem fica com 0.',
        'Depois da última rodada, vence quem tem mais pontos. O computador ocupa os lugares vazios.',
      ],
    },
    hi: {
      about: 'चोर डाकू बाबू पुलिस: छिपकर एक पर्ची उठाएँ, फिर पुलिस को चोर ढूँढना है।',
      rules: [
        'चार मुड़ी हुई पर्चियाँ होती हैं: बाबू, पुलिस, डाकू और चोर। फ़ोन बारी-बारी से सबको दें। हर कोई एक पर्ची उठाए, छिपकर देखे और फिर ढक दे।',
        'बाबू और पुलिस अपनी पर्ची दिखाते हैं। पुलिस को एक राउंड में चोर और अगले में डाकू ढूँढना होता है।',
        'बाबू को 100 अंक, पुलिस को 80, डाकू को 60 और चोर को 40 मिलते हैं। जो पकड़ा जाए, उसे 0 मिलता है। पुलिस ग़लत हो तो पुलिस को 0 मिलता है।',
        'आख़िरी राउंड के बाद जिसके सबसे ज़्यादा अंक हों, वह जीतता है। ख़ाली जगहों पर कंप्यूटर खेलता है।',
      ],
    },
  },
} as const satisfies GameInfo;
