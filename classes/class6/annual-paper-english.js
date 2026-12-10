/**
 * Class VI English (Poorvi) — Reproducible Term & Annual Examination Sample Paper Engine
 * Aligned strictly with:
 *   1. Bloom Public School, C-8 Vasant Kunj, New Delhi — English Syllabus & Sample Paper (2026–27)
 *      - Periodic Assessments (PA-1 & PA-2): 1 Hour | Max Marks: 25 | 12 Questions
 *      - Mid-Term & Annual Examination: 2.30 Hours | Max Marks: 60 | 31 Questions
 *   2. Official Term-Wise Syllabus (English_Poorvi_Syllabus.pdf):
 *      - PA-1: Unit 1 (A Bottle of Dew, The Raven and the Fox), Unit 2 (The Unlikely Best Friends);
 *              Nouns, Articles, Pronouns; Story & Paragraph Writing; Reading Comprehension.
 *      - Mid-Term: Units 1–3; Nouns, Articles, Pronouns, Adjectives, Verbs, Subject-Verb Agreement,
 *                  Tenses, Punctuation; Story, Paragraph, Formal & Informal Letters.
 *      - PA-2 (Page 4): Unit 4 (Change of Heart, The Winner, Yoga — A Way of Life),
 *                       Unit 5 (Hamara Bharat — Incredible India!);
 *                       Active & Passive Voice, Interjections, Adverbs, Prepositions, Conjunctions;
 *                       Essay Writing & Diary Entry; Reading Comprehension.
 *      - Annual: Full Units 1–5 + Direct/Indirect Speech, Phrases & Clauses, Sentence Types, Notice/Message.
 */
