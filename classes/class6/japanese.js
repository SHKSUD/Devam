/**
 * Devam Japanese Language Starter Pack (Hiragana, Greetings, Numbers, Classroom Phrases)
 * Registered cleanly via registerConcepts('6', 'JAPANESE', ...) — zero window.* data leaks.
 * Ready for Mind Maps, Pronunciation (ja-JP), and future Whiteboard/Quiz expansion.
 */
(function () {
  if (typeof registerConcepts !== 'function') return;

  const JAPANESE_CONCEPTS = {
    1: [
      {
        id: 'jp_ch1_vowels',
        title: 'あ い う え お (Vowels)',
        summary: 'Five foundational Hiragana vowel sounds — always pure and short.',
        explanation: 'あ (a as in father) · い (i as in see) · う (u as in moon) · え (e as in bed) · お (o as in more). Every Japanese syllable is built from these 5 vowels.',
        example: 'あい (ai — love) · いえ (ie — house) · うえ (ue — up)',
        speakText: 'あ、い、う、え、お。あい、いえ、うえ。',
        formula: 'a · i · u · e · o'
      },
      {
        id: 'jp_ch1_k_row',
        title: 'か き く け こ (K-Row)',
        summary: 'Combine K with the five pure vowels.',
        explanation: 'か (ka) · き (ki) · く (ku) · け (ke) · こ (ko). Add two small strokes (dakuten ゛) to voice them as が ぎ ぐ げ ご (ga gi gu ge go).',
        example: 'かき (kaki — persimmon) · いけ (ike — pond) · ここ (koko — here)',
        speakText: 'か、き、く、け、こ。かき、いけ、ここ。',
        formula: 'K + a/i/u/e/o'
      },
      {
        id: 'jp_ch1_s_row',
        title: 'さ し す せ そ (S-Row)',
        summary: 'Note し is pronounced "shi", not "si".',
        explanation: 'さ (sa) · し (shi) · す (su) · せ (se) · そ (so). Voiced version: ざ じ ず ぜ ぞ (za ji zu ze zo).',
        example: 'すし (sushi) · かさ (kasa — umbrella) · そこ (soko — there)',
        speakText: 'さ、し、す、せ、そ。すし、かさ、そこ。',
        formula: 'sa · shi · su · se · so'
      }
    ],
    2: [
      {
        id: 'jp_ch2_daily',
        title: 'おはよう · こんにちは · こんばんは',
        summary: 'Time-of-day greetings (Aisatsu).',
        explanation: 'おはようございます (ohayō gozaimasu — polite good morning) · こんにちは (konnichiwa — hello / good afternoon) · こんばんは (konbanwa — good evening).',
        example: 'おはよう (casual morning) · おやすみなさい (good night)',
        speakText: 'おはようございます。こんにちは。こんばんは。おやすみなさい。',
        formula: 'Morning / Day / Evening / Night'
      },
      {
        id: 'jp_ch2_polite',
        title: 'ありがとう · すみません',
        summary: 'Thank you, excuse me, and sorry.',
        explanation: 'ありがとうございます (arigatō gozaimasu — thank you politely) · すみません (sumimasen — excuse me / I am sorry) · ごめんなさい (gomen nasai — sorry, friendly).',
        example: 'どういたしまして (dō itashimashite — you are welcome)',
        speakText: 'ありがとうございます。すみません。ごめんなさい。どういたしまして。',
        formula: 'Polite everyday essentials'
      }
    ],
    3: [
      {
        id: 'jp_ch3_one_to_five',
        title: '1–5: いち · に · さん · よん · ご',
        summary: 'First five numbers in Japanese.',
        explanation: '1 いち (ichi) · 2 に (ni) · 3 さん (san) · 4 よん / し (yon / shi) · 5 ご (go). Use よん for everyday counting.',
        example: 'いち、に、さん、よん、ご (1, 2, 3, 4, 5)',
        speakText: 'いち、に、さん、よん、ご。',
        formula: '1–5'
      },
      {
        id: 'jp_ch3_six_to_ten',
        title: '6–10: ろく · なな · はち · きゅう · じゅう',
        summary: 'Numbers 6 through 10 and combining up to 99.',
        explanation: '6 ろく (roku) · 7 なな / しち (nana / shichi) · 8 はち (hachi) · 9 きゅう (kyū) · 10 じゅう (jū). To make 12: じゅうに (10 + 2). To make 25: にじゅうご (2×10 + 5).',
        example: 'じゅういち (11) · にじゅう (20) · ひゃく (100)',
        speakText: 'ろく、なな、はち、きゅう、じゅう。ひゃく。',
        formula: '10 = じゅう · 100 = ひゃく'
      }
    ],
    4: [
      {
        id: 'jp_ch4_intro',
        title: 'Self-Introduction (じこしょうかい)',
        summary: 'How to introduce yourself politely.',
        explanation: 'はじめまして (hajimemashite — nice to meet you) · わたしは [name] です (watashi wa [name] desu — I am [name]) · よろしく おねがいします (pleased to meet you).',
        example: 'はじめまして。わたしは デバム です。よろしく おねがいします。',
        speakText: 'はじめまして。わたしはデバムです。よろしくおねがいします。',
        formula: 'わたしは [Name] です'
      },
      {
        id: 'jp_ch4_classroom',
        title: 'Classroom Phrases',
        summary: 'Ask a teacher to repeat or speak slowly.',
        explanation: 'もういちど おねがいします (mō ichido onegai shimasu — please say that once more) · ゆっくり おねがいします (yukkuri onegai shimasu — please speak slowly) · わかりました (wakarimashita — I understand).',
        example: 'しつもんが あります (shitsumon ga arimasu — I have a question)',
        speakText: 'もういちど おねがいします。ゆっくり おねがいします。わかりました。',
        formula: 'Ask · Repeat · Slow down'
      }
    ]
  };

  registerConcepts('6', 'JAPANESE', JAPANESE_CONCEPTS);

  // Register lightweight metadata for Mind Maps & Language Studio without breaking NCERT PDF checks
  if (typeof CLASS_DATA !== 'undefined' && CLASS_DATA['6']) {
    CLASS_DATA['6'].languagePacks = CLASS_DATA['6'].languagePacks || {};
    CLASS_DATA['6'].languagePacks.JAPANESE = {
      id: 'JAPANESE',
      name: 'Japanese (日本語)',
      shortName: 'Japanese',
      book: 'Starter Pack · Hiragana & Basics',
      accent: '#E11D48',
      chapters: [
        'Hiragana Basics (Vowels, K & S Rows)',
        'Everyday Greetings (Aisatsu)',
        'Numbers & Counting (1–100)',
        'Self-Introduction & Classroom Phrases'
      ]
    };
  }
})();
