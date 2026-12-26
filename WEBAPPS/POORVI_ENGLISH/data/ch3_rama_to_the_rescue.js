window.ENG_STEP_SOLVER_DATA = window.ENG_STEP_SOLVER_DATA || {};
window.ENG_STEP_SOLVER_DATA['3'] = {
  title: 'Step-by-Step English · Ch 3 Rama to the Rescue',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'e3_l1_q1', level: 1, tag: 'Story Recall · Setting',
      question: 'When does the story "Rama to the Rescue" take place?',
      hint: 'Late at night when a man and his wife were getting ready to sleep.',
      shape: { type: 'story_flow', nodes: ['Time: Night', 'Place: Couple’s home', 'Final Answer'] },
      steps: [
        { label: 'Find Time', text: 'The story takes place late at night.' },
        { label: 'Find Scene', text: 'A man and his wife are inside their quiet house before sleeping.' },
        { label: 'Final Answer', text: 'The story takes place late at night inside a couple’s house.' }
      ],
      distractors: [{ text: 'It takes place on a sunny afternoon in a school playground.', why: 'The thief breaks in at night.' }]
    },
    {
      id: 'e3_l1_q2', level: 1, tag: 'Story Recall · Problem',
      question: 'Who breaks into the house quietly at night?',
      hint: 'A thief who digs or slips in to steal their valuables.',
      shape: { type: 'story_flow', nodes: ['Intruder: Thief', 'Goal: Steal', 'Final Answer'] },
      steps: [
        { label: 'Identify Intruder', text: 'A thief sneaks into the house in the dark.' },
        { label: 'Notice Noise', text: 'The couple hears him trying to break through the wall.' },
        { label: 'Final Answer', text: 'A thief breaks into the couple’s house at night to steal their belongings.' }
      ],
      distractors: [{ text: 'A neighbour enters to borrow some salt.', why: 'It was a thief breaking in.' }]
    },
    {
      id: 'e3_l1_q3', level: 1, tag: 'Story Recall · Helper',
      question: 'Who is Rama in the story, and what is his job?',
      hint: 'Rama is the village kotwal (watchman / police officer).',
      shape: { type: 'story_flow', nodes: ['Who: Rama', 'Job: Kotwal', 'Final Answer'] },
      steps: [
        { label: 'Identify Name', text: 'Rama is the village kotwal (police guard).' },
        { label: 'Role', text: 'He patrols the village streets to catch thieves.' },
        { label: 'Final Answer', text: 'Rama is the village kotwal whose duty is to protect the village.' }
      ],
      distractors: [{ text: 'Rama is the couple’s pet dog.', why: 'Rama is the village kotwal.' }]
    },
    {
      id: 'e3_l1_q4', level: 1, tag: 'Vocabulary · Meaning',
      question: 'What does the word "kotwal" mean?',
      hint: 'A village watchman or police officer in charge of keeping order.',
      shape: { type: 'vocab_card', word: 'kotwal', meaning: 'village police officer' },
      steps: [
        { label: 'Context', text: 'The man says the "kotwal" will catch the thief.' },
        { label: 'Meaning', text: 'Kotwal = police officer or town watchman.' },
        { label: 'Final Answer', text: '"Kotwal" means a village police officer or watchman.' }
      ],
      distractors: [{ text: '"Kotwal" means a baker.', why: 'A kotwal protects the village.' }]
    },
    {
      id: 'e3_l1_q5', level: 1, tag: 'Story Recall · Plan',
      question: 'How does the clever husband plan to call Rama without scaring the thief away?',
      hint: 'He talks loudly to his wife about naming a future baby "Rama".',
      shape: { type: 'story_flow', nodes: ['Talk loudly', 'Repeat "Rama!"', 'Alert kotwal'] },
      steps: [
        { label: 'Disguise', text: 'He pretends to discuss names for a future baby with his wife.' },
        { label: 'Signal', text: 'He loudly calls out "Rama! Rama!" so the kotwal hears him outside.' },
        { label: 'Final Answer', text: 'He cleverly pretends to choose a baby name and shouts "Rama!" to alert the kotwal outside.' }
      ],
      distractors: [{ text: 'He sends a text message on a smartphone.', why: 'There were no phones; he shouted Rama’s name loudly.' }]
    },
    {
      id: 'e3_l1_q6', level: 1, tag: 'Vocabulary · Meaning',
      question: 'What does "whispered" mean?',
      hint: 'Spoke very softly under one’s breath so only someone close could hear.',
      shape: { type: 'vocab_card', word: 'whispered', meaning: 'spoke very softly' },
      steps: [
        { label: 'Context', text: 'The wife "whispered" when she heard the thief.' },
        { label: 'Meaning', text: 'Whispered = spoke very softly and quietly.' },
        { label: 'Final Answer', text: '"Whispered" means spoke very softly in a quiet voice.' }
      ],
      distractors: [{ text: '"Whispered" means screamed loudly.', why: 'Whispering is the opposite of screaming.' }]
    },
    {
      id: 'e3_l1_q7', level: 1, tag: 'Story Recall · Rescue',
      question: 'What happens when Rama hears his name being called loudly from the house?',
      hint: 'He rushes in immediately and catches the thief red-handed.',
      shape: { type: 'story_flow', nodes: ['Rama hears', 'Rushes inside', 'Catches thief'] },
      steps: [
        { label: 'Reaction', text: 'Rama hears his name echoed loudly from inside the house.' },
        { label: 'Action', text: 'He hurries in and arrests the thief.' },
        { label: 'Final Answer', text: 'Rama immediately rushes into the house and catches the thief.' }
      ],
      distractors: [{ text: 'Rama ignores the shouting and goes to sleep.', why: 'He rushes straight in to rescue the couple.' }]
    },
    {
      id: 'e3_l1_q8', level: 1, tag: 'Story Recall · Confusion',
      question: 'At first, why did the wife think her husband was behaving strangely?',
      hint: 'She couldn’t understand why he was talking about naming a baby during a robbery!',
      shape: { type: 'story_flow', nodes: ['Real danger', 'Baby-name talk', 'Wife confused'] },
      steps: [
        { label: 'Situation', text: 'There was a thief breaking into their wall.' },
        { label: 'Odd Reply', text: 'Her husband suddenly started talking about naming a child "Rama".' },
        { label: 'Final Answer', text: 'She was confused because he talked about naming a child when a thief was breaking into the house.' }
      ],
      distractors: [{ text: 'She was angry because she wanted a different pet.', why: 'She thought he was ignoring the thief.' }]
    },
    {
      id: 'e3_l1_q9', level: 1, tag: 'Vocabulary · Meaning',
      question: 'What does "clever" mean in describing the husband’s idea?',
      hint: 'Quick-thinking, smart, and resourceful.',
      shape: { type: 'vocab_card', word: 'clever', meaning: 'smart & quick-thinking' },
      steps: [
        { label: 'Context', text: 'The husband used a "clever" trick to call for help.' },
        { label: 'Meaning', text: 'Clever = smart, quick-thinking, and resourceful.' },
        { label: 'Final Answer', text: '"Clever" means smart and quick at solving problems.' }
      ],
      distractors: [{ text: '"Clever" means careless and slow.', why: 'Clever means quick and smart.' }]
    },
    {
      id: 'e3_l1_q10', level: 1, tag: 'Story Recall · Ending',
      question: 'How does the thief feel at the end of the story?',
      hint: 'Outsmarted, shocked, and caught by Rama.',
      shape: { type: 'story_flow', nodes: ['Thought couple naive', 'Rama arrived', 'Caught & shocked'] },
      steps: [
        { label: 'Expectation', text: 'The thief thought the couple was foolishly arguing about baby names.' },
        { label: 'Reality', text: 'He was shocked when the kotwal burst in and caught him.' },
        { label: 'Final Answer', text: 'The thief is completely shocked and outsmarted when Rama catches him.' }
      ],
      distractors: [{ text: 'The thief escapes happily with all the jewellery.', why: 'Rama catches him at the end.' }]
    },

    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'e3_l2_q1', level: 2, tag: 'Comprehension · Strategy',
      question: 'Why did the husband NOT shout "Thief! Thief!" straight away?',
      hint: 'The thief would immediately run away before the kotwal could arrive.',
      shape: { type: 'story_flow', nodes: ['If shout "Thief"', 'Thief escapes', 'Use code word'] },
      steps: [
        { label: 'Risk', text: 'Shouting "Thief!" would alert the burglar to escape at once.' },
        { label: 'Smart Alternative', text: 'Calling "Rama!" sounded harmless while still summoning the kotwal.' },
        { label: 'Final Answer', text: 'He avoided shouting "Thief!" so the burglar wouldn’t flee before Rama the kotwal arrived.' }
      ],
      distractors: [{ text: 'Because he forgot the word "thief".', why: 'It was a deliberate, clever strategy.' }]
    },
    {
      id: 'e3_l2_q2', level: 2, tag: 'Grammar · Past Tense',
      question: 'Rewrite in Simple Past: "The man whispers to his wife and calls Rama."',
      hint: 'whispers → whispered; calls → called.',
      shape: { type: 'vocab_card', word: 'Simple Past', meaning: 'whispered · called' },
      steps: [
        { label: 'Find Verbs', text: '"whispers" and "calls".' },
        { label: 'Add -ed', text: 'whispers → whispered; calls → called.' },
        { label: 'Final Answer', text: 'The man whispered to his wife and called Rama.' }
      ],
      distractors: [{ text: 'The man whisper to his wife and call Rama.', why: 'Both verbs must be in past tense (-ed).' }]
    },
    {
      id: 'e3_l2_q3', level: 2, tag: 'Comprehension · Teamwork',
      question: 'How did the wife help make the husband’s trick work?',
      hint: 'She played along calmly with the conversation once she understood his cue.',
      shape: { type: 'story_flow', nodes: ['Caught cue', 'Played along', 'Kept thief fooled'] },
      steps: [
        { label: 'Understanding', text: 'She quickly realized her husband had a smart plan.' },
        { label: 'Action', text: 'She joined in the baby-name talk loudly so Rama could hear clearly.' },
        { label: 'Final Answer', text: 'The wife helped by playing along with the pretend conversation so the thief stayed calm while Rama heard his name.' }
      ],
      distractors: [{ text: 'She screamed and ran out the back door.', why: 'She stayed calm and cooperated with her husband.' }]
    },
    {
      id: 'e3_l2_q4', level: 2, tag: 'Grammar · Antonyms',
      question: 'Write antonyms for: (a) quietly, (b) brave.',
      hint: 'quietly ↔ loudly; brave ↔ cowardly / timid.',
      shape: { type: 'vocab_card', word: 'Antonyms', meaning: 'loudly · cowardly' },
      steps: [
        { label: 'Opposite of quietly', text: 'quietly ↔ loudly.' },
        { label: 'Opposite of brave', text: 'brave ↔ cowardly (or fearful).' },
        { label: 'Final Answer', text: '(a) quietly → loudly, (b) brave → cowardly.' }
      ],
      distractors: [{ text: '(a) quietly → silently, (b) brave → fearless.', why: 'Those are synonyms, not opposites.' }]
    },
    {
      id: 'e3_l2_q5', level: 2, tag: 'Comprehension · Dialogue',
      question: 'Why did the thief stay inside listening instead of running away?',
      hint: 'He thought the husband and wife were just having a silly argument about a child’s name.',
      shape: { type: 'story_flow', nodes: ['Heard baby talk', 'Felt safe', 'Trapped himself'] },
      steps: [
        { label: 'Mistaken Belief', text: 'The thief believed the couple hadn’t noticed him.' },
        { label: 'Result', text: 'He stayed put, giving Rama time to reach the house.' },
        { label: 'Final Answer', text: 'The thief stayed inside because he was fooled into thinking the couple was only discussing a baby’s name.' }
      ],
      distractors: [{ text: 'Because the doors were locked from the outside.', why: 'He stayed because the trick fooled him.' }]
    },
    {
      id: 'e3_l2_q6', level: 2, tag: 'Vocabulary · Meaning',
      question: 'What does "presence of mind" mean?',
      hint: 'Staying calm and thinking quickly during a sudden emergency.',
      shape: { type: 'vocab_card', word: 'Presence of mind', meaning: 'calm, quick thinking' },
      steps: [
        { label: 'Break Phrase', text: 'Staying mentally alert right in the middle of danger.' },
        { label: 'Link to Story', text: 'The husband calmly invented a trick instead of panicking.' },
        { label: 'Final Answer', text: '"Presence of mind" means staying calm and thinking quickly in a dangerous situation.' }
      ],
      distractors: [{ text: 'Panicking and forgetting what to do.', why: 'That is the opposite of presence of mind.' }]
    },
    {
      id: 'e3_l2_q7', level: 2, tag: 'Grammar · Punctuation',
      question: 'Punctuate correctly: "rama rama come quickly shouted the man"',
      hint: 'Use quotation marks, commas, exclamation mark, and capital letter for "Rama".',
      shape: { type: 'vocab_card', word: 'Direct Speech', meaning: '“Rama, Rama, ...!”' },
      steps: [
        { label: 'Capitalize & Quote', text: 'Put spoken words inside quotation marks; capitalize "Rama".' },
        { label: 'Add Marks', text: 'Add commas and an exclamation mark before closing quote.' },
        { label: 'Final Answer', text: '“Rama, Rama, come quickly!” shouted the man.' }
      ],
      distractors: [{ text: 'rama rama come quickly! shouted the man.', why: 'Missing quotation marks and capital letters.' }]
    },
    {
      id: 'e3_l2_q8', level: 2, tag: 'Grammar · Pronouns',
      question: 'Replace the repeated noun with a pronoun: "Rama heard the shout. Rama ran inside."',
      hint: 'Use "He" for Rama in the second sentence.',
      shape: { type: 'vocab_card', word: 'Pronoun', meaning: 'Rama → He' },
      steps: [
        { label: 'Spot Repetition', text: '"Rama" is repeated at the start of the second sentence.' },
        { label: 'Replace', text: 'Swap the second "Rama" with "He".' },
        { label: 'Final Answer', text: 'Rama heard the shout. He ran inside.' }
      ],
      distractors: [{ text: 'Rama heard the shout. She ran inside.', why: 'Use "He" for Rama.' }]
    },
    {
      id: 'e3_l2_q9', level: 2, tag: 'Vocabulary · Synonyms',
      question: 'Give one synonym each for: (a) thief, (b) rescue.',
      hint: 'thief ≈ burglar / robber; rescue ≈ save.',
      shape: { type: 'vocab_card', word: 'Synonyms', meaning: 'burglar · save' },
      steps: [
        { label: 'Synonym of thief', text: 'thief = burglar (or robber).' },
        { label: 'Synonym of rescue', text: 'rescue = save.' },
        { label: 'Final Answer', text: '(a) thief → burglar, (b) rescue → save.' }
      ],
      distractors: [{ text: '(a) thief → kotwal, (b) rescue → trap.', why: 'Kotwal catches thieves; rescue means save.' }]
    },
    {
      id: 'e3_l2_q10', level: 2, tag: 'Comprehension · Sequence',
      question: 'Put these events in order: (A) Rama catches thief, (B) Couple hears noise, (C) Husband calls "Rama!".',
      hint: 'Problem → Plan → Rescue.',
      shape: { type: 'story_flow', nodes: ['B: Hear noise', 'C: Call "Rama!"', 'A: Catch thief'] },
      steps: [
        { label: 'First', text: '(B) The couple hears the thief breaking in.' },
        { label: 'Next & Last', text: '(C) Husband calls "Rama!", then (A) Rama catches the thief.' },
        { label: 'Final Answer', text: 'Correct order: B → C → A.' }
      ],
      distractors: [{ text: 'A → B → C', why: 'Rama cannot catch the thief before hearing the call.' }]
    },

    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'e3_l3_q1', level: 3, tag: '3-Mark Exam · Theme',
      question: 'What is the central message of "Rama to the Rescue"? Explain briefly.',
      hint: 'Calm presence of mind and cleverness can defeat danger even without weapons.',
      shape: { type: 'story_flow', nodes: ['Stay Calm', 'Think Smart', 'Defeat Danger'] },
      steps: [
        { label: 'State Message', text: 'Calmness and quick thinking are stronger than panic.' },
        { label: 'Story Proof', text: 'Without fighting or panicking, the husband fooled the thief and summoned the kotwal.' },
        { label: 'Final Answer', text: 'The story teaches that presence of mind and teamwork help us solve dangerous problems smartly instead of panicking.' }
      ],
      distractors: [{ text: 'The message is that everyone should fight thieves with sticks.', why: 'The husband used brains, not violence.' }]
    },
    {
      id: 'e3_l3_q2', level: 3, tag: 'Character Sketch · Husband',
      question: 'Describe two qualities of the husband with proof from the story.',
      hint: '1. Calm under pressure. 2. Clever/quick-thinking (invented the baby-name code).',
      shape: { type: 'story_flow', nodes: ['Trait 1: Calm', 'Trait 2: Clever', 'Character Sketch'] },
      steps: [
        { label: 'Trait 1 + Proof', text: 'Calm: he did not panic when he heard the thief.' },
        { label: 'Trait 2 + Proof', text: 'Clever: he shouted "Rama!" disguised as a baby name to alert the kotwal.' },
        { label: 'Final Answer', text: 'The husband is calm and clever: instead of panicking, he quickly invents the baby-name trick to summon Rama safely.' }
      ],
      distractors: [{ text: 'He is careless and sleepy.', why: 'He was alert and quick-witted.' }]
    },
    {
      id: 'e3_l3_q3', level: 3, tag: 'Title Justification',
      question: 'Why is "Rama to the Rescue" a fitting title for this story?',
      hint: 'Rama (the kotwal) literally rescues them, and the clever plan revolves around calling his name.',
      shape: { type: 'story_flow', nodes: ['Plan uses "Rama"', 'Kotwal arrives', 'Apt Title'] },
      steps: [
        { label: 'Plot Link', text: 'The entire clever trick revolves around shouting the name "Rama".' },
        { label: 'Outcome Link', text: 'Rama arrives right in time to rescue the couple and catch the thief.' },
        { label: 'Final Answer', text: 'The title is apt because calling "Rama" drives the plan, and Rama the kotwal arrives just in time to save the couple.' }
      ],
      distractors: [{ text: 'It is not fitting because Rama never appears.', why: 'Rama rushes in and catches the thief.' }]
    },
    {
      id: 'e3_l3_q4', level: 3, tag: 'Inference · What If',
      question: 'What might have happened if the wife had argued loudly against the name "Rama"?',
      hint: 'The kotwal might not have heard his name clearly, or the thief might have realized something was wrong.',
      shape: { type: 'story_flow', nodes: ['No "Rama!" cue', 'No rescue', 'Thief escapes/steals'] },
      steps: [
        { label: 'Broken Signal', text: 'Rama outside might not have heard his name clearly.' },
        { label: 'Danger', text: 'The thief could have stolen their belongings or fled safely.' },
        { label: 'Final Answer', text: 'If she had stopped the trick, Rama might never have come in time, allowing the thief to steal or escape.' }
      ],
      distractors: [{ text: 'The thief would have turned himself in politely.', why: 'He only got caught because the trick succeeded.' }]
    },
    {
      id: 'e3_l3_q5', level: 3, tag: 'Genre · Comic / Play',
      question: 'Why does the story feel humorous even though a thief breaks in?',
      hint: 'Dramatic irony — the reader knows the real plan while the thief is totally confused!',
      shape: { type: 'story_flow', nodes: ['Thief confused', 'Reader knows', 'Funny contrast'] },
      steps: [
        { label: 'Contrast', text: 'Talking about a baby name during a robbery sounds absurd.' },
        { label: 'Irony', text: 'Readers smile because the thief falls straight into the trap.' },
        { label: 'Final Answer', text: 'It feels humorous because of the clever baby-name disguise that completely fools the listening thief.' }
      ],
      distractors: [{ text: 'Because the thief tells jokes to the couple.', why: 'The humour comes from the clever disguise.' }]
    },
    {
      id: 'e3_l3_q6', level: 3, tag: 'Value-Based · Real Life',
      question: 'What safety rule can children learn from how the couple handled danger?',
      hint: 'Stay calm, alert a trusted adult/authority immediately, and do not confront danger alone.',
      shape: { type: 'story_flow', nodes: ['Stay Calm', 'Alert Authority', 'Stay Safe'] },
      steps: [
        { label: 'First Rule', text: 'Stay calm instead of shouting in panic.' },
        { label: 'Second Rule', text: 'Quickly alert a trusted adult or police officer for help.' },
        { label: 'Final Answer', text: 'In an emergency, stay calm, avoid confronting danger alone, and alert a trusted adult or authority right away.' }
      ],
      distractors: [{ text: 'Try to catch intruders all by yourself.', why: 'Always call trusted help / authorities.' }]
    },
    {
      id: 'e3_l3_q7', level: 3, tag: 'Grammar · Conjunctions',
      question: 'Combine using "although": "The couple was scared. They stayed calm and clever."',
      hint: 'Although + contrast clause, main clause.',
      shape: { type: 'vocab_card', word: 'Conjunction: although', meaning: 'shows contrast' },
      steps: [
        { label: 'Spot Contrast', text: 'Feeling scared vs. staying calm and clever.' },
        { label: 'Combine', text: 'Start with "Although" and join with a comma.' },
        { label: 'Final Answer', text: 'Although the couple was scared, they stayed calm and clever.' }
      ],
      distractors: [{ text: 'The couple was scared although they were a thief.', why: 'Keep the two original ideas intact.' }]
    },
    {
      id: 'e3_l3_q8', level: 3, tag: 'Role of Duty · Rama',
      question: 'What does Rama’s quick response show about his character as a kotwal?',
      hint: 'Alert, dutiful, brave, and ready to protect villagers even late at night.',
      shape: { type: 'story_flow', nodes: ['Alert at night', 'Quick action', 'Dutiful guard'] },
      steps: [
        { label: 'Observation', text: 'Rama was patrolling alertly late at night.' },
        { label: 'Conclusion', text: 'He acted bravely and swiftly the moment he heard his name.' },
        { label: 'Final Answer', text: 'His quick response shows that Rama was alert, brave, and deeply dedicated to his duty.' }
      ],
      distractors: [{ text: 'It shows he was lazy and never patrolled.', why: 'He heard the call and rushed in right away.' }]
    },
    {
      id: 'e3_l3_q9', level: 3, tag: 'Compare · Ch 2 vs Ch 3',
      question: 'Compare how cleverness is used in "The Raven and the Fox" vs "Rama to the Rescue".',
      hint: 'Fox uses cleverness to cheat/steal; the husband uses cleverness to protect/save.',
      shape: { type: 'vocab_card', word: 'Cleverness', meaning: 'Trick vs Protection' },
      steps: [
        { label: 'Ch 2 (Fox)', text: 'The Fox uses cunning flattery for a selfish trick.' },
        { label: 'Ch 3 (Husband)', text: 'The husband uses cleverness to protect his home and stop a crime.' },
        { label: 'Final Answer', text: 'The Fox used cleverness selfishly to steal food, whereas the husband used cleverness wisely to catch a thief and protect his home.' }
      ],
      distractors: [{ text: 'Both characters used cleverness to steal food.', why: 'The husband protected his home; only the Fox stole.' }]
    },
    {
      id: 'e3_l3_q10', level: 3, tag: '3-Mark Exam · Summary',
      question: 'Summarize "Rama to the Rescue" in 3 crisp sentences.',
      hint: '1. Thief breaks in at night. 2. Husband calls "Rama!" via a baby-name trick. 3. Kotwal rushes in and catches the thief.',
      shape: { type: 'story_flow', nodes: ['Break-in', 'Clever Signal', 'Rescue'] },
      steps: [
        { label: 'Problem', text: 'Late at night, a couple realizes a thief is breaking into their house.' },
        { label: 'Clever Plan', text: 'The husband pretends to discuss a baby’s name and loudly calls out "Rama!" for the kotwal.' },
        { label: 'Final Answer', text: 'A thief sneaks into a couple’s house at night. Instead of panicking, the clever husband pretends to discuss naming a child and shouts "Rama!" loudly. Hearing his name, Rama the kotwal rushes in and catches the thief.' }
      ],
      distractors: [{ text: 'The couple invites the thief in for dinner and names their child after him.', why: 'The trick was designed to summon the kotwal.' }]
    }
  ]
};
