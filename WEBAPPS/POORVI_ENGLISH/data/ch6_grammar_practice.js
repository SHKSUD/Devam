window.ENG_STEP_SOLVER_DATA = window.ENG_STEP_SOLVER_DATA || {};
window.ENG_STEP_SOLVER_DATA['6'] = {
  title: 'Step-by-Step English · Grammar Practice (Voice, Adverbs, Conjunctions)',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'e6_l1_q1', level: 1, tag: 'Voice · Identify',
      question: 'Is this sentence Active or Passive? "Rama Natha planted banana trees."',
      hint: 'Subject (Rama Natha) is DOING the action → Active.',
      shape: { type: 'vocab_card', word: 'Active Voice', meaning: 'Subject DOES action' },
      steps: [
        { label: 'Find Subject', text: 'Subject: "Rama Natha".' },
        { label: 'Check Role', text: 'He is performing the action "planted".' },
        { label: 'Final Answer', text: 'Active Voice — the subject (Rama Natha) performs the action.' }
      ],
      distractors: [{ text: 'Passive Voice because it is past tense.', why: 'Tense doesn’t make a sentence passive; the subject doing the action means Active.' }]
    },
    {
      id: 'e6_l1_q2', level: 1, tag: 'Voice · Identify',
      question: 'Is this sentence Active or Passive? "The morsel was dropped by the Raven."',
      hint: 'Look for "was + V3 + by ..." → Passive.',
      shape: { type: 'vocab_card', word: 'Passive Voice', meaning: 'was dropped by ...' },
      steps: [
        { label: 'Find Subject', text: 'Subject: "The morsel" (it receives the action).' },
        { label: 'Spot Pattern', text: 'Pattern: "was dropped by" (be + V3 + by).' },
        { label: 'Final Answer', text: 'Passive Voice — the morsel receives the action.' }
      ],
      distractors: [{ text: 'Active Voice because the morsel dropped itself.', why: '"was dropped by the Raven" clearly marks Passive Voice.' }]
    },
    {
      id: 'e6_l1_q3', level: 1, tag: 'Adverb · Identify',
      question: 'Pick the adverb: "The thief crept silently into the dark room."',
      hint: 'Ask HOW did the thief creep?',
      shape: { type: 'vocab_card', word: 'Adverb of Manner', meaning: 'silently (how)' },
      steps: [
        { label: 'Find Verb', text: 'Action verb: "crept".' },
        { label: 'Ask "How?"', text: 'How did he creep? → "silently".' },
        { label: 'Final Answer', text: 'Adverb: "silently" (adverb of manner).' }
      ],
      distractors: [{ text: 'Adverb: "dark".', why: '"Dark" describes the noun "room", so it is an adjective.' }]
    },
    {
      id: 'e6_l1_q4', level: 1, tag: 'Adverb · Time',
      question: 'Pick the adverb of time: "We will revise Grammar tomorrow."',
      hint: 'Ask WHEN will we revise?',
      shape: { type: 'vocab_card', word: 'Adverb of Time', meaning: 'tomorrow (when)' },
      steps: [
        { label: 'Find Verb', text: 'Verb: "will revise".' },
        { label: 'Ask "When?"', text: 'When? → "tomorrow".' },
        { label: 'Final Answer', text: 'Adverb of time: "tomorrow".' }
      ],
      distractors: [{ text: 'Adverb: "Grammar".', why: 'Grammar is a noun (object).' }]
    },
    {
      id: 'e6_l1_q5', level: 1, tag: 'Adverb · Place',
      question: 'Pick the adverb of place: "The children played outside."',
      hint: 'Ask WHERE did they play?',
      shape: { type: 'vocab_card', word: 'Adverb of Place', meaning: 'outside (where)' },
      steps: [
        { label: 'Find Verb', text: 'Verb: "played".' },
        { label: 'Ask "Where?"', text: 'Where? → "outside".' },
        { label: 'Final Answer', text: 'Adverb of place: "outside".' }
      ],
      distractors: [{ text: 'Adverb: "children".', why: 'Children is a noun.' }]
    },
    {
      id: 'e6_l1_q6', level: 1, tag: 'Conjunction · and',
      question: 'Fill in the best conjunction (and / but / or): "Prabhat played badminton ___ Surya smiled."',
      hint: 'Both ideas add together cleanly → "and".',
      shape: { type: 'vocab_card', word: 'Conjunction: and', meaning: 'adds ideas together' },
      steps: [
        { label: 'Compare Ideas', text: 'Two simple actions happening together.' },
        { label: 'Choose Joiner', text: 'Use "and" to add ideas.' },
        { label: 'Final Answer', text: 'Prabhat played badminton and Surya smiled.' }
      ],
      distractors: [{ text: 'Use "or" because they are choices.', why: 'They are not alternatives; use "and".' }]
    },
    {
      id: 'e6_l1_q7', level: 1, tag: 'Conjunction · but',
      question: 'Fill in (and / but / or): "The copper stayed copper, ___ the gold coins shone brightly."',
      hint: 'Two contrasting ideas → "but".',
      shape: { type: 'vocab_card', word: 'Conjunction: but', meaning: 'shows contrast' },
      steps: [
        { label: 'Check Relation', text: 'Copper did NOT turn to gold vs. gold coins shone.' },
        { label: 'Choose Joiner', text: 'Use "but" for contrast.' },
        { label: 'Final Answer', text: 'The copper stayed copper, but the gold coins shone brightly.' }
      ],
      distractors: [{ text: 'Use "and" because both mean the same.', why: 'These two facts contrast each other — use "but".' }]
    },
    {
      id: 'e6_l1_q8', level: 1, tag: 'Conjunction · or',
      question: 'Fill in (and / but / or): "Would you like to read prose ___ poetry today?"',
      hint: 'Choice between two options → "or".',
      shape: { type: 'vocab_card', word: 'Conjunction: or', meaning: 'shows choice' },
      steps: [
        { label: 'Check Relation', text: 'Offering two alternatives: prose / poetry.' },
        { label: 'Choose Joiner', text: 'Use "or" for choices.' },
        { label: 'Final Answer', text: 'Would you like to read prose or poetry today?' }
      ],
      distractors: [{ text: 'Use "because" to give a reason.', why: 'This is a choice question — use "or".' }]
    },
    {
      id: 'e6_l1_q9', level: 1, tag: 'Adverb · Form',
      question: 'Turn the adjective into an adverb: (a) quick, (b) happy.',
      hint: 'Add -ly (change y → i + ly for "happy").',
      shape: { type: 'vocab_card', word: 'Adjective → Adverb', meaning: 'quickly · happily' },
      steps: [
        { label: 'quick', text: 'quick + ly = quickly.' },
        { label: 'happy', text: 'Change y → i, add -ly → happily.' },
        { label: 'Final Answer', text: '(a) quickly, (b) happily.' }
      ],
      distractors: [{ text: '(a) quicky, (b) happyly.', why: 'Remember: quick → quickly, happy → happily.' }]
    },
    {
      id: 'e6_l1_q10', level: 1, tag: 'Voice · V3 Form',
      question: 'Give the past participle (V3) used in Passive Voice for: (a) write, (b) eat.',
      hint: 'write → wrote → written; eat → ate → eaten.',
      shape: { type: 'vocab_card', word: 'V3 Participle', meaning: 'written · eaten' },
      steps: [
        { label: 'write', text: 'write → wrote → written.' },
        { label: 'eat', text: 'eat → ate → eaten.' },
        { label: 'Final Answer', text: '(a) written, (b) eaten.' }
      ],
      distractors: [{ text: '(a) wrote, (b) ate.', why: 'Those are V2 (simple past), not V3 (past participle).' }]
    },

    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'e6_l2_q1', level: 2, tag: 'Active → Passive · Present',
      question: 'Change to Passive: "The gardener waters the banana plants."',
      hint: 'Object (plural) + are + V3 + by + Subject.',
      shape: { type: 'vocab_card', word: 'Plural Passive', meaning: 'are watered by' },
      steps: [
        { label: 'Swap O & S', text: 'New subject: "The banana plants" (plural).' },
        { label: 'Use are + V3', text: 'waters → are watered by the gardener.' },
        { label: 'Final Answer', text: 'The banana plants are watered by the gardener.' }
      ],
      distractors: [{ text: 'The banana plants is watered by the gardener.', why: 'Plural subject takes "are", not "is".' }]
    },
    {
      id: 'e6_l2_q2', level: 2, tag: 'Active → Passive · Past',
      question: 'Change to Passive: "The clever fox tricked the proud raven."',
      hint: 'Object + was + V3 + by + Subject.',
      shape: { type: 'vocab_card', word: 'Past Passive', meaning: 'was tricked by' },
      steps: [
        { label: 'Swap O & S', text: 'New subject: "The proud raven".' },
        { label: 'Use was + V3', text: 'tricked → was tricked by the clever fox.' },
        { label: 'Final Answer', text: 'The proud raven was tricked by the clever fox.' }
      ],
      distractors: [{ text: 'The proud raven is tricked by the clever fox.', why: 'Keep the original past tense ("was").' }]
    },
    {
      id: 'e6_l2_q3', level: 2, tag: 'Passive → Active',
      question: 'Change to Active: "The thief was caught by Rama."',
      hint: 'Make the doer (Rama) the subject again!',
      shape: { type: 'vocab_card', word: 'Passive → Active', meaning: 'Rama caught the thief.' },
      steps: [
        { label: 'Find Doer', text: 'Doer after "by": "Rama" → becomes subject.' },
        { label: 'Drop "was"', text: 'Change "was caught" back to Simple Past "caught".' },
        { label: 'Final Answer', text: 'Rama caught the thief.' }
      ],
      distractors: [{ text: 'The thief caught Rama.', why: 'That flips who did the action!' }]
    },
    {
      id: 'e6_l2_q4', level: 2, tag: 'Active → Passive · Future',
      question: 'Change to Passive: "Students will celebrate Yoga Day."',
      hint: 'Object + will be + V3 + by + Subject.',
      shape: { type: 'vocab_card', word: 'Future Passive', meaning: 'will be celebrated' },
      steps: [
        { label: 'Swap O & S', text: 'New subject: "Yoga Day".' },
        { label: 'Use will be + V3', text: 'will celebrate → will be celebrated by students.' },
        { label: 'Final Answer', text: 'Yoga Day will be celebrated by students.' }
      ],
      distractors: [{ text: 'Yoga Day will celebrated by students.', why: 'Future passive needs "will be + V3".' }]
    },
    {
      id: 'e6_l2_q5', level: 2, tag: 'Adverb · Frequency',
      question: 'Identify the adverb of frequency: "Ila always practises her stitches with care."',
      hint: 'Ask HOW OFTEN does she practise?',
      shape: { type: 'vocab_card', word: 'Adverb of Frequency', meaning: 'always (how often)' },
      steps: [
        { label: 'Find Verb', text: 'Verb: "practises".' },
        { label: 'Ask "How often?"', text: 'How often? → "always".' },
        { label: 'Final Answer', text: 'Adverb of frequency: "always".' }
      ],
      distractors: [{ text: '"Care" is the adverb.', why: '"Care" is a noun inside the phrase "with care".' }]
    },
    {
      id: 'e6_l2_q6', level: 2, tag: 'Adverb · Place vs Time',
      question: 'Classify the bold adverbs: (a) "Come *here*", (b) "Leave *now*".',
      hint: 'here = where (place); now = when (time).',
      shape: { type: 'vocab_card', word: 'Place vs Time', meaning: 'here · now' },
      steps: [
        { label: 'Check (a)', text: '"here" answers Where? → Adverb of Place.' },
        { label: 'Check (b)', text: '"now" answers When? → Adverb of Time.' },
        { label: 'Final Answer', text: '(a) here → Place, (b) now → Time.' }
      ],
      distractors: [{ text: '(a) here → Time, (b) now → Place.', why: 'They are swapped!' }]
    },
    {
      id: 'e6_l2_q7', level: 2, tag: 'Conjunction · because / so',
      question: 'Pick the correct conjunction: "She won a medal ___ she never gave up."',
      hint: 'Result + ___ + Reason → "because".',
      shape: { type: 'vocab_card', word: 'because', meaning: 'Result + because + Reason' },
      steps: [
        { label: 'Check Logic', text: 'Second part gives the REASON she won.' },
        { label: 'Pick Word', text: 'Use "because" before a reason.' },
        { label: 'Final Answer', text: 'She won a medal because she never gave up.' }
      ],
      distractors: [{ text: 'She won a medal so she never gave up.', why: '"So" introduces a result, not a reason.' }]
    },
    {
      id: 'e6_l2_q8', level: 2, tag: 'Conjunction · although',
      question: 'Join with "although": "It was late at night. Rama patrolled the streets."',
      hint: 'Although + contrast, main clause.',
      shape: { type: 'vocab_card', word: 'although', meaning: 'shows contrast' },
      steps: [
        { label: 'Spot Contrast', text: 'Late night vs. still patrolling.' },
        { label: 'Join', text: 'Although it was late at night, Rama patrolled the streets.' },
        { label: 'Final Answer', text: 'Although it was late at night, Rama patrolled the streets.' }
      ],
      distractors: [{ text: 'Although Rama patrolled, it was late.', why: 'Put "Although" before the contrasting condition.' }]
    },
    {
      id: 'e6_l2_q9', level: 2, tag: 'Passive → Active · Present',
      question: 'Change to Active: "Beautiful kites are flown by children."',
      hint: 'Doer "Children" becomes subject; drop "are".',
      shape: { type: 'vocab_card', word: 'Passive → Active', meaning: 'Children fly kites.' },
      steps: [
        { label: 'Find Doer', text: 'Doer: "Children" → new subject.' },
        { label: 'Verb', text: 'are flown → fly (simple present plural).' },
        { label: 'Final Answer', text: 'Children fly beautiful kites.' }
      ],
      distractors: [{ text: 'Children flew beautiful kites.', why: '"are flown" is present tense, so use "fly".' }]
    },
    {
      id: 'e6_l2_q10', level: 2, tag: 'Adverb · Placement',
      question: 'Place "carefully" correctly: "Madhumati packed the gold coins."',
      hint: 'End of clause after the object (or before the verb).',
      shape: { type: 'vocab_card', word: 'Manner Adverb', meaning: 'packed ... carefully' },
      steps: [
        { label: 'Avoid Split', text: 'Do not place an adverb between verb and object ("packed carefully the coins").' },
        { label: 'Place Naturally', text: 'Put it cleanly at the end: "...the gold coins carefully."' },
        { label: 'Final Answer', text: 'Madhumati packed the gold coins carefully.' }
      ],
      distractors: [{ text: 'Madhumati packed carefully the gold coins.', why: 'Keep verb and object together.' }]
    },

    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'e6_l3_q1', level: 3, tag: 'Voice · Continuous Tense',
      question: 'Change to Passive: "The teacher is explaining the poem."',
      hint: 'Present continuous passive: is/are + being + V3.',
      shape: { type: 'vocab_card', word: 'is being + V3', meaning: 'is being explained' },
      steps: [
        { label: 'Swap O & S', text: 'New subject: "The poem".' },
        { label: 'Continuous Passive', text: 'is explaining → is being explained by the teacher.' },
        { label: 'Final Answer', text: 'The poem is being explained by the teacher.' }
      ],
      distractors: [{ text: 'The poem is explained by the teacher.', why: 'Keep the continuous idea using "being".' }]
    },
    {
      id: 'e6_l3_q2', level: 3, tag: 'Voice · Pronoun Change',
      question: 'Change to Passive: "She wrote a neat summary."',
      hint: 'Remember subject pronoun "she" becomes object pronoun "her" after "by"!',
      shape: { type: 'vocab_card', word: 'Pronoun Shift', meaning: 'she → by her' },
      steps: [
        { label: 'Swap O & S', text: 'New subject: "A neat summary".' },
        { label: 'Change Pronoun', text: 'wrote → was written; "she" → "by her".' },
        { label: 'Final Answer', text: 'A neat summary was written by her.' }
      ],
      distractors: [{ text: 'A neat summary was written by she.', why: 'After "by", use object pronoun "her".' }]
    },
    {
      id: 'e6_l3_q3', level: 3, tag: 'Voice · Pronoun Change',
      question: 'Change to Passive: "They praised him for honesty."',
      hint: 'him → he (subject); they → them (after "by").',
      shape: { type: 'vocab_card', word: 'Pronoun Shift', meaning: 'him → He · they → them' },
      steps: [
        { label: 'Convert Object', text: '"him" becomes subject "He".' },
        { label: 'Convert Subject', text: 'praised → was praised; "they" → "by them".' },
        { label: 'Final Answer', text: 'He was praised by them for honesty.' }
      ],
      distractors: [{ text: 'Him was praised by they for honesty.', why: 'Use "He" as subject and "them" after "by".' }]
    },
    {
      id: 'e6_l3_q4', level: 3, tag: 'Error Spotting · Voice',
      question: 'Find & fix the error: "The letter was wrote by my sister."',
      hint: 'Passive needs V3 ("written"), not V2 ("wrote").',
      shape: { type: 'vocab_card', word: 'Fix V3 Error', meaning: 'wrote → written' },
      steps: [
        { label: 'Spot Error', text: '"was wrote" uses past simple V2 instead of V3.' },
        { label: 'Correct', text: 'Replace "wrote" with "written".' },
        { label: 'Final Answer', text: 'The letter was written by my sister.' }
      ],
      distractors: [{ text: 'The letter is wrote by my sister.', why: 'Still uses wrong verb form "wrote".' }]
    },
    {
      id: 'e6_l3_q5', level: 3, tag: 'Error Spotting · Adverb',
      question: 'Find & fix the error: "The fox spoke very sweet to the raven."',
      hint: 'Use the adverb "sweetly" to describe the verb "spoke".',
      shape: { type: 'vocab_card', word: 'Adjective vs Adverb', meaning: 'sweet → sweetly' },
      steps: [
        { label: 'Spot Error', text: '"sweet" is an adjective modifying the verb "spoke".' },
        { label: 'Correct', text: 'Change "sweet" to adverb "sweetly".' },
        { label: 'Final Answer', text: 'The fox spoke very sweetly to the raven.' }
      ],
      distractors: [{ text: 'The fox spoke very sweetful to the raven.', why: 'The proper adverb is "sweetly".' }]
    },
    {
      id: 'e6_l3_q6', level: 3, tag: 'Conjunction · Either...or',
      question: 'Combine using "either ... or": "You can revise Maths. You can revise English."',
      hint: 'Put "either" before option 1 and "or" before option 2.',
      shape: { type: 'vocab_card', word: 'either ... or', meaning: 'parallel choice' },
      steps: [
        { label: 'Find Options', text: 'Option 1: "Maths". Option 2: "English".' },
        { label: 'Insert Pair', text: 'You can revise either Maths or English.' },
        { label: 'Final Answer', text: 'You can revise either Maths or English.' }
      ],
      distractors: [{ text: 'You can revise either Maths nor English.', why: 'Pair "either" with "or", and "neither" with "nor".' }]
    },
    {
      id: 'e6_l3_q7', level: 3, tag: 'Conjunction · Neither...nor',
      question: 'Combine using "neither ... nor": "He did not panic. He did not shout."',
      hint: 'Drop "did not" when using negative pair "neither ... nor".',
      shape: { type: 'vocab_card', word: 'neither ... nor', meaning: 'no double negative' },
      steps: [
        { label: 'Remove Negatives', text: 'Drop "did not" so there is no double negative.' },
        { label: 'Convert Verbs', text: 'He neither panicked nor shouted.' },
        { label: 'Final Answer', text: 'He neither panicked nor shouted.' }
      ],
      distractors: [{ text: 'He did not neither panic nor shout.', why: 'Avoid double negatives with "neither...nor".' }]
    },
    {
      id: 'e6_l3_q8', level: 3, tag: 'Adverb · Three Types',
      question: 'Identify the type of adverb in: "She stitched *neatly* *yesterday* *at home*."',
      hint: 'neatly (How?), yesterday (When?), at home (Where?).',
      shape: { type: 'vocab_card', word: 'M · T · P Order', meaning: 'Manner · Time · Place' },
      steps: [
        { label: 'neatly', text: 'Answers How? → Adverb of Manner.' },
        { label: 'yesterday / at home', text: 'yesterday → Time; at home → Place (adverbial phrase).' },
        { label: 'Final Answer', text: 'neatly = Manner, yesterday = Time, at home = Place.' }
      ],
      distractors: [{ text: 'All three are adverbs of frequency.', why: 'Frequency answers "How often?", not How/When/Where.' }]
    },
    {
      id: 'e6_l3_q9', level: 3, tag: 'Voice · Imperative',
      question: 'Change to Passive (formal): "Close the window."',
      hint: 'Use the formula: Let + object + be + V3.',
      shape: { type: 'vocab_card', word: 'Imperative Passive', meaning: 'Let ... be closed' },
      steps: [
        { label: 'Identify Pattern', text: 'Command sentence: Verb + Object.' },
        { label: 'Apply Formula', text: 'Let + the window + be + closed.' },
        { label: 'Final Answer', text: 'Let the window be closed.' }
      ],
      distractors: [{ text: 'The window close by you.', why: 'Use "Let + object + be + V3" for commands.' }]
    },
    {
      id: 'e6_l3_q10', level: 3, tag: 'Mixed Grammar · Rewrite',
      question: 'Convert to Passive AND add "quietly": "The guard watched the gate."',
      hint: 'Object + was + adverb + V3 + by + Subject (or adverb at end).',
      shape: { type: 'vocab_card', word: 'Voice + Adverb', meaning: 'was quietly watched' },
      steps: [
        { label: 'Make Passive', text: 'The gate was watched by the guard.' },
        { label: 'Insert Adverb', text: 'Place "quietly" cleanly: "The gate was quietly watched by the guard."' },
        { label: 'Final Answer', text: 'The gate was quietly watched by the guard.' }
      ],
      distractors: [{ text: 'The gate watched quietly by the guard.', why: 'Missing the helping verb "was".' }]
    }
  ]
};
