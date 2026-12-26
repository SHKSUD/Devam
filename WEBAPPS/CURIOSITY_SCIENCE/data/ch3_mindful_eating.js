window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['3'] = {
  title: 'Step-by-Step Science · Ch 3 Mindful Eating',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's3_l1_q1', level: 1, tag: 'Nutrients · Energy',
      question: 'Which two main nutrients are called "energy-giving foods"?',
      hint: 'One gives quick energy (rice/potato); the other stores even more energy (ghee/nuts).',
      shape: { type: 'hierarchy_tree', root: 'Energy-Giving Foods', children: ['Carbohydrates', 'Fats'] },
      steps: [
        { label: 'Quick Energy', text: 'Carbohydrates (rice, wheat, potato) give quick energy.' },
        { label: 'Stored Energy', text: 'Fats (ghee, oil, nuts) give even more energy per gram.' },
        { label: 'Final Answer', text: 'Carbohydrates and Fats are the energy-giving nutrients.' }
      ],
      distractors: [{ text: 'Vitamins and water give the most energy.', why: 'Vitamins protect health; they do not supply calories/energy.' }]
    },
    {
      id: 's3_l1_q2', level: 1, tag: 'Nutrients · Growth',
      question: 'Which nutrient is known as "body-building food" for growing children?',
      hint: 'Found in dal (pulses), milk, eggs, paneer, and soya.',
      shape: { type: 'vocab_card', word: 'Proteins', meaning: 'Growth & body repair' },
      steps: [
        { label: 'Function', text: 'Growing muscles and repairing tissues requires building blocks.' },
        { label: 'Sources', text: 'Pulses, milk, paneer, eggs, fish, and nuts are rich in proteins.' },
        { label: 'Final Answer', text: 'Proteins are called body-building foods.' }
      ],
      distractors: [{ text: 'Roughage (fibre) builds muscles.', why: 'Roughage aids digestion, not muscle growth.' }]
    },
    {
      id: 's3_l1_q3', level: 1, tag: 'Food Test · Starch',
      question: 'What colour appears when iodine solution is dropped on a food containing starch?',
      hint: 'Think of testing a slice of raw potato!',
      shape: { type: 'concept_chain', nodes: ['Food + Starch', '+ Iodine Solution', 'Blue-Black Colour'] },
      steps: [
        { label: 'Reagent', text: 'Add 2–3 drops of dilute iodine solution to the food sample.' },
        { label: 'Positive Sign', text: 'If starch is present, the spot turns blue-black.' },
        { label: 'Final Answer', text: 'Iodine turns blue-black in the presence of starch.' }
      ],
      distractors: [{ text: 'Iodine turns bright neon pink.', why: 'Blue-black is the positive starch test colour.' }]
    },
    {
      id: 's3_l1_q4', level: 1, tag: 'Food Test · Fats',
      question: 'How can you test a crushed peanut for fat using only a sheet of paper?',
      hint: 'Press it gently — hold the paper up to light!',
      shape: { type: 'concept_chain', nodes: ['Crush on Paper', 'Check Under Light', 'Oily Translucent Patch'] },
      steps: [
        { label: 'Action', text: 'Wrap the food in paper and crush it gently (let water dry).' },
        { label: 'Observation', text: 'An oily, translucent patch stays visible against light.' },
        { label: 'Final Answer', text: 'An oily patch on paper shows the presence of fats.' }
      ],
      distractors: [{ text: 'The paper turns purple instantly.', why: 'Violet/purple is the protein test, not the fat test.' }]
    },
    {
      id: 's3_l1_q5', level: 1, tag: 'Food Test · Proteins',
      question: 'Which colour confirms the presence of protein using copper sulphate and caustic soda?',
      hint: 'Think of the Biuret protein test colour — starts with V.',
      shape: { type: 'concept_chain', nodes: ['Protein Paste', '+ CuSO₄ + Caustic Soda', 'Violet Colour'] },
      steps: [
        { label: 'Chemicals', text: 'Add copper sulphate solution and caustic soda to the food paste.' },
        { label: 'Positive Sign', text: 'Shake gently — a violet colour confirms protein.' },
        { label: 'Final Answer', text: 'A violet colour confirms the presence of proteins.' }
      ],
      distractors: [{ text: 'Blue-black confirms protein.', why: 'Blue-black tests starch (carbohydrates), not protein.' }]
    },
    {
      id: 's3_l1_q6', level: 1, tag: 'Deficiency · Vitamin A',
      question: 'Deficiency of Vitamin A causes which health problem?',
      hint: 'Remember carrots keep your eyes healthy in dim light.',
      shape: { type: 'vocab_card', word: 'Vitamin A', meaning: 'Low → Night blindness' },
      steps: [
        { label: 'Role', text: 'Vitamin A keeps our eyes and skin healthy.' },
        { label: 'Deficiency', text: 'Lack of it leads to poor vision in darkness (night blindness).' },
        { label: 'Final Answer', text: 'Deficiency of Vitamin A causes loss of vision / night blindness.' }
      ],
      distractors: [{ text: 'Deficiency of Vitamin A causes goitre.', why: 'Goitre is caused by lack of iodine.' }]
    },
    {
      id: 's3_l1_q7', level: 1, tag: 'Deficiency · Vitamin C',
      question: 'Bleeding gums and slow-healing wounds point to a lack of which vitamin?',
      hint: 'Found in citrus fruits like amla, lemon, and orange.',
      shape: { type: 'concept_chain', nodes: ['Low Vitamin C', 'Scurvy', 'Bleeding Gums'] },
      steps: [
        { label: 'Symptom Link', text: 'Bleeding gums and weak healing are signs of scurvy.' },
        { label: 'Missing Nutrient', text: 'Scurvy happens due to lack of Vitamin C (citrus/amla).' },
        { label: 'Final Answer', text: 'Vitamin C deficiency causes scurvy (bleeding gums).' }
      ],
      distractors: [{ text: 'Vitamin D causes bleeding gums.', why: 'Vitamin D deficiency causes rickets (soft bent bones).' }]
    },
    {
      id: 's3_l1_q8', level: 1, tag: 'Deficiency · Iodine & Iron',
      question: 'Match Goitre and Anaemia with their missing minerals.',
      hint: 'Swollen neck gland = Iodine; low energy/pale blood = Iron.',
      shape: { type: 'compare_card', leftTitle: 'Goitre', rightTitle: 'Anaemia', left: 'Low Iodine', right: 'Low Iron' },
      steps: [
        { label: 'Goitre', text: 'Swollen neck gland caused by deficiency of Iodine.' },
        { label: 'Anaemia', text: 'Weakness and fatigue caused by deficiency of Iron.' },
        { label: 'Final Answer', text: 'Goitre → Iodine deficiency; Anaemia → Iron deficiency.' }
      ],
      distractors: [{ text: 'Goitre → Iron; Anaemia → Iodine.', why: 'The two minerals are swapped.' }]
    },
    {
      id: 's3_l1_q9', level: 1, tag: 'Roughage & Water',
      question: 'Why do we need roughage (dietary fibre) even though it gives no energy?',
      hint: 'It helps our body clear out undigested food smoothly.',
      shape: { type: 'concept_chain', nodes: ['Eat Whole Fibre', 'Adds Bulk in Gut', 'Smooth Digestion'] },
      steps: [
        { label: 'Sources', text: 'Whole grains, fruits, vegetables, and pulses supply dietary fibre.' },
        { label: 'Role', text: 'It prevents constipation and helps get rid of undigested food.' },
        { label: 'Final Answer', text: 'Roughage keeps our digestion smooth and helps remove undigested waste.' }
      ],
      distractors: [{ text: 'Roughage replaces water completely.', why: 'We need both roughage AND plenty of water daily.' }]
    },
    {
      id: 's3_l1_q10', level: 1, tag: 'Balanced Diet',
      question: 'What makes a meal a "balanced diet"?',
      hint: 'Right amounts of ALL nutrients + roughage + water!',
      shape: { type: 'hierarchy_tree', root: 'Balanced Diet', children: ['Carbs & Fats', 'Proteins', 'Vitamins + Fibre'] },
      steps: [
        { label: 'Include All', text: 'Carbs, fats, proteins, vitamins, minerals in right quantities.' },
        { label: 'Don’t Forget', text: 'Plus enough roughage (fibre) and clean water.' },
        { label: 'Final Answer', text: 'A balanced diet has all nutrients, roughage, and water in the right proportions.' }
      ],
      distractors: [{ text: 'Eating only expensive chocolate and chips.', why: 'Junk food lacks balanced vitamins, minerals, and fibre.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's3_l2_q1', level: 2, tag: 'Deficiency · Vitamin D',
      question: 'A child has soft, bent leg bones. Name the disease, missing vitamin, and one natural source.',
      hint: 'Sunlight helps our skin make this vitamin!',
      shape: { type: 'concept_chain', nodes: ['Low Vitamin D', 'Rickets', 'Soft Bent Bones'] },
      steps: [
        { label: 'Disease', text: 'Soft, bent bones indicate Rickets.' },
        { label: 'Vitamin', text: 'Rickets is caused by Vitamin D deficiency.' },
        { label: 'Source', text: 'Morning sunlight helps our body make Vitamin D (also milk, eggs).' },
        { label: 'Final Answer', text: 'Rickets — caused by Vitamin D deficiency; prevented by sunlight and milk.' }
      ],
      distractors: [{ text: 'Scurvy — caused by Vitamin C deficiency.', why: 'Scurvy affects gums, not bone bending.' }]
    },
    {
      id: 's3_l2_q2', level: 2, tag: 'Deficiency · Vitamin B1',
      question: 'Weak muscles and very little energy for work are symptoms of which deficiency disease?',
      hint: 'Starts with B — repeat the name twice!',
      shape: { type: 'concept_chain', nodes: ['Low Vitamin B1', 'Beriberi', 'Weak Muscles'] },
      steps: [
        { label: 'Check Symptoms', text: 'Weak muscles and extreme tiredness point to Beriberi.' },
        { label: 'Missing Nutrient', text: 'Lack of Vitamin B1 causes Beriberi.' },
        { label: 'Final Answer', text: 'Beriberi — caused by Vitamin B1 deficiency.' }
      ],
      distractors: [{ text: 'Night blindness from Vitamin A.', why: 'Night blindness affects vision, not muscle strength.' }]
    },
    {
      id: 's3_l2_q3', level: 2, tag: 'Millets · Nutri-cereals',
      question: 'Why are millets like jowar, bajra, and ragi called "nutri-cereals"?',
      hint: 'They pack iron, calcium, vitamins, and dietary fibre.',
      shape: { type: 'hierarchy_tree', root: 'Millets (Ragi/Bajra)', children: ['Vitamins & Iron', 'Calcium', 'High Fibre'] },
      steps: [
        { label: 'Nutrients', text: 'Millets are rich in minerals (iron, calcium), vitamins, and fibre.' },
        { label: 'Eco Bonus', text: 'They grow easily in local climates with less water.' },
        { label: 'Final Answer', text: 'Millets provide rich vitamins, minerals, and fibre while fitting local diets.' }
      ],
      distractors: [{ text: 'Millets contain only pure sugar and oil.', why: 'Millets are nutrient-dense whole grains.' }]
    },
    {
      id: 's3_l2_q4', level: 2, tag: 'Food Miles',
      question: 'What are "food miles", and why is eating local seasonal food better?',
      hint: 'Distance travelled from farm to your plate!',
      shape: { type: 'concept_chain', nodes: ['Farm', 'Transport Distance', 'Your Plate = Food Miles'] },
      steps: [
        { label: 'Define', text: 'Food miles = total distance food travels from grower to consumer.' },
        { label: 'Why Local', text: 'Shorter travel keeps food fresher, cheaper, and lowers fuel pollution.' },
        { label: 'Final Answer', text: 'Food miles measure travel distance; local food is fresher and creates less pollution.' }
      ],
      distractors: [{ text: 'Food miles count how many spoons you eat.', why: 'It measures the transport distance from farm to plate.' }]
    },
    {
      id: 's3_l2_q5', level: 2, tag: 'Cooking · Vitamin Loss',
      question: 'Why should we avoid overcooking vegetables or throwing away rice-washing water?',
      hint: 'Heat destroys Vitamin C and washing washes away water-soluble vitamins.',
      shape: { type: 'concept_chain', nodes: ['Excess Heat / Rinsing', 'Vitamins Lost', 'Steam / Cook Gently'] },
      steps: [
        { label: 'Heat Effect', text: 'Excess heat destroys delicate nutrients like Vitamin C.' },
        { label: 'Water Effect', text: 'Repeated washing after peeling removes minerals and vitamins.' },
        { label: 'Final Answer', text: 'Overcooking and repeated rinsing destroy Vitamin C and wash out essential minerals.' }
      ],
      distractors: [{ text: 'Boiling vegetables for 2 hours doubles Vitamin C.', why: 'Prolonged heat destroys Vitamin C.' }]
    },
    {
      id: 's3_l2_q6', level: 2, tag: 'Regional Diets',
      question: 'Why do traditional diets differ between Punjab, Tamil Nadu, and West Bengal?',
      hint: 'Connect climate, soil, and locally grown crops!',
      shape: { type: 'compare_card', leftTitle: 'Punjab', rightTitle: 'Tamil Nadu / Bengal', left: 'Wheat, Makki, Dal', right: 'Rice, Idli, Fish' },
      steps: [
        { label: 'Crop Link', text: 'People eat what grows best in their local soil and climate.' },
        { label: 'Example', text: 'Wheat thrives in Punjab; rice and fish are abundant in coastal/delta regions.' },
        { label: 'Final Answer', text: 'Regional diets reflect local climate, crops, soil, and cultural traditions.' }
      ],
      distractors: [{ text: 'Everyone in India grows the exact same single crop.', why: 'India’s diverse climates support varied crops and foods.' }]
    },
    {
      id: 's3_l2_q7', level: 2, tag: 'Fortified Food',
      question: 'Why is iodine added to common table salt (iodised salt)?',
      hint: 'To prevent goitre across inland regions far from the sea.',
      shape: { type: 'concept_chain', nodes: ['Low-Iodine Soil', 'Fortified Salt (+I)', 'Prevents Goitre'] },
      steps: [
        { label: 'Need', text: 'Inland soils often lack enough natural iodine.' },
        { label: 'Fortification', text: 'Adding tiny safe amounts of iodine to salt protects everyone daily.' },
        { label: 'Final Answer', text: 'Iodised salt prevents iodine deficiency and goitre across the population.' }
      ],
      distractors: [{ text: 'To make salt taste sweeter.', why: 'Iodine is added for nutrition, not sweetness.' }]
    },
    {
      id: 's3_l2_q8', level: 2, tag: 'Compare · Junk vs Wholesome',
      question: 'Why is a bowl of roasted chana better than a packet of deep-fried chips?',
      hint: 'Compare protein & fibre vs. excess fat & salt.',
      shape: { type: 'compare_card', leftTitle: 'Roasted Chana', rightTitle: 'Fried Chips', left: 'Protein + Fibre', right: 'High Fat + Salt' },
      steps: [
        { label: 'Chana', text: 'Gives protein, fibre, and iron for steady energy and growth.' },
        { label: 'Chips', text: 'High in refined carbs, oil, and salt — low in vitamins and protein.' },
        { label: 'Final Answer', text: 'Roasted chana builds strength with protein and fibre; chips add excess fat and salt.' }
      ],
      distractors: [{ text: 'Fried chips contain more muscle-building protein than chana.', why: 'Pulses like chana are far richer in protein.' }]
    },
    {
      id: 's3_l2_q9', level: 2, tag: 'Fats · Energy Density',
      question: 'Which gives more energy per equal weight: 10 g of rice or 10 g of ghee?',
      hint: 'Fats store about twice as much energy as carbohydrates.',
      shape: { type: 'compare_card', leftTitle: '10 g Rice (Carbs)', rightTitle: '10 g Ghee (Fat)', left: 'Quick energy', right: '~2× more energy' },
      steps: [
        { label: 'Identify', text: 'Rice is mostly carbohydrates; ghee is pure fat.' },
        { label: 'Compare', text: 'Fats provide much more energy per gram than carbohydrates.' },
        { label: 'Final Answer', text: '10 g of ghee gives much more energy than 10 g of rice.' }
      ],
      distractors: [{ text: '10 g of rice has more calories than 10 g of ghee.', why: 'Fats are far more energy-dense than carbohydrates.' }]
    },
    {
      id: 's3_l2_q10', level: 2, tag: 'Water · Role',
      question: 'State two vital jobs water does inside the human body.',
      hint: 'Absorbing nutrients + removing waste as sweat and urine.',
      shape: { type: 'hierarchy_tree', root: 'Water in Body', children: ['Absorbs Nutrients', 'Removes Waste', 'Cools Body'] },
      steps: [
        { label: 'Job 1', text: 'Water helps our body absorb dissolved nutrients from food.' },
        { label: 'Job 2', text: 'It removes wastes through urine and sweat and keeps us cool.' },
        { label: 'Final Answer', text: 'Water absorbs nutrients from food and throws out waste as sweat and urine.' }
      ],
      distractors: [{ text: 'Water only provides protein to bones.', why: 'Water contains no protein.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's3_l3_q1', level: 3, tag: 'Lab Deduction · Mystery Food',
      question: 'A food paste turns blue-black with iodine AND leaves an oily patch on paper, but shows NO violet with CuSO₄. Identify its nutrients!',
      hint: 'Read each test result independently: starch(+), fat(+), protein(-).',
      shape: { type: 'hierarchy_tree', root: 'Mystery Food', children: ['Starch: YES', 'Fat: YES', 'Protein: NO'] },
      steps: [
        { label: 'Iodine Test', text: 'Blue-black → Starch (carbohydrate) is PRESENT.' },
        { label: 'Paper Test', text: 'Oily patch → Fat is PRESENT.' },
        { label: 'Biuret Test', text: 'No violet → Protein is ABSENT.' },
        { label: 'Final Answer', text: 'The food contains Starch and Fats, but no Protein (like potato chips).' }
      ],
      distractors: [{ text: 'It contains only Protein and Water.', why: 'No violet means protein is absent.' }]
    },
    {
      id: 's3_l3_q2', level: 3, tag: 'Case Study · Athlete vs Desk',
      question: 'Why does a marathon runner need a different balance of nutrients than an infant?',
      hint: 'Runner burns huge energy (carbs); infant grows rapidly (proteins + calcium).',
      shape: { type: 'compare_card', leftTitle: 'Runner', rightTitle: 'Infant', left: 'High Carbs / Water', right: 'High Protein / Ca' },
      steps: [
        { label: 'Runner Need', text: 'Heavy running burns huge energy and sweat → needs extra carbs & water.' },
        { label: 'Infant Need', text: 'Rapid height and bone growth → needs extra protein and calcium.' },
        { label: 'Final Answer', text: 'A balanced diet depends on age, growth stage, and physical activity.' }
      ],
      distractors: [{ text: 'Everyone on Earth needs the exact same plate size and nutrients.', why: 'Needs shift with age, gender, and activity level.' }]
    },
    {
      id: 's3_l3_q3', level: 3, tag: 'History · Sailors & Scurvy',
      question: 'Why did old-time sailors on long sea voyages suffer from bleeding gums until limes were packed?',
      hint: 'No fresh fruits for months → Vitamin C hit zero → Scurvy!',
      shape: { type: 'concept_chain', nodes: ['No Fresh Fruit at Sea', 'Vitamin C Deficiency', 'Scurvy Cured by Limes'] },
      steps: [
        { label: 'Cause', text: 'Months without fresh fruits/veggies starved sailors of Vitamin C.' },
        { label: 'Disease', text: 'They developed scurvy (bleeding gums, extreme weakness).' },
        { label: 'Cure', text: 'James Lind showed citrus fruits like lemons/limes quickly cured it.' },
        { label: 'Final Answer', text: 'Limes restored Vitamin C, curing and preventing scurvy on long voyages.' }
      ],
      distractors: [{ text: 'Sailors needed more fried biscuits to stop bleeding gums.', why: 'Only Vitamin C from fresh citrus/food cures scurvy.' }]
    },
    {
      id: 's3_l3_q4', level: 3, tag: 'Fat Test · Water Trap',
      question: 'After rubbing cucumber on paper, a wet patch appears. How do you prove it is water, NOT fat?',
      hint: 'Let the paper dry in air/sunlight for 5 minutes!',
      shape: { type: 'concept_chain', nodes: ['Wet Patch Appears', 'Dry Paper 5 Min', 'Gone = Water · Stays = Fat'] },
      steps: [
        { label: 'Observation', text: 'Both water and oil make paper look translucent when fresh.' },
        { label: 'Key Check', text: 'Leave the paper to dry — water evaporates, oil stays forever.' },
        { label: 'Final Answer', text: 'Dry the paper: if the patch vanishes, it was water, not fat.' }
      ],
      distractors: [{ text: 'Any wet mark immediately proves pure ghee.', why: 'Water also wets paper temporarily until it dries.' }]
    },
    {
      id: 's3_l3_q5', level: 3, tag: 'Menu Design · Balanced Plate',
      question: 'Check this lunch: white rice + potato curry + sweet biscuit. What TWO groups are missing?',
      hint: 'Rice, potato, and biscuit are ALL carbs! Where is growth & protection?',
      shape: { type: 'compare_card', leftTitle: 'Present', rightTitle: 'Missing', left: 'Mostly Carbs', right: 'Proteins + Vit/Fibre' },
      steps: [
        { label: 'Audit Plate', text: 'Rice, potato, and biscuit are heavy on carbohydrates.' },
        { label: 'Spot Gaps', text: 'No protein (dal/paneer/curd) and no fresh veggies/fruits (vitamins, fibre).' },
        { label: 'Final Answer', text: 'Missing Proteins (add dal/curd) and Vitamins/Minerals/Fibre (add salad/fruit).' }
      ],
      distractors: [{ text: 'The plate is missing more white sugar.', why: 'It already has excess carbohydrates.' }]
    },
    {
      id: 's3_l3_q6', level: 3, tag: 'Control Test · Starch',
      question: 'If you drop iodine on a boiled potato AND on plain water, why do both tests help?',
      hint: 'Water shows iodine’s normal brown colour so you can spot the blue-black change.',
      shape: { type: 'compare_card', leftTitle: 'Plain Water', rightTitle: 'Boiled Potato', left: 'Stays brown (control)', right: 'Turns blue-black' },
      steps: [
        { label: 'Water Baseline', text: 'Iodine stays yellowish-brown in plain water (no starch).' },
        { label: 'Comparison', text: 'Comparing clearly confirms the blue-black shift in potato is real.' },
        { label: 'Final Answer', text: 'Water acts as a control showing iodine’s original colour for comparison.' }
      ],
      distractors: [{ text: 'Plain water is rich in hidden starch.', why: 'Pure water has zero starch and serves as a negative control.' }]
    },
    {
      id: 's3_l3_q7', level: 3, tag: 'Health · Excess Fat',
      question: 'We know fats give energy. Why does eating TOO much fried fat cause obesity?',
      hint: 'Unused extra energy gets stored as body fat.',
      shape: { type: 'concept_chain', nodes: ['Excess Fat Intake', 'More Energy Than Used', 'Stored → Obesity'] },
      steps: [
        { label: 'Energy Balance', text: 'When intake exceeds what you burn through play/work, surplus energy stays.' },
        { label: 'Result', text: 'Extra fat gets stored under the skin and organs, causing obesity.' },
        { label: 'Final Answer', text: 'Unburned excess fat accumulates in the body, leading to obesity and health risks.' }
      ],
      distractors: [{ text: 'Extra fat automatically turns into vitamins.', why: 'Fats are stored as adipose tissue, not vitamins.' }]
    },
    {
      id: 's3_l3_q8', level: 3, tag: 'Deficiency · Calcium + D',
      question: 'Why does drinking milk alone sometimes fail to build strong bones without sunlight?',
      hint: 'Vitamin D helps the body actually absorb calcium!',
      shape: { type: 'concept_chain', nodes: ['Calcium (Milk)', '+ Vitamin D (Sun)', 'Strong Bones'] },
      steps: [
        { label: 'Nutrient 1', text: 'Milk supplies calcium — the brick for bones.' },
        { label: 'Nutrient 2', text: 'Vitamin D (from sunlight) helps the body absorb that calcium.' },
        { label: 'Final Answer', text: 'Without Vitamin D from sunlight, calcium cannot be absorbed properly for strong bones.' }
      ],
      distractors: [{ text: 'Milk dissolves bones in the sun.', why: 'Sunlight triggers Vitamin D production, strengthening bones.' }]
    },
    {
      id: 's3_l3_q9', level: 3, tag: 'Food Waste · Action',
      question: 'Give two practical ways a student can reduce food waste at school.',
      hint: 'Take only what you can eat + store leftovers safely.',
      shape: { type: 'hierarchy_tree', root: 'Zero Food Waste', children: ['Right Portion', 'Compost Peels', 'Share Safely'] },
      steps: [
        { label: 'Action 1', text: 'Serve smaller portions first; take seconds only if still hungry.' },
        { label: 'Action 2', text: 'Compost fruit peels and plan fresh, seasonal tiffins.' },
        { label: 'Final Answer', text: 'Take right-sized portions and compost organic peels to respect food and resources.' }
      ],
      distractors: [{ text: 'Throw away half your tiffin daily so you finish early.', why: 'Wasting food wastes water, land, and farmer effort.' }]
    },
    {
      id: 's3_l3_q10', level: 3, tag: 'Synthesis · Mindful Eating',
      question: 'Summarise what "Mindful Eating" means in three golden rules.',
      hint: 'Balanced nutrients, local/seasonal choices, and zero waste.',
      shape: { type: 'cycle_ring', stages: ['Balanced Plate', 'Local Seasonal', 'No Waste', 'Active Body'] },
      steps: [
        { label: 'Rule 1', text: 'Choose a balanced diet with all nutrients, fibre, and water.' },
        { label: 'Rule 2', text: 'Prefer local, seasonal, minimally processed foods (low food miles).' },
        { label: 'Rule 3', text: 'Eat calmly, chew well, and avoid wasting food.' },
        { label: 'Final Answer', text: 'Balanced nutrition + local seasonal food + zero waste = mindful eating.' }
      ],
      distractors: [{ text: 'Eat as fast as possible while staring at a screen.', why: 'Mindful eating means paying attention to what and how we eat.' }]
    }
  ]
};
