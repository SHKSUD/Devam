/**
 * Devam French Language Starter Pack (Alphabet & Accents, Greetings, Numbers, Classroom Phrases)
 * Registered cleanly via registerConcepts('6', 'FRENCH', ...) — zero window.* data leaks.
 * Ready for Mind Maps, Pronunciation (fr-FR), and future Whiteboard/Quiz expansion.
 */
(function () {
  if (typeof registerConcepts !== 'function') return;

  const FRENCH_CONCEPTS = {
    1: [
      {
        id: 'fr_ch1_vowels',
        title: 'Les voyelles (a, e, i, o, u, y)',
        summary: 'Six French vowels — clear, tense, and steady sounds.',
        explanation: 'a (ah) · e (uh) · i (ee) · o (oh) · u (rounded lips saying "ee") · y (ee). Unlike English, French vowels do not slide into diphthongs.',
        example: 'ami (friend) · école (school) · lune (moon)',
        speakText: 'a, e, i, o, u, y. ami, école, lune.',
        formula: 'a · e · i · o · u · y'
      },
      {
        id: 'fr_ch1_accents',
        title: 'Les accents (é, è, ê, ç)',
        summary: 'Accent marks change pronunciation and meaning.',
        explanation: 'é (accent aigu — "ay" as in café) · è / ê (accent grave / circonflexe — "eh" as in mère) · ç (cédille — soft "s" sound before a, o, u as in garçon).',
        example: 'café (coffee) · mère (mother) · garçon (boy)',
        speakText: 'café, mère, garçon, français.',
        formula: 'é · è · ê · ç'
      }
    ],
    2: [
      {
        id: 'fr_ch2_daily',
        title: 'Bonjour · Bonsoir · Au revoir',
        summary: 'Everyday time-of-day greetings.',
        explanation: 'Bonjour (hello / good morning) · Bonsoir (good evening) · Bonne nuit (good night) · Salut (hi / bye, friendly) · Au revoir (goodbye).',
        example: 'Bonjour ! Comment ça va ? (Hello! How are you?)',
        speakText: 'Bonjour. Bonsoir. Bonne nuit. Salut. Au revoir.',
        formula: 'Morning / Evening / Night / Bye'
      },
      {
        id: 'fr_ch2_polite',
        title: 'Merci · S’il vous plaît · Pardon',
        summary: 'Polite magic words for everyday French.',
        explanation: 'Merci beaucoup (thank you very much) · De rien (you are welcome) · S’il vous plaît (please, polite) · Excusez-moi / Pardon (excuse me / sorry).',
        example: 'Merci beaucoup ! De rien.',
        speakText: 'Merci beaucoup. De rien. S’il vous plaît. Excusez-moi. Pardon.',
        formula: 'Polite everyday essentials'
      }
    ],
    3: [
      {
        id: 'fr_ch3_one_to_five',
        title: '1–5: un · deux · trois · quatre · cinq',
        summary: 'First five numbers in French.',
        explanation: '1 un · 2 deux · 3 trois · 4 quatre · 5 cinq. Notice silent final letters in deux (dø) and trois (trwa).',
        example: 'un, deux, trois, quatre, cinq',
        speakText: 'un, deux, trois, quatre, cinq.',
        formula: '1–5'
      },
      {
        id: 'fr_ch3_six_to_ten',
        title: '6–10: six · sept · huit · neuf · dix',
        summary: 'Numbers 6 through 10 and tens up to 100.',
        explanation: '6 six · 7 sept · 8 huit · 9 neuf · 10 dix. Key tens: vingt (20), trente (30), quarante (40), cinquante (50), cent (100).',
        example: 'vingt, trente, quarante, cinquante, cent',
        speakText: 'six, sept, huit, neuf, dix. vingt. cent.',
        formula: '10 = dix · 100 = cent'
      }
    ],
    4: [
      {
        id: 'fr_ch4_intro',
        title: 'Se présenter (Self-Introduction)',
        summary: 'How to introduce yourself politely.',
        explanation: 'Bonjour ! Je m’appelle [name]. (Hello! My name is [name].) · Enchanté(e) ! (Nice to meet you!) · J’ai onze ans. (I am 11 years old.)',
        example: 'Bonjour ! Je m’appelle Devam. Enchanté !',
        speakText: 'Bonjour ! Je m’appelle Devam. Enchanté !',
        formula: 'Je m’appelle [Name]'
      },
      {
        id: 'fr_ch4_classroom',
        title: 'Classroom Phrases',
        summary: 'Ask a teacher to repeat or speak slowly.',
        explanation: 'Répétez, s’il vous plaît (Please repeat) · Plus lentement, s’il vous plaît (More slowly, please) · J’ai compris (I understand).',
        example: 'J’ai une question (I have a question)',
        speakText: 'Répétez, s’il vous plaît. Plus lentement, s’il vous plaît. J’ai compris.',
        formula: 'Ask · Repeat · Slow down'
      }
    ]
  };

  registerConcepts('6', 'FRENCH', FRENCH_CONCEPTS);

  if (typeof CLASS_DATA !== 'undefined' && CLASS_DATA['6']) {
    CLASS_DATA['6'].languagePacks = CLASS_DATA['6'].languagePacks || {};
    CLASS_DATA['6'].languagePacks.FRENCH = {
      id: 'FRENCH',
      name: 'French (Français)',
      shortName: 'French',
      book: 'Starter Pack · Alphabet & Basics',
      accent: '#2DD4BF',
      chapters: [
        'Alphabet & Accents (é, è, ê, ç)',
        'Everyday Greetings',
        'Numbers & Counting (1–100)',
        'Self-Introduction & Classroom Phrases'
      ]
    };
  }
})();
