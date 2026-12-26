window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['1'] = {
  title: 'Step-by-Step Science · Ch 1 The Wonderful World of Science',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's1_l1_q1', level: 1, tag: 'Nature of Science · Meaning',
      question: 'What is the most important quality that starts every scientific discovery?',
      hint: 'Think of the very first spark when a child looks at stars or falling leaves.',
      shape: { type: 'concept_chain', nodes: ['Observe World', 'Ask "Why?"', 'Scientific Discovery'] },
      steps: [
        { label: 'Observe', text: 'Science begins by noticing interesting things around us.' },
        { label: 'Core Quality', text: 'Curiosity makes us ask "How?" and "Why?" questions.' },
        { label: 'Final Answer', text: 'Curiosity is the most important quality that starts scientific discovery.' }
      ],
      distractors: [{ text: 'Memorising textbook pages without asking questions.', why: 'Science grows from curiosity and questioning, not rote memorisation.' }]
    },
    {
      id: 's1_l1_q2', level: 1, tag: 'Scientific Method · First Step',
      question: 'In the scientific method, what comes immediately after making an observation?',
      hint: 'Once you notice something puzzling (like a pen stopping), what do you ask?',
      shape: { type: 'concept_chain', nodes: ['1. Observation', '2. Question', '3. Guess / Hypothesis'] },
      steps: [
        { label: 'Start', text: 'First, we observe a problem or surprising event.' },
        { label: 'Next Step', text: 'Next, we frame a clear question about what happened.' },
        { label: 'Final Answer', text: 'Asking a question comes immediately after making an observation.' }
      ],
      distractors: [{ text: 'Publishing the final answer immediately.', why: 'We must ask, guess, and test before concluding.' }]
    },
    {
      id: 's1_l1_q3', level: 1, tag: 'Scientific Method · Hypothesis',
      question: 'What is a "guess" or possible answer that can be tested in science called?',
      hint: 'Starts with H — used before running an experiment.',
      shape: { type: 'vocab_card', word: 'Hypothesis', meaning: 'A testable guess / idea' },
      steps: [
        { label: 'Recall Term', text: 'Scientists propose a possible explanation before testing.' },
        { label: 'Define', text: 'This testable guess is called a hypothesis.' },
        { label: 'Final Answer', text: 'A testable guess or possible answer in science is called a hypothesis.' }
      ],
      distractors: [{ text: 'It is called a final proven law.', why: 'A hypothesis is only a guess until experiments confirm it.' }]
    },
    {
      id: 's1_l1_q4', level: 1, tag: 'Daily Life · Examples',
      question: 'Which scientific curiosity can you explore right inside your kitchen?',
      hint: 'Think of boiling water, steaming rice, or milk turning into curd.',
      shape: { type: 'concept_chain', nodes: ['Kitchen Event', 'Heat / Change', 'Science in Action'] },
      steps: [
        { label: 'Spot Example', text: 'Water boils into steam and food cooks on a stove.' },
        { label: 'Explain', text: 'Heat changes states of matter and transforms ingredients.' },
        { label: 'Final Answer', text: 'Boiling water, cooking food, and making curd are everyday kitchen science examples.' }
      ],
      distractors: [{ text: 'Science only happens inside big space rockets.', why: 'Science is everywhere around us, including our kitchen.' }]
    },
    {
      id: 's1_l1_q5', level: 1, tag: 'Scope of Science · Earth',
      question: 'Name two things on Earth that scientists study to understand nature.',
      hint: 'Think of living things, rocks, water, weather, or soil.',
      shape: { type: 'hierarchy_tree', root: 'Science on Earth', children: ['Living Things', 'Water & Air', 'Rocks & Soil'] },
      steps: [
        { label: 'Identify Living', text: 'Scientists study plants, animals, and tiny microbes.' },
        { label: 'Identify Non-living', text: 'They also study water, air, mountains, and weather.' },
        { label: 'Final Answer', text: 'Scientists study both living things (plants, animals) and non-living things (water, air, rocks).' }
      ],
      distractors: [{ text: 'Scientists only study cartoon drawings.', why: 'Science studies the real natural and physical world.' }]
    },
    {
      id: 's1_l1_q6', level: 1, tag: 'Scientific Method · Testing',
      question: 'How do scientists check whether their guess (hypothesis) is right or wrong?',
      hint: 'You test a guess by doing a careful check or hands-on activity.',
      shape: { type: 'concept_chain', nodes: ['Hypothesis', 'Experiment / Test', 'Result Check'] },
      steps: [
        { label: 'Idea', text: 'A guess alone is not enough to prove an idea.' },
        { label: 'Action', text: 'Scientists perform experiments or careful observations to test it.' },
        { label: 'Final Answer', text: 'Scientists test their hypothesis by conducting experiments and observing results.' }
      ],
      distractors: [{ text: 'They vote on which guess sounds funnier.', why: 'Evidence from testing decides whether a guess is correct.' }]
    },
    {
      id: 's1_l1_q7', level: 1, tag: 'Metaphor · Puzzle',
      question: 'Why does the chapter compare Science to an unending jigsaw puzzle?',
      hint: 'Every new discovery adds one more piece — and reveals more empty spots!',
      shape: { type: 'concept_chain', nodes: ['New Discovery', 'One Piece Fits', 'More Questions Open'] },
      steps: [
        { label: 'Analogy', text: 'Each scientific fact is like a single puzzle piece.' },
        { label: 'Why Unending', text: 'Answering one question always opens fresh mysteries to explore.' },
        { label: 'Final Answer', text: 'Every discovery adds a piece to the puzzle and raises new questions, making it unending.' }
      ],
      distractors: [{ text: 'Because science puzzles have only two pieces.', why: 'The universe is vast, so science keeps expanding.' }]
    },
    {
      id: 's1_l1_q8', level: 1, tag: 'Observation · Senses',
      question: 'Which five senses help us observe the world around us?',
      hint: 'Sight, hearing, smell, taste, and touch.',
      shape: { type: 'hierarchy_tree', root: 'Human Senses', children: ['Sight & Hearing', 'Smell & Taste', 'Touch'] },
      steps: [
        { label: 'List First 3', text: 'Sight (eyes), hearing (ears), and smell (nose).' },
        { label: 'List Last 2', text: 'Taste (tongue) and touch (skin).' },
        { label: 'Final Answer', text: 'Our five senses are sight, hearing, smell, taste, and touch.' }
      ],
      distractors: [{ text: 'Only eyesight is used in science.', why: 'Multiple senses (plus safe tools) help us observe accurately.' }]
    },
    {
      id: 's1_l1_q9', level: 1, tag: 'Growth · Living World',
      question: 'What is common to a seed growing into a tree and a caterpillar becoming a butterfly?',
      hint: 'Both are living things undergoing growth and change.',
      shape: { type: 'compare_card', leftTitle: 'Seed → Tree', rightTitle: 'Larva → Butterfly', left: 'Growth & Change', right: 'Growth & Change' },
      steps: [
        { label: 'Observe Both', text: 'A seed sprouts into a tree; a caterpillar turns into a butterfly.' },
        { label: 'Find Pattern', text: 'Both show how living organisms grow and change over time.' },
        { label: 'Final Answer', text: 'Both are examples of living things showing growth and transformation.' }
      ],
      distractors: [{ text: 'Both are made of plastic.', why: 'Both are real living organisms growing naturally.' }]
    },
    {
      id: 's1_l1_q10', level: 1, tag: 'Attitude · Teamwork',
      question: 'Why do scientists often work together in teams?',
      hint: 'Sharing ideas and checking each other’s work reduces mistakes.',
      shape: { type: 'concept_chain', nodes: ['Share Ideas', 'Cross-Check Tests', 'Better Discovery'] },
      steps: [
        { label: 'Reason 1', text: 'Different scientists bring different skills and fresh ideas.' },
        { label: 'Reason 2', text: 'Teamwork lets them repeat and verify results faster.' },
        { label: 'Final Answer', text: 'Scientists work in teams to share ideas, verify results, and solve big problems faster.' }
      ],
      distractors: [{ text: 'Scientists must always keep discoveries secret forever.', why: 'Sharing and reviewing findings helps science progress.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's1_l2_q1', level: 2, tag: 'Scientific Method · Pen Example',
      question: 'Your ballpoint pen stops writing. Apply the first 3 steps of the scientific method.',
      hint: 'Observation (stopped) → Question (why?) → Guess (ink empty or nib blocked).',
      shape: { type: 'concept_chain', nodes: ['Pen stopped', 'Why did it stop?', 'Check ink / nib'] },
      steps: [
        { label: 'Observe & Ask', text: 'Observation: Pen stopped writing. Question: Why did it stop?' },
        { label: 'Form Hypothesis', text: 'Maybe the ink refill is empty or the tip is blocked.' },
        { label: 'Test', text: 'Open the pen to inspect the ink level, then test on scrap paper.' },
        { label: 'Final Answer', text: 'Observe → Ask why → Guess (empty ink/blocked tip) → Test the refill.' }
      ],
      distractors: [{ text: 'Throw the pen away without checking it.', why: 'The scientific method investigates the cause before deciding.' }]
    },
    {
      id: 's1_l2_q2', level: 2, tag: 'Scientific Method · Order',
      question: 'Arrange the core steps of the scientific method in the right order.',
      hint: 'Observe → Question → Guess → Test → Analyse/Conclude.',
      shape: { type: 'cycle_ring', stages: ['Observe', 'Question', 'Hypothesise', 'Test & Analyse'] },
      steps: [
        { label: 'Step 1–2', text: 'Make an observation and ask a clear question.' },
        { label: 'Step 3', text: 'Propose a testable guess (hypothesis).' },
        { label: 'Step 4–5', text: 'Test it with an experiment and analyse the result.' },
        { label: 'Final Answer', text: 'Observe → Question → Hypothesis → Test → Analyse & Conclude.' }
      ],
      distractors: [{ text: 'Conclude first, then make up an observation.', why: 'Conclusions must always follow observation and testing.' }]
    },
    {
      id: 's1_l2_q3', level: 2, tag: 'Compare · Everyday vs Lab',
      question: 'How is a chef tasting soup similar to a scientist testing a mixture?',
      hint: 'Both observe, adjust a variable, and re-test carefully.',
      shape: { type: 'compare_card', leftTitle: 'Chef in Kitchen', rightTitle: 'Scientist in Lab', left: 'Taste & Adjust', right: 'Test & Record' },
      steps: [
        { label: 'Observe', text: 'The chef notices the soup needs more salt (observation).' },
        { label: 'Test Change', text: 'She adds a pinch of salt and tastes again (experiment).' },
        { label: 'Final Answer', text: 'Both use observation, small tests, and feedback to improve results.' }
      ],
      distractors: [{ text: 'A chef never changes anything while cooking.', why: 'Cooking involves constant observation and adjustment.' }]
    },
    {
      id: 's1_l2_q4', level: 2, tag: 'Revising Ideas',
      question: 'What should a scientist do if an experiment proves their hypothesis WRONG?',
      hint: 'Wrong guesses still teach us! Revise the guess and test again.',
      shape: { type: 'cycle_ring', stages: ['Guess', 'Test Fails', 'Revise Idea', 'Retest'] },
      steps: [
        { label: 'Accept Result', text: 'Do not hide or ignore results that disagree with your guess.' },
        { label: 'Revise', text: 'Form a new, better hypothesis based on what happened.' },
        { label: 'Final Answer', text: 'They should accept the evidence, revise the hypothesis, and test again.' }
      ],
      distractors: [{ text: 'Change the experimental data to match the guess.', why: 'Honest reporting of results is the foundation of science.' }]
    },
    {
      id: 's1_l2_q5', level: 2, tag: 'Measurement · Why',
      question: 'Why do scientists measure quantities instead of just saying "big" or "hot"?',
      hint: 'Words like "big" mean different things to different people.',
      shape: { type: 'compare_card', leftTitle: 'Vague Word', rightTitle: 'Exact Measure', left: '"Very hot"', right: '42 °C' },
      steps: [
        { label: 'Problem', text: 'Words like "tall" or "hot" are opinions and vary between people.' },
        { label: 'Solution', text: 'Exact units (cm, kg, °C) give accurate, repeatable facts.' },
        { label: 'Final Answer', text: 'Exact measurements avoid confusion and let everyone verify the same result.' }
      ],
      distractors: [{ text: 'Because numbers look harder to read.', why: 'Measurements make communication clearer and more reliable.' }]
    },
    {
      id: 's1_l2_q6', level: 2, tag: 'Environment · Responsibility',
      question: 'Why should curiosity in science also include care for our planet?',
      hint: 'Our discoveries affect water, air, plants, and future generations.',
      shape: { type: 'concept_chain', nodes: ['Human Actions', 'Impact on Earth', 'Wise Use of Science'] },
      steps: [
        { label: 'Link', text: 'Science helps us understand pollution, waste, and climate.' },
        { label: 'Action', text: 'Using knowledge responsibly protects water, air, and living species.' },
        { label: 'Final Answer', text: 'Responsible science helps solve environmental problems and protect Earth for all.' }
      ],
      distractors: [{ text: 'Science has no effect on nature or daily life.', why: 'Human technology deeply affects Earth’s ecosystems.' }]
    },
    {
      id: 's1_l2_q7', level: 2, tag: 'Space & Sky · Questions',
      question: 'List two scientific questions people ask when looking at the night sky.',
      hint: 'Think of stars twinkling, Moon phases, or planets.',
      shape: { type: 'hierarchy_tree', root: 'Night Sky Curiosity', children: ['Why stars shine?', 'Moon phases?', 'Other planets?'] },
      steps: [
        { label: 'Question 1', text: 'Why do stars shine while the Moon changes shape every night?' },
        { label: 'Question 2', text: 'Are there planets around other stars far away?' },
        { label: 'Final Answer', text: 'Examples: Why do stars twinkle? Why does the Moon change shape?' }
      ],
      distractors: [{ text: 'The sky never changes from night to night.', why: 'The Moon, stars, and planets shift across the night sky.' }]
    },
    {
      id: 's1_l2_q8', level: 2, tag: 'Interconnected Topics',
      question: 'How does studying water connect Physics, Chemistry, and Biology together?',
      hint: 'Ice/steam (states), dissolving (substances), and survival (living things).',
      shape: { type: 'hierarchy_tree', root: 'Water Connects All', children: ['States (Ice/Steam)', 'Dissolving Salt', 'Sustains Life'] },
      steps: [
        { label: 'Physical', text: 'Water changes state between ice, liquid, and steam.' },
        { label: 'Living', text: 'Every plant, animal, and human needs water to stay alive.' },
        { label: 'Final Answer', text: 'Water links physical states, chemical dissolving, and biological survival.' }
      ],
      distractors: [{ text: 'Water is only studied in history class.', why: 'Water connects multiple branches of science.' }]
    },
    {
      id: 's1_l2_q9', level: 2, tag: 'Bicycle Repair · Method',
      question: 'A bicycle tyre goes flat. Which test checks if there is a puncture?',
      hint: 'Submerging the inflated tube in water shows air bubbles at the hole.',
      shape: { type: 'concept_chain', nodes: ['Flat Tyre', 'Test Tube in Water', 'Bubbles Reveal Leak'] },
      steps: [
        { label: 'Guess', text: 'Air might be escaping from a tiny hole in the inner tube.' },
        { label: 'Test', text: 'Pump air in and dip the tube in water to watch for bubbles.' },
        { label: 'Final Answer', text: 'Dip the pumped inner tube in water — escaping air bubbles reveal the puncture.' }
      ],
      distractors: [{ text: 'Paint the tyre yellow to see if it stays flat.', why: 'Painting does not detect an air leak.' }]
    },
    {
      id: 's1_l2_q10', level: 2, tag: 'Habit of Mind',
      question: 'Why does the textbook say "Do not accept everything blindly"?',
      hint: 'Good learners check facts, ask "how do we know?", and test claims.',
      shape: { type: 'concept_chain', nodes: ['Hear a Claim', 'Ask for Evidence', 'Verify with Facts'] },
      steps: [
        { label: 'Caution', text: 'Some rumours or guesses sound true but lack real proof.' },
        { label: 'Scientific Habit', text: 'Always ask for evidence and test claims logically.' },
        { label: 'Final Answer', text: 'Checking evidence protects us from myths and builds true understanding.' }
      ],
      distractors: [{ text: 'You should disagree with every fact even after proof.', why: 'Science accepts ideas once strong evidence supports them.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's1_l3_q1', level: 3, tag: 'Fair Test · Variables',
      question: 'To test whether sunlight helps a bean plant grow faster, what must you keep the SAME?',
      hint: 'Change only ONE factor (sunlight); keep soil, water, pot, and seed identical.',
      shape: { type: 'compare_card', leftTitle: 'Change (1 Thing)', rightTitle: 'Keep Same', left: 'Sunlight', right: 'Water, Soil, Seed' },
      steps: [
        { label: 'Identify Factor', text: 'We are testing sunlight, so one pot gets sun and one stays in shade.' },
        { label: 'Control Rest', text: 'Keep seed type, soil, pot size, and water amount identical.' },
        { label: 'Explain Why', text: 'Only then can we know sunlight caused any growth difference.' },
        { label: 'Final Answer', text: 'Keep water, soil, pot size, and seed type the same so the test is fair.' }
      ],
      distractors: [{ text: 'Give the sunny pot double water and different soil.', why: 'Changing multiple factors makes it impossible to know what caused the difference.' }]
    },
    {
      id: 's1_l3_q2', level: 3, tag: 'Inference vs Observation',
      question: 'Distinguish between an observation and an inference: "The ground is wet, so it must have rained."',
      hint: 'What you directly SEE = observation. What you GUESS from it = inference.',
      shape: { type: 'compare_card', leftTitle: 'Observation', rightTitle: 'Inference', left: 'Ground is wet', right: 'It rained' },
      steps: [
        { label: 'Direct Fact', text: '"The ground is wet" is directly seen with our eyes — observation.' },
        { label: 'Guess / Reason', text: '"It must have rained" is a conclusion drawn — inference (a sprinkler could also wet it).' },
        { label: 'Final Answer', text: 'Observation: ground is wet. Inference: it must have rained.' }
      ],
      distractors: [{ text: '"It must have rained" is the direct observation.', why: 'Unless you saw rain fall, it is an inference, not an observation.' }]
    },
    {
      id: 's1_l3_q3', level: 3, tag: 'Mini Investigation · Bulb',
      question: 'A torch does not glow. List TWO testable hypotheses and how you would test each.',
      hint: 'Check batteries/cells first, then check the bulb filament.',
      shape: { type: 'hierarchy_tree', root: 'Torch Not Glowing', children: ['Dead Cells?', 'Fused Bulb?', 'Loose Switch?'] },
      steps: [
        { label: 'Hypothesis 1', text: 'Cells are dead or reversed → Test by inserting fresh cells correctly.' },
        { label: 'Hypothesis 2', text: 'Bulb is fused → Test by swapping in a working bulb.' },
        { label: 'Final Answer', text: 'Test (1) fresh cells in the right direction and (2) a working bulb.' }
      ],
      distractors: [{ text: 'Hit the torch hard until it glows.', why: 'Systematic swapping tests isolate the real cause safely.' }]
    },
    {
      id: 's1_l3_q4', level: 3, tag: 'Science & Technology',
      question: 'Give one example of how a scientific idea becomes useful technology.',
      hint: 'Think of electricity → bulbs/fans, or magnetism → compass.',
      shape: { type: 'concept_chain', nodes: ['Scientific Principle', 'Engineering Design', 'Useful Technology'] },
      steps: [
        { label: 'Idea', text: 'Science discovers that a magnet always points North–South.' },
        { label: 'Application', text: 'Engineers place a tiny magnet on a pivot inside a dial.' },
        { label: 'Final Answer', text: 'The science of magnetism became the magnetic compass used for navigation.' }
      ],
      distractors: [{ text: 'Technology works without any scientific principles.', why: 'Tools and machines apply scientific discoveries.' }]
    },
    {
      id: 's1_l3_q5', level: 3, tag: 'Evidence Check · Claim',
      question: 'A friend claims "Cold water freezes faster than hot water." How do you test it fairly?',
      hint: 'Equal volume, identical cups, same freezer shelf, record time every 10 minutes.',
      shape: { type: 'concept_chain', nodes: ['Same Volume & Cups', 'Same Freezer Spot', 'Log Time to Freeze'] },
      steps: [
        { label: 'Setup', text: 'Pour equal volumes of cold (15 °C) and warm (50 °C) water into identical cups.' },
        { label: 'Control', text: 'Place both cups side by side inside the same freezer.' },
        { label: 'Measure', text: 'Record temperature/time until each cup freezes solid.' },
        { label: 'Final Answer', text: 'Compare equal cups in the same freezer and log the exact time each freezes.' }
      ],
      distractors: [{ text: 'Put one tiny spoon of cold water and one huge jug of hot water.', why: 'Different volumes make the comparison unfair.' }]
    },
    {
      id: 's1_l3_q6', level: 3, tag: 'Question Framing',
      question: 'Turn the vague wonder "Clouds are cool!" into a sharp, testable science question.',
      hint: 'A good science question asks about a measurable cause, pattern, or effect.',
      shape: { type: 'compare_card', leftTitle: 'Vague Remark', rightTitle: 'Testable Question', left: '"Clouds are cool!"', right: 'Which clouds bring rain?' },
      steps: [
        { label: 'Identify Variable', text: 'Focus on colour, height, shape, or weather after a cloud appears.' },
        { label: 'Frame Clearly', text: 'Ask: "Are dark grey clouds more likely to bring rain than thin white ones?"' },
        { label: 'Final Answer', text: 'Testable question: "Do dark, thick clouds bring rain more often than light white clouds?"' }
      ],
      distractors: [{ text: '"Why are clouds the nicest thing in the universe?"', why: '"Nicest" is an opinion, not a testable measurement.' }]
    },
    {
      id: 's1_l3_q7', level: 3, tag: 'Multiple Explanations',
      question: 'Why do scientists sometimes have TWO different hypotheses for the same event?',
      hint: 'Before testing, more than one idea can fit the first clue.',
      shape: { type: 'hierarchy_tree', root: 'One Clue', children: ['Hypothesis A', 'Hypothesis B', 'Test Picks Best'] },
      steps: [
        { label: 'Reason', text: 'Early clues rarely tell the whole story — several ideas may seem possible.' },
        { label: 'Resolution', text: 'New experiments rule out weaker hypotheses and support the best fit.' },
        { label: 'Final Answer', text: 'Early clues fit multiple explanations; further testing shows which one matches evidence.' }
      ],
      distractors: [{ text: 'Because science facts depend on personal mood.', why: 'Evidence eventually decides between competing hypotheses.' }]
    },
    {
      id: 's1_l3_q8', level: 3, tag: 'Repeating Experiments',
      question: 'Why do scientists repeat an experiment 3 or more times instead of trusting 1 trial?',
      hint: 'One lucky mistake could skew a single result.',
      shape: { type: 'cycle_ring', stages: ['Trial 1', 'Trial 2', 'Trial 3', 'Compare Mean'] },
      steps: [
        { label: 'Risk of 1 Trial', text: 'A single trial might suffer a measuring slip or accident.' },
        { label: 'Benefit', text: 'Consistent results across trials prove the finding is reliable.' },
        { label: 'Final Answer', text: 'Repeating trials catches accidental errors and confirms reliable results.' }
      ],
      distractors: [{ text: 'To waste time and lab materials.', why: 'Repeatability is essential for trustworthy science.' }]
    },
    {
      id: 's1_l3_q9', level: 3, tag: 'Safety · Science Lab',
      question: 'Why should we NEVER taste an unknown powder during a science investigation?',
      hint: 'Some substances look identical to salt or sugar but are harmful.',
      shape: { type: 'concept_chain', nodes: ['Unknown Powder', 'Looks Like Salt?', 'Never Taste — Unsafe!'] },
      steps: [
        { label: 'Risk', text: 'Harmful chemicals can look exactly like harmless sugar or salt.' },
        { label: 'Safe Habit', text: 'Use safe observations, labels, or approved tests instead.' },
        { label: 'Final Answer', text: 'Unknown substances may be toxic; rely on labels and safe tests, never taste.' }
      ],
      distractors: [{ text: 'Tasting is the fastest way to identify every white powder.', why: 'Tasting unknown chemicals can cause severe poisoning.' }]
    },
    {
      id: 's1_l3_q10', level: 3, tag: 'Big Picture · Synthesis',
      question: 'How does the chapter link "Wonder" in Class VI to solving real-world problems?',
      hint: 'Curiosity → understanding nature → clean energy, medicine, and protecting Earth.',
      shape: { type: 'concept_chain', nodes: ['Childhood Wonder', 'Scientific Method', 'Real-World Solutions'] },
      steps: [
        { label: 'Spark', text: 'Asking simple questions trains our brain to investigate carefully.' },
        { label: 'Impact', text: 'That same habit leads to vaccines, clean water, and solar power.' },
        { label: 'Final Answer', text: 'Wonder fuels the scientific method, turning curiosity into solutions that help humanity.' }
      ],
      distractors: [{ text: 'Wonder stops being useful after primary school.', why: 'Great scientists keep their curiosity lifelong.' }]
    }
  ]
};