(function () {
  const ENGLISH_ANNUAL_BLUEPRINT = {
    schoolName: 'BLOOM PUBLIC SCHOOL',
    schoolAddress: 'C-8 Vasant Kunj, New Delhi',
    examTitle: 'ANNUAL EXAMINATION SAMPLE PAPER (2026–27)',
    subject: 'ENGLISH (POORVI)',
    classLabel: 'CLASS VI',
    duration: '2.30 Hr',
    maxMarks: 60,
    totalQuestions: 31,
    assessedChapters: [
      { num: 1, title: 'Unit 1: A Bottle of Dew', weightMarks: 10 },
      { num: 2, title: 'Unit 1: The Raven and the Fox', weightMarks: 10 },
      { num: 3, title: 'Unit 2: Rama to the Rescue', weightMarks: 10 },
      { num: 4, title: 'Unit 4: Sports & Wellness (Change of Heart, The Winner, Yoga)', weightMarks: 10 },
      { num: 5, title: 'Unit 5: Culture & Tradition (Hamara Bharat, The Kites, Ila Sachani)', weightMarks: 10 },
      { num: 6, title: 'Unit 5 & Grammar: Essay, Diary, Voice, Conjunctions', weightMarks: 10 }
    ],
    excludedChapters: [],
    termSyllabi: {
      PA1: { label: 'PA-1', title: 'PERIODIC ASSESSMENT – I (2026–27)', chapters: [1, 2, 3], maxMarks: 25, duration: '1 Hour', durationSec: 3600 },
      MIDTERM: { label: 'Mid-Term', title: 'MID-TERM EXAMINATION SAMPLE PAPER (2026–27)', chapters: [1, 2, 3, 4, 5, 6], maxMarks: 60, duration: '2.30 Hr', durationSec: 9000 },
      PA2: { label: 'PA-2', title: 'PERIODIC ASSESSMENT – II (2026–27)', chapters: [4, 5, 6], maxMarks: 25, duration: '1 Hour', durationSec: 3600 },
      ANNUAL: { label: 'Annual', title: 'ANNUAL EXAMINATION SAMPLE PAPER (2026–27)', chapters: [1, 2, 3, 4, 5, 6], maxMarks: 60, duration: '2.30 Hr', durationSec: 9000 }
    },
    instructions: [
      'i. All sections (Reading Comprehension, Grammar & Creative Writing, and Literature) are compulsory.',
      'ii. You may attempt any section at a time, but all questions of a section must be attempted in order.',
      'iii. Section A consists of 17 objective Grammar & Literature questions carrying 1 mark each.',
      'iv. Section B consists of 5 Very Short Answer Literature questions carrying 02 marks each (30–40 words).',
      'v. Section C consists of 5 Short Answer Literature questions carrying 03 marks each (60–80 words).',
      'vi. Section D consists of 2 Creative Writing tasks carrying 05 marks each (100–150 words) with internal choice.',
      'vii. Section E consists of 2 Reading Comprehension passages carrying 04 marks each with sub-parts.'
    ],

    // =========================================================================
    // SECTION A POOL: Grammar & Literature MCQs (1M each; PA-2 picks 6, Annual 17)
    // =========================================================================
    sectionAMcqPool: [
      // --- PA-2 SET A (6 MCQs: Active/Passive, Interjections, Adverbs, Prepositions, Conjunctions, Unit 4) ---
      {
        id: 'ea_pa2_mcq_1', set: 'A', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Active & Passive Voice] Choose the correct Passive Voice form of: "Prabhat won the badminton match."',
        options: [
          'A. The badminton match is won by Prabhat.',
          'B. The badminton match was won by Prabhat.',
          'C. The badminton match had won Prabhat.',
          'D. Prabhat was winning the badminton match.'
        ],
        correct: 1,
        ans: 'B. The badminton match was won by Prabhat. (Simple past active "won" changes to "was won" in passive voice).'
      },
      {
        id: 'ea_pa2_mcq_2', set: 'A', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Interjections] Select the correct interjection to express sudden joy: "____! Our school team has reached the finals."',
        options: [
          'A. Alas',
          'B. Hurrah',
          'C. Ouch',
          'D. Hush'
        ],
        correct: 1,
        ans: 'B. Hurrah! ("Hurrah" expresses joy or triumph; "Alas" expresses sorrow; "Ouch" expresses pain).'
      },
      {
        id: 'ea_pa2_mcq_3', set: 'A', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Adverbs] Identify the kind of adverb in bold: "She practises Surya Namaskar **regularly** every morning."',
        options: [
          'A. Adverb of Place',
          'B. Adverb of Frequency',
          'C. Adverb of Degree',
          'D. Interrogative Adverb'
        ],
        correct: 1,
        ans: 'B. Adverb of Frequency ("regularly" tells us how often the action happens).'
      },
      {
        id: 'ea_pa2_mcq_4', set: 'A', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Prepositions] Fill in the blank with the correct preposition: "Regular yoga keeps our mind and body ___ peace."',
        options: [
          'A. into',
          'B. at',
          'C. between',
          'D. upon'
        ],
        correct: 1,
        ans: 'B. at ("at peace" is the correct prepositional phrase).'
      },
      {
        id: 'ea_pa2_mcq_5', set: 'A', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Conjunctions] Choose the most suitable conjunction: "India has diverse languages and traditions, ___ its people stay united."',
        options: [
          'A. because',
          'B. yet',
          'C. unless',
          'D. if'
        ],
        correct: 1,
        ans: 'B. yet ("yet" shows contrast between diversity and unity).'
      },
      {
        id: 'ea_pa2_mcq_6', set: 'A', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 4: The Winner] In the poem "The Winner", who ultimately wins at the end of the evening game?',
        options: [
          'A. The fastest runner',
          'B. The neighbour’s team',
          'C. Night, as darkness brings play to a close',
          'D. The referee'
        ],
        correct: 2,
        ans: 'C. Night ("Night wins!" as evening darkness falls and the children must return home).'
      },

      // --- PA-2 SET B (6 MCQs: Active/Passive, Interjections, Adverbs, Prepositions, Conjunctions, Unit 5) ---
      {
        id: 'ea_pa2_mcq_7', set: 'B', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Active & Passive Voice] Identify the sentence written in the **Active Voice**:',
        options: [
          'A. A diary entry was written by Meera before bed.',
          'B. The national anthem is sung by the students.',
          'C. Surya noticed Prabhat’s changed behaviour.',
          'D. The prize was awarded by the Principal.'
        ],
        correct: 2,
        ans: 'C. Surya noticed Prabhat’s changed behaviour. (The subject "Surya" performs the action).'
      },
      {
        id: 'ea_pa2_mcq_8', set: 'B', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Interjections] Choose the sentence that uses an interjection of surprise or admiration:',
        options: [
          'A. Bravo! That was a graceful yogasana.',
          'B. Alas! We missed the morning train.',
          'C. Wow! How colourful the Ek Bharat programme looks!',
          'D. Shh! The library is a silent zone.'
        ],
        correct: 2,
        ans: 'C. Wow! How colourful the Ek Bharat programme looks! ("Wow" expresses wonder/surprise; "Bravo" expresses praise).'
      },
      {
        id: 'ea_pa2_mcq_9', set: 'B', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Adverbs] Fill in the blank with an Adverb of Manner: "The children breathed ____ during the pranayama session."',
        options: [
          'A. yesterday',
          'B. outside',
          'C. deeply',
          'D. very'
        ],
        correct: 2,
        ans: 'C. deeply (Describes *how* the children breathed).'
      },
      {
        id: 'ea_pa2_mcq_10', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Prepositions] Choose the correct preposition: "Artisans travelled ___ different states to showcase their crafts at the fair."',
        options: [
          'A. among',
          'B. from',
          'C. under',
          'D. beside'
        ],
        correct: 1,
        ans: 'B. from (Indicates origin/starting point of travel).'
      },
      {
        id: 'ea_pa2_mcq_11', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Conjunctions] Combine using the right conjunction: "You must practise steadily ___ you want to master any art."',
        options: [
          'A. although',
          'B. if',
          'C. nor',
          'D. yet'
        ],
        correct: 1,
        ans: 'B. if (Introduces the condition required to master an art).'
      },
      {
        id: 'ea_pa2_mcq_12', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 5: Hamara Bharat] What is the central message of "Hamara Bharat — Incredible India!"?',
        options: [
          'A. Only one festival should be celebrated across India',
          'B. India’s strength lies in its unity in diversity across states, crafts, and traditions',
          'C. Travelling abroad is better than exploring India',
          'D. Ancient crafts are no longer practised today'
        ],
        correct: 1,
        ans: 'B. India’s strength lies in its unity in diversity across states, art forms, and cultures.'
      },

      // --- PA-1 / MID-TERM / ANNUAL UNIT 1–3 MCQs ---
      {
        id: 'ea_ut1_mcq_1', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Grammar · Nouns] Identify the collective noun in: "The team celebrated their victory with great joy."',
        options: ['A. victory', 'B. joy', 'C. team', 'D. celebrated'],
        correct: 2,
        ans: 'C. team (Collective noun naming a group of players).'
      },
      {
        id: 'ea_ut1_mcq_2', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Grammar · Articles] Fill in the blanks: "Rama Natha visited ___ wise sage near ___ banyan tree."',
        options: ['A. a, the', 'B. an, a', 'C. the, an', 'D. an, the'],
        correct: 0,
        ans: 'A. a, the ("a wise sage" — general; "the banyan tree" — specific).'
      },
      {
        id: 'ea_ut1_mcq_3', set: 'A', ch: 2, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 1: The Raven and the Fox] Why did the Raven open his beak and lose the morsel?',
        options: [
          'A. He was frightened by the Fox',
          'B. He was deceived by the Fox’s flattery and tried to sing',
          'C. A strong wind blew it away',
          'D. He wanted to share it'
        ],
        correct: 1,
        ans: 'B. He was deceived by the Fox’s flattery and opened his beak in foolish pride.'
      },
      {
        id: 'ea_ut1_mcq_4', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 1: A Bottle of Dew] How did Rama Natha actually earn his wealth?',
        options: [
          'A. By turning copper into gold with magic potion',
          'B. By selling bananas grown through six years of hard work',
          'C. By borrowing coins from the sage',
          'D. By finding buried treasure'
        ],
        correct: 1,
        ans: 'B. By cultivating a large banana plantation through six years of hard work.'
      },
      {
        id: 'ea_ut1_mcq_5', set: 'A', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Grammar · Subject-Verb Agreement] Choose the correct verb: "Neither of the boys ___ ready for the race."',
        options: ['A. are', 'B. were', 'C. is', 'D. have'],
        correct: 2,
        ans: 'C. is ("Neither" takes a singular verb).'
      },
      {
        id: 'ea_ut1_mcq_6', set: 'A', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Grammar · Tenses] Identify the tense: "She will visit her grandmother next week."',
        options: ['A. Simple Present', 'B. Simple Past', 'C. Simple Future', 'D. Present Continuous'],
        correct: 2,
        ans: 'C. Simple Future ("will visit").'
      },
      {
        id: 'ea_ut1_mcq_7', set: 'B', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Grammar · Noun Gender] Write the feminine gender of "Actor":',
        options: ['A. Actoress', 'B. Actress', 'C. Actrix', 'D. Heroine'],
        correct: 1,
        ans: 'B. Actress.'
      },
      {
        id: 'ea_ut1_mcq_8', set: 'B', ch: 2, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Grammar · Pronouns] Identify the pronoun type in: "The girl **who** won the prize is my sister."',
        options: ['A. Demonstrative Pronoun', 'B. Relative Pronoun', 'C. Possessive Pronoun', 'D. Reflexive Pronoun'],
        correct: 1,
        ans: 'B. Relative Pronoun ("who" connects the clause to "the girl").'
      },
      {
        id: 'ea_ut1_mcq_9', set: 'B', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 2: Rama to the Rescue] How did the man and his wife alert the village kotwal?',
        options: [
          'A. By ringing a temple bell',
          'B. By calling out "Rama!" loudly to trick the thief',
          'C. By blowing a whistle',
          'D. By lighting a bonfire'
        ],
        correct: 1,
        ans: 'B. By loudly calling out "Rama!" (the kotwal’s name) as if naming their future child.'
      },
      {
        id: 'ea_ut1_mcq_10', set: 'A', ch: 2, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Grammar · Adjectives] Identify the adjective of quality in: "The short girl in the white dress is my friend."',
        options: ['A. girl', 'B. dress', 'C. short / white', 'D. friend'],
        correct: 2,
        ans: 'C. short / white (Adjectives of quality describing noun attributes).'
      },
      {
        id: 'ea_ut1_mcq_11', set: 'B', ch: 2, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Grammar · Pronouns] Choose the correct demonstrative pronoun: "___ is my umbrella, not yours."',
        options: ['A. These', 'B. Those', 'C. This', 'D. Who'],
        correct: 2,
        ans: 'C. This (Singular demonstrative pronoun).'
      },
      {
        id: 'ea_ut1_mcq_12', set: 'A', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Grammar · Verbs] Fill in the blank with the correct verb form: "He ___ football every evening."',
        options: ['A. play', 'B. plays', 'C. playing', 'D. played'],
        correct: 1,
        ans: 'B. plays (Singular subject "He" in simple present takes "-s").'
      },
      {
        id: 'ea_ut1_mcq_13', set: 'A', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Grammar · Punctuation] Choose the correctly punctuated sentence:',
        options: [
          'A. my favourite fruits are mangoes bananas and grapes',
          'B. My favourite fruits are mangoes, bananas and grapes.',
          'C. My favourite fruits are mangoes bananas, and grapes?',
          'D. my favourite fruits are mangoes, bananas and grapes!'
        ],
        correct: 1,
        ans: 'B. Capital letter at start, comma separating items in a list, and full stop at the end.'
      },
      {
        id: 'ea_ut1_mcq_14', set: 'B', ch: 4, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 2: The Chair] What made the grandfather’s invisible chair "special" for Mario?',
        options: [
          'A. It was made of rare teak wood',
          'B. Managing to sit on it revealed who his true friends were',
          'C. It could fly across the classroom',
          'D. It turned into gold'
        ],
        correct: 1,
        ans: 'B. When Mario fell, only his real friends (Goga, Julio, and Teresa) caught him, revealing true friendship.'
      },
      {
        id: 'ea_ut1_mcq_15', set: 'A', ch: 5, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 2: A Friend’s Prayer] What does the speaker pray for in "A Friend’s Prayer"?',
        options: [
          'A. Personal wealth and fame',
          'B. To be a better friend and cherish friendships with all their heart',
          'C. Winning every race',
          'D. Never having homework'
        ],
        correct: 1,
        ans: 'B. The speaker prays to care, share, and be a true, loving friend.'
      },
      {
        id: 'ea_ut1_mcq_16', set: 'B', ch: 5, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 3: Neem Baba] Why is the neem tree revered in Indian villages according to "Neem Baba"?',
        options: [
          'A. It only grows in deserts',
          'B. Every part—bark, leaves, twigs, and seeds—has medicinal and cooling uses',
          'C. Its wood cannot burn',
          'D. It bears apples'
        ],
        correct: 1,
        ans: 'B. Every part of the neem tree has healing, antiseptic, and shade-giving properties.'
      },
      {
        id: 'ea_ut1_mcq_17', set: 'A', ch: 6, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Literature · Poorvi Unit 3: What a Bird Thought!] How did the little bird’s view of the world change as it grew?',
        options: [
          'A. From thinking the world was pale blue, to green leaves, to realising the vast sky beyond',
          'B. It stayed inside its nest forever',
          'C. It thought the world was only made of sand',
          'D. It never noticed the trees'
        ],
        correct: 0,
        ans: 'A. First the shell, then the straw nest, then green leaves, and finally the vast open sky.'
      }
    ],

    sectionAAssertionPool: [],

    // =========================================================================
    // SECTION B POOL: Very Short Answer (2 Marks each; 30–40 words)
    // =========================================================================
    sectionBPool: [
      // PA-2 SET A
      {
        id: 'eb_pa2_1', set: 'A', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 4 · Change of Heart] Why was Prabhat unwilling to accept defeat at first, and what changed his mind?',
        hint: 'Recall how Prabhat cheated or avoided losing, and how watching Surya enjoy the game changed him.',
        ans: 'Prabhat could not bear losing and felt miserable even over small defeats. Watching Surya play cheerfully without worrying about winning or losing taught Prabhat that enjoying the game and playing fairly matter more than the scoreboard.'
      },
      {
        id: 'eb_pa2_2', set: 'A', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 4 · Yoga — A Way of Life] State two physical or mental benefits of practising yoga and pranayama daily.',
        hint: 'Think of flexibility, posture, breathing, concentration, and calmness.',
        ans: 'Daily yoga improves body flexibility, strength, and posture, while pranayama (mindful breathing) calms the nervous system, reduces stress, and sharpens concentration for studies.'
      },
      // PA-2 SET B
      {
        id: 'eb_pa2_3', set: 'B', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 4 · The Winner] Describe the mood of the children in the poem "The Winner" before night falls.',
        hint: 'Mention where they are playing and how their energy feels.',
        ans: 'The children are energetic, carefree, and excited as they run barefoot across the cool grass beside the neighbour’s creek, completely absorbed in their evening game until dusk settles.'
      },
      {
        id: 'eb_pa2_4', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 5 · Hamara Bharat] Name any two traditional Indian art or craft forms highlighted in "Hamara Bharat — Incredible India!" and the states they belong to.',
        hint: 'Recall Aipan (Uttarakhand), Kondapalli toys (Andhra Pradesh), Dhokra, or Coconut shell craft (Kerala).',
        ans: '1. Aipan folk art from Uttarakhand, drawn with rice paste on red-ochre walls/floors.\n2. Kondapalli wooden toys from Andhra Pradesh (or Coconut shell craft from Kerala).'
      },
      // MIDTERM / ANNUAL EXTRA (Units 1–3)
      {
        id: 'eb_mt_1', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Unit 1 · A Bottle of Dew] What trick did Sage Mahipati use to teach Rama Natha the value of hard work?',
        hint: 'Five litres of morning dew from banana leaves planted by his own hands.',
        ans: 'Sage Mahipati asked Rama Natha to plant banana trees himself and collect five litres of morning dew. By the time he collected it, his thriving plantation had already made him rich through honest labour.'
      },
      {
        id: 'eb_mt_2', set: 'A', ch: 2, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Unit 1 · The Raven and the Fox] What moral does the Fox teach the Raven at the end of the poem?',
        hint: 'Flattery and foolish pride.',
        ans: 'The Fox warns the Raven to ignore sweet flattery that feeds foolish pride, because vanity clouds judgement and leads to loss.'
      },
      {
        id: 'eb_mt_3', set: 'B', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 2 · Rama to the Rescue] Why was the thief confused when the husband and wife kept shouting "Rama!"?',
        hint: 'He didn’t know the village kotwal’s name was Rama.',
        ans: 'The thief thought the couple were merely arguing over naming their unborn child, not realising that "Rama" was the name of the alert village kotwal who would hear them and catch him.'
      },
      {
        id: 'eb_mt_4', set: 'A', ch: 4, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 2 · The Unlikely Best Friends] How did Gajaraj and Buntee show that true friendship goes beyond size or species?',
        hint: 'Recall how the elephant refused food when separated from the dog.',
        ans: 'Gajaraj the elephant and Buntee the stray dog shared food, playful baths, and deep affection; when separated, both stopped eating until they were reunited.'
      },
      {
        id: 'eb_mt_5', set: 'B', ch: 5, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 3 · Neem Baba] Mention any two medicinal uses of neem leaves or bark described in "Neem Baba".',
        hint: 'Skin protection, storing grains, or fever/antiseptic remedies.',
        ans: 'Neem leaves protect stored grains from insects and treat skin infections, while neem twigs and bark help maintain oral hygiene and soothe minor ailments.'
      }
    ],

    // =========================================================================
    // SECTION C POOL: Short Answer / Literature Extract (3 Marks each; 60–80 words)
    // =========================================================================
    sectionCPool: [
      // PA-2 SET A
      {
        id: 'ec_pa2_1', set: 'A', ch: 4, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 4 · Change of Heart & The Winner] Compare the idea of "winning" in "Change of Heart" and the poem "The Winner".',
        hint: 'Compare sportsmanship & joy of playing vs winning at any cost.',
        ans: 'In "Change of Heart", Prabhat learns that true victory lies in fair play, honesty, and enjoying the game rather than fearing defeat. Similarly, in "The Winner", the children’s joy comes from running and playing together on the cool evening grass—the only winner that stops them is "Night" bringing dusk.'
      },
      {
        id: 'ec_pa2_2', set: 'A', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 5 · Hamara Bharat & Grammar] (a) Why is India called "Incredible India" in the lesson "Hamara Bharat"? (2M)\n(b) Rewrite in Passive Voice: "Children celebrated Ek Bharat Shreshtha Bharat." (1M)',
        hint: 'Mention unity in diversity + "was celebrated by".',
        ans: '(a) India is called incredible because people across its diverse states speak different languages, wear distinct attire, and preserve unique folk arts and festivals, yet share a deep bond of unity and cultural pride (2M).\n(b) Ek Bharat Shreshtha Bharat was celebrated by the children (1M).'
      },
      // PA-2 SET B
      {
        id: 'ec_pa2_3', set: 'B', ch: 5, terms: ['PA2', 'ANNUAL'],
        q: '[Unit 4 · Yoga — A Way of Life] How does the lesson "Yoga — A Way of Life" explain yoga as more than just physical exercise?',
        hint: 'Mention WHO / harmony of mind, body, breath, and inner discipline.',
        ans: 'Yoga is described as a holistic way of life that unites the body, mind, and breath. Beyond physical postures (asanas), it includes mindful breathing (pranayama), healthy habits, concentration, and emotional balance, helping students stay calm, energetic, and respectful toward themselves and others.'
      },
      {
        id: 'ec_pa2_4', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        q: '[Grammar · Prepositions, Adverbs & Conjunctions] Do as directed (3 × 1M):\n(i) Fill in a preposition: "The athletes ran ___ the finish line." (towards / between)\n(ii) Underline the adverb: "She spoke politely to the guest."\n(iii) Join using a conjunction: "He was tired. He completed his diary entry."',
        hint: 'towards | politely | although/but.',
        ans: '(i) towards ("The athletes ran towards the finish line.") (1M)\n(ii) politely — Adverb of Manner (1M)\n(iii) Although he was tired, he completed his diary entry. (or: He was tired, yet/but he completed his diary entry.) (1M)'
      },
      // MIDTERM / ANNUAL EXTRA
      {
        id: 'ec_mt_1', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Unit 1 · A Bottle of Dew] What does the story "A Bottle of Dew" teach us about shortcuts versus sustained hard work?',
        hint: 'Madhumati and Rama Natha’s 6-year effort.',
        ans: 'The story teaches that there are no magical shortcuts to lasting success. Wealth and fulfilment come from sincerity, patience, and consistent hard work—just as Rama Natha and Madhumati earned gold coins by tending their banana plantation every day.'
      },
      {
        id: 'ec_mt_2', set: 'A', ch: 2, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        q: '[Unit 1 · The Raven and the Fox] Read the lines and answer:\n"Forget not that his voice was just a croak / He opened his beak, in his foolish pride—"\n(i) Why did the Raven forget his voice was a croak? (1M)\n(ii) What happened when he opened his beak? (1M)\n(iii) Find a word meaning "excessive self-importance". (1M)',
        hint: 'Flattery | morsel fell | pride.',
        ans: '(i) The Fox’s sweet flattery made him vain (1M).\n(ii) The morsel of food fell straight into the Fox’s waiting paws (1M).\n(iii) pride (1M).'
      },
      {
        id: 'ec_mt_3', set: 'B', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 2 · Rama to the Rescue] Explain how presence of mind helped the villager and his wife catch the thief without fighting him.',
        hint: 'They stayed calm and called the kotwal’s name loudly.',
        ans: 'Instead of panicking when they heard the thief, the couple stayed calm and cleverly pretended to argue about naming their future child "Rama"—loudly enough for the patrolling kotwal Rama to hear and rush to their house to arrest the thief.'
      },
      {
        id: 'ec_mt_4', set: 'A', ch: 6, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 2 · The Chair] Why did Mario’s grandfather give him an invisible chair instead of a real one? What did Mario discover?',
        hint: 'Testing true friendship at school.',
        ans: 'Mario’s grandfather wanted him to discover who his real friends were. When Mario tried to sit on the invisible chair at school and fell, most classmates laughed—only Goga, Julio, and Teresa rushed forward and held him up.'
      },
      {
        id: 'ec_mt_5', set: 'B', ch: 5, terms: ['MIDTERM', 'ANNUAL'],
        q: '[Unit 3 · What a Bird Thought!] Describe the three stages of the bird’s journey and what each stage symbolised about growing up.',
        hint: 'Shell -> nest -> leaves -> sky.',
        ans: 'First the bird lived in a small pale-blue shell, then a cosy straw nest, then among fluttering green leaves, and finally flew into the vast open sky—symbolising how curiosity and courage expand our understanding of the world.'
      }
    ],

    // =========================================================================
    // SECTION D POOL: Creative Writing (5 Marks each; 100–150 words; Internal OR)
    // =========================================================================
    sectionDPool: [
      // PA-2 SET A (Essay Writing OR Diary Entry)
      {
        id: 'ed_pa2_1', set: 'A', ch: 5, terms: ['PA2', 'ANNUAL'],
        choiceA: {
          q: '[Creative Writing · Essay Writing] Write a well-structured essay in 100–120 words on the topic: **"Yoga: A Key to a Healthy Mind and Body"**.',
          hint: 'Include Introduction (what yoga is), Body (asanas, pranayama, student benefits), and Conclusion.',
          ans: 'Marking Rubric (5 Marks): Format & Title (1M) + Content & Relevance—meaning of yoga, daily habits, mental calm, physical fitness (2.5M) + Expression, Grammar & Coherence (1.5M).'
        },
        choiceB: {
          q: '[Creative Writing · Diary Entry] You recently lost a match unfairly, or felt proud after playing fairly like Prabhat in "Change of Heart". Write a **Diary Entry** in 100–120 words expressing your feelings and what you learned.',
          hint: 'Include Date, Day, Time, "Dear Diary", first-person reflection, and sign-off.',
          ans: 'Marking Rubric (5 Marks): Diary Format—Date, Day, Time, Salutation (1M) + Personal Reflection & Lesson on sportsmanship (2.5M) + Tone, Tenses & Accuracy (1.5M).'
        }
      },
      // PA-2 SET B (Diary Entry OR Essay Writing)
      {
        id: 'ed_pa2_2', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        choiceA: {
          q: '[Creative Writing · Diary Entry] Your school organised an **"Ek Bharat Shreshtha Bharat"** cultural exhibition showcasing crafts, food, and folk dances from different Indian states. Write a **Diary Entry** in 100–120 words describing your experience.',
          hint: 'Date, Day, Time, "Dear Diary", stalls you visited, what amazed you, and conclusion.',
          ans: 'Marking Rubric (5 Marks): Diary Format (1M) + Vivid Details of cultural stalls & unity in diversity (2.5M) + Fluency & Grammar (1.5M).'
        },
        choiceB: {
          q: '[Creative Writing · Essay Writing] Write an essay in 100–120 words on **"Unity in Diversity — The Beauty of India"**.',
          hint: 'Discuss India’s languages, festivals, crafts, and shared national spirit.',
          ans: 'Marking Rubric (5 Marks): Title & Structure (1M) + Examples of Indian diversity & unity (2.5M) + Language & Accuracy (1.5M).'
        }
      },
      // PA-1 / MIDTERM / ANNUAL EXTRA
      {
        id: 'ed_mt_1', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        choiceA: {
          q: '[Creative Writing · Story Writing] Write a short story in 120–150 words beginning with: **"I was walking home from school when a stray puppy started following me..."** Give it a suitable title and moral.',
          hint: 'Title, beginning-middle-end, dialogues, and moral.',
          ans: 'Marking Rubric (5 Marks): Title & Moral (1M) + Plot & Creativity (2.5M) + Grammar & Cohesion (1.5M).'
        },
        choiceB: {
          q: '[Creative Writing · Paragraph Writing] Write a paragraph in 100–120 words on **"The Value of Hard Work"**.',
          hint: 'Connect to "A Bottle of Dew" and daily student habits.',
          ans: 'Marking Rubric (5 Marks): Topic Sentence & Structure (1M) + Supporting Ideas (2.5M) + Grammar & Vocabulary (1.5M).'
        }
      },
      {
        id: 'ed_mt_2', set: 'B', ch: 3, terms: ['MIDTERM', 'ANNUAL'],
        choiceA: {
          q: '[Creative Writing · Formal Letter] Write a letter to the Editor of a local newspaper in 100–120 words expressing concern about increasing noise pollution near schools.',
          hint: 'Sender address, Date, Receiver, Subject, Salutation, Body, Subscription.',
          ans: 'Marking Rubric (5 Marks): Formal Letter Format (1.5M) + Content & Solutions (2M) + Accuracy (1.5M).'
        },
        choiceB: {
          q: '[Creative Writing · Informal Letter] Write a letter to your cousin describing how you celebrated your favourite festival with family.',
          hint: 'Friendly tone, date, salutation, body paragraphs, warm closing.',
          ans: 'Marking Rubric (5 Marks): Informal Format (1M) + Engaging Details (2.5M) + Accuracy (1.5M).'
        }
      }
    ],

    // =========================================================================
    // SECTION E POOL: Reading Comprehension Passages (4 Marks each; 4 × 1M)
    // =========================================================================
    sectionEPool: [
      // PA-2 SET A
      {
        id: 'ee_pa2_1', set: 'A', ch: 5, terms: ['PA2', 'ANNUAL'],
        marks: 4,
        passage: 'Morning assembly at Green Valley School always begins with five minutes of silent breathing and simple stretching. Their sports coach believes that a calm mind learns faster than a rushed one. Students who once felt nervous before class tests noticed that slow, steady breathing helped them read questions carefully and avoid careless mistakes. Even during rainy days when outdoor games are paused, indoor yoga keeps every child active, balanced, and cheerful.',
        q: '(a) How does the morning assembly at Green Valley School begin? (1)\n(b) What did nervous students notice after practising slow, steady breathing? (1)\n(c) Why does the school practise indoor yoga on rainy days? (1)\n(d) Find a word from the passage that means "hurried". (1)',
        ans: '(a) With five minutes of silent breathing and simple stretching (1M).\n(b) They could read questions carefully and avoid careless mistakes (1M).\n(c) To keep every child active, balanced, and cheerful when outdoor games are paused (1M).\n(d) rushed (1M).'
      },
      // PA-2 SET B
      {
        id: 'ee_pa2_2', set: 'B', ch: 6, terms: ['PA2', 'ANNUAL'],
        marks: 4,
        passage: 'Every winter, artisans from across India gather at the National Craft Fair in New Delhi. At one stall, weavers from Assam display golden Muga silk, while a few steps away, potters from Rajasthan shape bright blue ceramic bowls. Visitors admire how each region uses local natural materials—bamboo, clay, coconut shells, or cotton—to create useful art. Though the artists speak many different mother tongues, their shared pride in craftsmanship brings everyone together like one big family.',
        q: '(a) Where do artisans gather every winter according to the passage? (1)\n(b) Name two states mentioned in the passage and one craft each is known for. (1)\n(c) What natural materials do artists use to create useful art? (1)\n(d) Find a word from the passage that means "a feeling of deep pleasure or satisfaction in one’s work". (1)',
        ans: '(a) At the National Craft Fair in New Delhi (1M).\n(b) Assam (golden Muga silk) and Rajasthan (bright blue ceramic bowls) (1M).\n(c) Bamboo, clay, coconut shells, and cotton (1M).\n(d) pride (1M).'
      },
      // PA-1 / MIDTERM / ANNUAL EXTRA
      {
        id: 'ee_mt_1', set: 'A', ch: 1, terms: ['PA1', 'MIDTERM', 'ANNUAL'],
        marks: 4,
        passage: 'Time is one of the most precious gifts we have, yet it is often neglected. Unlike money or possessions, time once lost can never be regained. Great men and women divided their day carefully, giving fixed hours to study, work, exercise, and rest. Those who postpone their duties find their burden piling up, whereas students who form disciplined habits early shape a bright future.',
        q: '(a) Why is time considered more precious than money? (1)\n(b) How did great men and women manage their day? (1)\n(c) What happens to people who postpone their duties? (1)\n(d) Find a word from the passage meaning "to put off to a later time". (1)',
        ans: '(a) Because time once lost can never be regained (1M).\n(b) They divided their day carefully with fixed hours for study, work, exercise, and rest (1M).\n(c) Their burden keeps piling up (1M).\n(d) postpone (1M).'
      },
      {
        id: 'ee_mt_2', set: 'B', ch: 2, terms: ['MIDTERM', 'ANNUAL'],
        marks: 4,
        passage: 'Rima surveyed 100 Class VI students about their holiday hobbies. Out of 100, 30 students loved playing outdoor games, 20 watched television, 18 played video games, 15 read books, 10 enjoyed painting, and 7 practised gardening. Her teacher was pleased that healthy outdoor and creative hobbies outnumbered passive screen time.',
        q: '(a) How many students took part in Rima’s survey? (1)\n(b) Which two hobbies together were preferred by 45% of the students? (1)\n(c) Why was the teacher pleased with the survey results? (1)\n(d) Suggest one healthy hobby of your own. (1)',
        ans: '(a) 100 students (1M).\n(b) Playing outdoor games (30%) + Reading books (15%) = 45% (1M).\n(c) Because healthy outdoor and creative hobbies outnumbered passive screen time (1M).\n(d) Cycling / swimming / sketching / nature journaling (any valid hobby) (1M).'
      }
    ]
  };

  registerExamBlueprint('6', 'ENGLISH', ENGLISH_ANNUAL_BLUEPRINT);
})();
