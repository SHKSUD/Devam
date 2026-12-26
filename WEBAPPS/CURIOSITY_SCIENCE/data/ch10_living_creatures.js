window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['10'] = {
  title: 'Step-by-Step Science · Ch 10 Living Creatures',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's10_l1_q1', level: 1, tag: 'Characteristics · List',
      question: 'Name four key traits that separate ALL living things from non-living objects.',
      hint: 'Growth, breathing, food/nutrition, response to stimuli, reproduction!',
      shape: { type: 'hierarchy_tree', root: 'Living Traits', children: ['Grow & Move', 'Breathe & Eat', 'Respond & Reproduce'] },
      steps: [
        { label: 'Energy & Growth', text: 'Living beings need food (nutrition) and grow over time.' },
        { label: 'Life Signs', text: 'They respire (breathe), excrete wastes, respond to stimuli, and reproduce.' },
        { label: 'Final Answer', text: 'Growth, nutrition, respiration, response to stimuli, excretion, and reproduction.' }
      ],
      distractors: [{ text: 'Only objects with wheels and batteries are living.', why: 'Cars move using fuel but cannot grow, respire, or reproduce.' }]
    },
    {
      id: 's10_l1_q2', level: 1, tag: 'Movement · Plants',
      question: 'Plants stay rooted in one spot — give one way they STILL show movement.',
      hint: 'Touch-me-not leaves fold; sunflowers turn toward sunlight!',
      shape: { type: 'concept_chain', nodes: ['External Stimulus', 'Plant Part Bends / Folds', 'Movement Without Walking'] },
      steps: [
        { label: 'Observe', text: 'Touch-me-not (Mimosa) folds its leaves quickly when touched.' },
        { label: 'Another Example', text: 'Climbers coil around supports and shoots bend toward sunlight.' },
        { label: 'Final Answer', text: 'Plants move parts (bending to light, folding leaves) even without walking away.' }
      ],
      distractors: [{ text: 'Plants never show any movement of any kind.', why: 'Plants respond and move slowly (or rapidly like Mimosa).' }]
    },
    {
      id: 's10_l1_q3', level: 1, tag: 'Stimulus · Definition',
      question: 'What is a "stimulus" in biology? Give one quick example.',
      hint: 'Anything around you that triggers a reaction!',
      shape: { type: 'vocab_card', word: 'Stimulus', meaning: 'Change causing a response' },
      steps: [
        { label: 'Define', text: 'A change in our surroundings that makes an organism react.' },
        { label: 'Example', text: 'Bright light makes pupils shrink; hot pan makes you pull your hand back.' },
        { label: 'Final Answer', text: 'A stimulus is a change around us that causes a living response (e.g., light, touch, heat).' }
      ],
      distractors: [{ text: 'A stimulus is a type of plastic bottle.', why: 'Stimulus refers to an environmental trigger.' }]
    },
    {
      id: 's10_l1_q4', level: 1, tag: 'Respiration · Meaning',
      question: 'Why is respiration essential for every living creature?',
      hint: 'Food needs oxygen to release energy inside cells!',
      shape: { type: 'concept_chain', nodes: ['Food + Oxygen', 'Respiration', 'Releases Energy'] },
      steps: [
        { label: 'Breathing vs Energy', text: 'Taking in air brings oxygen into the body.' },
        { label: 'Core Job', text: 'Respiration breaks down food to release energy needed for life.' },
        { label: 'Final Answer', text: 'Respiration releases usable energy from food for growth and activity.' }
      ],
      distractors: [{ text: 'Respiration only makes sound when shouting.', why: 'It releases life-sustaining energy inside every living organism.' }]
    },
    {
      id: 's10_l1_q5', level: 1, tag: 'Excretion · Meaning',
      question: 'What is excretion?',
      hint: 'Getting rid of waste products formed inside the body!',
      shape: { type: 'vocab_card', word: 'Excretion', meaning: 'Removing body wastes' },
      steps: [
        { label: 'Source', text: 'Daily life processes produce unwanted wastes inside the body.' },
        { label: 'Removal', text: 'Removing wastes (like sweat, urine, CO₂) is excretion.' },
        { label: 'Final Answer', text: 'Excretion is the process of removing wastes from a living body.' }
      ],
      distractors: [{ text: 'Excretion means eating breakfast.', why: 'Eating is nutrition; waste removal is excretion.' }]
    },
    {
      id: 's10_l1_q6', level: 1, tag: 'Reproduction · Purpose',
      question: 'Why is reproduction important for living species?',
      hint: 'Produces young ones so the species continues!',
      shape: { type: 'concept_chain', nodes: ['Parent Organisms', 'Produce Young Ones', 'Species Continues'] },
      steps: [
        { label: 'Define', text: 'Reproduction means producing more individuals of one’s own kind.' },
        { label: 'Benefit', text: 'It ensures life continues on Earth across generations.' },
        { label: 'Final Answer', text: 'Reproduction creates new generations so each species keeps surviving.' }
      ],
      distractors: [{ text: 'Reproduction turns plants into rocks.', why: 'It produces new living offspring.' }]
    },
    {
      id: 's10_l1_q7', level: 1, tag: 'Germination · Needs',
      question: 'Name the three basic conditions a seed needs to germinate.',
      hint: 'Water, Air (oxygen), and Suitable Warmth!',
      shape: { type: 'hierarchy_tree', root: 'Seed Germination', children: ['Water (Moisture)', 'Air (Oxygen)', 'Suitable Warmth'] },
      steps: [
        { label: 'Condition 1–2', text: 'Water softens the seed coat; Air supplies oxygen for energy.' },
        { label: 'Condition 3', text: 'Suitable temperature (warmth) activates growth inside the seed.' },
        { label: 'Final Answer', text: 'A seed needs water, air, and suitable warmth to germinate.' }
      ],
      distractors: [{ text: 'Seeds only germinate inside boiling oil.', why: 'Water, air, and moderate warmth trigger germination.' }]
    },
    {
      id: 's10_l1_q8', level: 1, tag: 'Life Cycle · Frog',
      question: 'List the main stages in the life cycle of a frog.',
      hint: 'Egg → Tadpole → Froglet → Adult Frog!',
      shape: { type: 'cycle_ring', stages: ['Spawn (Eggs)', 'Tadpole', 'Froglet', 'Adult Frog'] },
      steps: [
        { label: 'Start', text: 'Eggs (spawn) laid in water hatch into swimming tadpoles.' },
        { label: 'Change', text: 'Tadpole grows legs and lungs → froglet → tail disappears → adult frog.' },
        { label: 'Final Answer', text: 'Egg (spawn) → Tadpole → Froglet → Adult Frog.' }
      ],
      distractors: [{ text: 'Frogs hatch directly as full-grown giant adults.', why: 'Frogs pass through tadpole and froglet stages.' }]
    },
    {
      id: 's10_l1_q9', level: 1, tag: 'Life Cycle · Mosquito',
      question: 'Name the four stages of a mosquito’s life cycle.',
      hint: 'Egg → Larva → Pupa → Adult!',
      shape: { type: 'cycle_ring', stages: ['Egg', 'Larva', 'Pupa', 'Adult'] },
      steps: [
        { label: 'Water Stages', text: 'Eggs laid in stagnant water hatch into larva, then pupa.' },
        { label: 'Adult', text: 'Adult mosquito emerges and flies away.' },
        { label: 'Final Answer', text: 'Egg → Larva → Pupa → Adult Mosquito.' }
      ],
      distractors: [{ text: 'Mosquitoes breed only in dry hot desert sand.', why: 'Larvae and pupae live in stagnant water.' }]
    },
    {
      id: 's10_l1_q10', level: 1, tag: 'Plant Breathing · Stomata',
      question: 'Through which tiny pores on their leaves do plants exchange gases?',
      hint: 'Starts with S — found mostly on the underside of leaves!',
      shape: { type: 'vocab_card', word: 'Stomata', meaning: 'Tiny leaf pores for gas' },
      steps: [
        { label: 'Location', text: 'Microscopic pores mostly on the lower surface of green leaves.' },
        { label: 'Job', text: 'Let oxygen, carbon dioxide, and water vapour move in and out.' },
        { label: 'Final Answer', text: 'Stomata are the tiny leaf pores used for gas exchange.' }
      ],
      distractors: [{ text: 'Plants breathe through wooden shoes.', why: 'Leaves exchange gases via microscopic stomata.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's10_l2_q1', level: 2, tag: 'Car vs Dog · Living Test',
      question: 'A car moves fast and uses fuel. Why is a car NON-living while a dog is LIVING?',
      hint: 'Check growth, reproduction, cells, and natural healing!',
      shape: { type: 'compare_card', leftTitle: 'Car (Non-living)', rightTitle: 'Dog (Living)', left: 'No growth/young', right: 'Grows, breeds, heals' },
      steps: [
        { label: 'Car Limit', text: 'A car cannot grow bigger, reproduce baby cars, or respond naturally.' },
        { label: 'Dog Traits', text: 'A dog grows, respires, excretes, responds to stimuli, and reproduces.' },
        { label: 'Final Answer', text: 'Movement alone does not make something living — a car lacks growth, respiration, and reproduction.' }
      ],
      distractors: [{ text: 'A car is living because it drinks petrol.', why: 'True living things grow, breathe, excrete, and reproduce.' }]
    },
    {
      id: 's10_l2_q2', level: 2, tag: 'Seed Germination · Dark Box',
      question: 'Do most bean seeds need bright SUNLIGHT to start germinating underground?',
      hint: 'Think — where is a seed buried when it first sprouts?',
      shape: { type: 'concept_chain', nodes: ['Underground Soil', 'Water + Air + Warmth', 'Sprouts Without Light!'] },
      steps: [
        { label: 'Start Underground', text: 'Seeds sit in dark soil and use stored food inside the seed.' },
        { label: 'When Light Matters', text: 'Sunlight becomes vital AFTER green leaves emerge to make food.' },
        { label: 'Final Answer', text: 'No — seeds need water, air, and warmth to germinate; sunlight is needed later for leaves.' }
      ],
      distractors: [{ text: 'Seeds can only sprout on top of a glowing bulb.', why: 'Most seeds germinate best in moist, dark, warm soil.' }]
    },
    {
      id: 's10_l2_q3', level: 2, tag: 'Tropism · Gravity & Light',
      question: 'When a seed germinates, which way does the ROOT grow and which way does the SHOOT grow?',
      hint: 'Root goes down into soil; shoot climbs up toward light!',
      shape: { type: 'compare_card', leftTitle: 'Root', rightTitle: 'Shoot', left: 'Grows DOWN (gravity)', right: 'Grows UP (sunlight)' },
      steps: [
        { label: 'Root Direction', text: 'Roots grow downward into soil (toward gravity and water).' },
        { label: 'Shoot Direction', text: 'Shoots grow upward toward sunlight.' },
        { label: 'Final Answer', text: 'Root grows downward; shoot grows upward toward light.' }
      ],
      distractors: [{ text: 'Roots grow up into the sky and leaves grow underground.', why: 'Gravity guides roots down and light guides shoots up.' }]
    },
    {
      id: 's10_l2_q4', level: 2, tag: 'Mosquito Control',
      question: 'Why are we advised NOT to let rainwater collect in old tyres or flowerpots?',
      hint: 'Stagnant water is the nursery for mosquito eggs and larvae!',
      shape: { type: 'concept_chain', nodes: ['Stagnant Water', 'Eggs → Larvae → Pupae', 'Break Cycle: Empty It!'] },
      steps: [
        { label: 'Breeding Spot', text: 'Female mosquitoes lay eggs directly on still, stagnant water.' },
        { label: 'Prevention', text: 'Emptying or covering containers breaks the mosquito life cycle early.' },
        { label: 'Final Answer', text: 'Clearing stagnant water stops mosquito larvae from developing and prevents diseases like dengue.' }
      ],
      distractors: [{ text: 'Old tyres keep drinking water extra cold.', why: 'Stagnant water breeds mosquitoes.' }]
    },
    {
      id: 's10_l2_q5', level: 2, tag: 'Growth · Plant vs Animal',
      question: 'Compare how growth differs between a human child and a banyan tree.',
      hint: 'Humans stop growing tall after adulthood; trees keep growing for life!',
      shape: { type: 'compare_card', leftTitle: 'Human / Animal', rightTitle: 'Plant / Tree', left: 'Stops at adulthood', right: 'Continues lifelong' },
      steps: [
        { label: 'Animals', text: 'Most animals grow up to a certain age and size, then stop growing taller.' },
        { label: 'Plants', text: 'Trees and plants keep adding new branches, roots, and leaves throughout life.' },
        { label: 'Final Answer', text: 'Animal growth is limited to a stage; plant growth continues throughout its lifetime.' }
      ],
      distractors: [{ text: 'Humans keep growing taller until age 100.', why: 'Human height stops increasing in late teens/early adulthood.' }]
    },
    {
      id: 's10_l2_q6', level: 2, tag: 'Dead vs Non-Living',
      question: 'A fallen wooden pencil came from a tree. Is it living, dead, or non-living?',
      hint: 'Once part of a living tree, now no longer performing life processes.',
      shape: { type: 'compare_card', leftTitle: 'Was Once Alive', rightTitle: 'Never Alive', left: 'Wooden log / pencil', right: 'Stone / iron nail' },
      steps: [
        { label: 'Origin', text: 'Wood was once part of a living tree, unlike stone or plastic.' },
        { label: 'Current State', text: 'Now it cannot grow, respire, or respond — it is non-living (dead organic matter).' },
        { label: 'Final Answer', text: 'It is now non-living (dead), because it came from a once-living tree but has stopped life processes.' }
      ],
      distractors: [{ text: 'A pencil keeps growing longer inside your box.', why: 'Cut wood has no active life processes.' }]
    },
    {
      id: 's10_l2_q7', level: 2, tag: 'Metamorphosis · Change',
      question: 'Compare a baby puppy growing into a dog vs. a tadpole becoming a frog.',
      hint: 'One looks like a mini-adult; the other transforms completely!',
      shape: { type: 'compare_card', leftTitle: 'Puppy → Dog', rightTitle: 'Tadpole → Frog', left: 'Similar body shape', right: 'Complete body change' },
      steps: [
        { label: 'Puppy', text: 'Resembles an adult dog right from birth; simply gets larger.' },
        { label: 'Tadpole', text: 'Starts with tail & gills in water, then completely transforms with legs & lungs.' },
        { label: 'Final Answer', text: 'Puppy grows proportionally; tadpole undergoes dramatic change in form (metamorphosis).' }
      ],
      distractors: [{ text: 'Puppies grow gills and swim underwater first.', why: 'Only amphibians like frogs transform from aquatic larvae.' }]
    },
    {
      id: 's10_l2_q8', level: 2, tag: 'Plant Waste · Excretion',
      question: 'How do plants remove waste substances without kidneys?',
      hint: 'Gases through stomata, excess water drops, falling leaves, gums/resins!',
      shape: { type: 'hierarchy_tree', root: 'Plant Excretion', children: ['Leaf Pores (Gas)', 'Gums & Resins', 'Falling Leaves'] },
      steps: [
        { label: 'Gases', text: 'Release excess O₂/CO₂ and water vapour through stomata.' },
        { label: 'Solids/Liquids', text: 'Store wastes in bark/gums/resins or shed them with old falling leaves.' },
        { label: 'Final Answer', text: 'Plants excrete gases via stomata, secrete gums/resins, and shed old leaves.' }
      ],
      distractors: [{ text: 'Plants produce zero wastes ever.', why: 'Plants excrete safely through stomata, gums, and leaf-fall.' }]
    },
    {
      id: 's10_l2_q9', level: 2, tag: 'Dormant Seeds',
      question: 'Why do dry moong seeds stored inside a jar stay alive yet do NOT sprout?',
      hint: 'They are resting (dormant) until water wakes them up!',
      shape: { type: 'concept_chain', nodes: ['Dry Storage Jar', 'No Water = Dormant', 'Add Water → Sprouts!'] },
      steps: [
        { label: 'State', text: 'Dry seeds are living but dormant (resting slowly).' },
        { label: 'Wake-Up', text: 'Soaking in water with air and warmth restarts germination.' },
        { label: 'Final Answer', text: 'Dry seeds lack moisture, so they remain dormant until water triggers germination.' }
      ],
      distractors: [{ text: 'Dry seeds are made of plastic.', why: 'They are living embryonic plants waiting for water.' }]
    },
    {
      id: 's10_l2_q10', level: 2, tag: 'Response · Mimosa',
      question: 'In a Touch-me-not plant folding when touched, identify the STIMULUS and the RESPONSE.',
      hint: 'Trigger = touch; action = folding leaves.',
      shape: { type: 'compare_card', leftTitle: 'Stimulus', rightTitle: 'Response', left: 'Finger touch', right: 'Leaves fold shut' },
      steps: [
        { label: 'Stimulus', text: 'The gentle touch of a finger is the external change.' },
        { label: 'Response', text: 'The folding inward of the leaflets is the plant’s reaction.' },
        { label: 'Final Answer', text: 'Stimulus: touch · Response: leaves folding shut.' }
      ],
      distractors: [{ text: 'Stimulus: folding leaves · Response: finger touch.', why: 'The trigger is the stimulus; the reaction is the response.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's10_l3_q1', level: 3, tag: 'Lab Proof · 4 Seed Pots',
      question: 'Four bean pots are set up: (A) Dry + air, (B) Flooded under water (no air), (C) Moist + air + fridge (cold), (D) Moist + air + warm. Which germinates?',
      hint: 'Check which pot has ALL THREE: Water + Air + Warmth!',
      shape: { type: 'hierarchy_tree', root: '4 Seed Pots', children: ['A/B: Missing Water/Air', 'C: Too Cold', 'D: Germinates ✓'] },
      steps: [
        { label: 'Eliminate A & B', text: 'A lacks water; B is submerged so air/oxygen is blocked.' },
        { label: 'Eliminate C', text: 'C is too cold inside the fridge.' },
        { label: 'Winner', text: 'D has water, air, AND suitable warmth → germinates cleanly!' },
        { label: 'Final Answer', text: 'Only Pot D germinates — proving all three conditions are required together.' }
      ],
      distractors: [{ text: 'Pot B germinates best because extra water replaces air.', why: 'Seeds need oxygen from air too; flooding suffocates them.' }]
    },
    {
      id: 's10_l3_q2', level: 3, tag: 'Phototropism · Box Test',
      question: 'Place a young potted plant inside a cardboard box with one small side window hole. Predict what happens after 5 days.',
      hint: 'The stem bends straight toward the light source!',
      shape: { type: 'concept_chain', nodes: ['Light Enters Side Hole', 'Auxin Shifts Stem', 'Shoot Bends to Window'] },
      steps: [
        { label: 'Stimulus', text: 'Sunlight enters only through the single side opening.' },
        { label: 'Response', text: 'The growing shoot bends toward the hole to capture light for photosynthesis.' },
        { label: 'Final Answer', text: 'The shoot bends and grows toward the side window hole (phototropism).' }
      ],
      distractors: [{ text: 'The shoot bends away into the darkest corner.', why: 'Shoots always grow toward light.' }]
    },
    {
      id: 's10_l3_q3', level: 3, tag: 'Oil Layer · Mosquito Control',
      question: 'Why does spraying a thin film of oil on stagnant pond water kill mosquito larvae?',
      hint: 'Mosquito larvae breathe air at the water surface — oil blocks their breathing tubes!',
      shape: { type: 'concept_chain', nodes: ['Thin Oil Film on Top', 'Blocks Surface Air', 'Larvae Cannot Breathe'] },
      steps: [
        { label: 'Habit', text: 'Larvae hang just under the surface to breathe air through siphons.' },
        { label: 'Effect', text: 'Oil seals the surface, cutting off air access so larvae cannot survive.' },
        { label: 'Final Answer', text: 'The oil film blocks air supply at the surface, suffocating mosquito larvae.' }
      ],
      distractors: [{ text: 'Oil freezes the pond instantly.', why: 'Oil acts as a physical barrier blocking oxygen.' }]
    },
    {
      id: 's10_l3_q4', level: 3, tag: 'Jagadish Chandra Bose',
      question: 'Which famous Indian scientist invented an instrument to prove plants respond to stimuli?',
      hint: 'Sir J. C. ______ — built the crescograph!',
      shape: { type: 'vocab_card', word: 'J. C. Bose', meaning: 'Built the Crescograph' },
      steps: [
        { label: 'Recall', text: 'Jagadish Chandra Bose studied tiny plant movements and growth.' },
        { label: 'Invention', text: 'He designed the sensitive Crescograph showing plants react to stimuli.' },
        { label: 'Final Answer', text: 'Sir Jagadish Chandra Bose proved plants respond to stimuli using the crescograph.' }
      ],
      distractors: [{ text: 'Isaac Newton invented the crescograph.', why: 'Indian scientist J. C. Bose invented the crescograph.' }]
    },
    {
      id: 's10_l3_q5', level: 3, tag: 'Respiration vs Breathing',
      question: 'Why is breathing ONLY the first step of respiration?',
      hint: 'Breathing moves air in/out; respiration uses O₂ inside cells to release energy!',
      shape: { type: 'compare_card', leftTitle: 'Breathing', rightTitle: 'Respiration', left: 'Air in & out', right: 'Releases cell energy' },
      steps: [
        { label: 'Breathing', text: 'Physical inhaling of oxygen-rich air and exhaling CO₂.' },
        { label: 'Respiration', text: 'Uses that oxygen to break down food and release usable energy.' },
        { label: 'Final Answer', text: 'Breathing brings air in/out; respiration releases energy from food inside the body.' }
      ],
      distractors: [{ text: 'Plants never respire at night.', why: 'All living cells respire day and night to stay alive.' }]
    },
    {
      id: 's10_l3_q6', level: 3, tag: 'Inverted Pot · Root Test',
      question: 'Hang a sprouted bean upside down for a week. Which direction do the NEW root tip and shoot tip turn?',
      hint: 'Gravity pulls roots down; shoots bend back up!',
      shape: { type: 'compare_card', leftTitle: 'New Root Tip', rightTitle: 'New Shoot Tip', left: 'Curves DOWNWARD', right: 'Curves UPWARD' },
      steps: [
        { label: 'Root', text: 'Senses gravity and bends downward toward soil.' },
        { label: 'Shoot', text: 'Senses gravity/light and curves back upward.' },
        { label: 'Final Answer', text: 'The new root curves downward; the new shoot curves upward.' }
      ],
      distractors: [{ text: 'Both keep growing completely upside down forever.', why: 'Roots always turn down and shoots turn up.' }]
    },
    {
      id: 's10_l3_q7', level: 3, tag: 'Cloud Growth Trap',
      question: 'A cloud moves across the sky AND grows bigger. Why is a cloud STILL non-living?',
      hint: 'It only gathers water vapour from outside — no cells, respiration, or reproduction!',
      shape: { type: 'compare_card', leftTitle: 'Cloud', rightTitle: 'Living Organism', left: 'Grows from outside', right: 'Grows from inside' },
      steps: [
        { label: 'External Growth', text: 'Clouds enlarge simply by adding more water droplets externally.' },
        { label: 'Missing Life', text: 'No cells, no food/respiration, no excretion, no reproduction.' },
        { label: 'Final Answer', text: 'Clouds grow externally and lack respiration, nutrition, and reproduction — non-living.' }
      ],
      distractors: [{ text: 'Clouds are giant living animals in the sky.', why: 'Clouds are physical collections of tiny water droplets.' }]
    },
    {
      id: 's10_l3_q8', level: 3, tag: 'Frog Cycle · Habitat Shift',
      question: 'How does the breathing organ of a frog change between its tadpole stage and adult stage?',
      hint: 'Water larva = gills; land adult = lungs (+ moist skin)!',
      shape: { type: 'compare_card', leftTitle: 'Tadpole (Water)', rightTitle: 'Adult Frog', left: 'Breathes via GILLS', right: 'LUNGS + moist skin' },
      steps: [
        { label: 'Tadpole', text: 'Lives strictly underwater → breathes dissolved O₂ using gills.' },
        { label: 'Adult Frog', text: 'Lives on land and water → uses lungs on land and moist skin underwater.' },
        { label: 'Final Answer', text: 'Tadpoles breathe with gills; adult frogs breathe with lungs and moist skin.' }
      ],
      distractors: [{ text: 'Tadpoles have dry feathers and wings.', why: 'Tadpoles are aquatic larvae with tails and gills.' }]
    },
    {
      id: 's10_l3_q9', level: 3, tag: 'Lifespan Comparison',
      question: 'Arrange these organisms roughly from SHORTEST to LONGEST lifespan: Banyan tree, Butterfly, Dog.',
      hint: 'Weeks → ~12–15 years → hundreds of years!',
      shape: { type: 'timeline_bar', events: [{ year: 'Weeks', label: 'Butterfly' }, { year: '12–15 yrs', label: 'Dog' }, { year: '100+ yrs', label: 'Banyan' }], caption: 'Different lifespans' },
      steps: [
        { label: 'Butterfly', text: 'Adults typically live a few weeks.' },
        { label: 'Dog', text: 'Typically lives about 12–15 years.' },
        { label: 'Banyan Tree', text: 'Can live for hundreds of years.' },
        { label: 'Final Answer', text: 'Butterfly < Dog < Banyan tree.' }
      ],
      distractors: [{ text: 'Butterfly lives longer than a banyan tree.', why: 'Trees often outlive insects and mammals by centuries.' }]
    },
    {
      id: 's10_l3_q10', level: 3, tag: 'Synthesis · Complete Life Cycle',
      question: 'Why does every living organism’s life cycle end in death, yet the species survives?',
      hint: 'Individual cycle ends, reproduction keeps the species going!',
      shape: { type: 'cycle_ring', stages: ['Birth', 'Growth', 'Reproduction', 'New Generation'] },
      steps: [
        { label: 'Individual', text: 'Every living organism grows, ages, and eventually dies.' },
        { label: 'Continuity', text: 'Before dying, reproduction passes life to the next generation.' },
        { label: 'Final Answer', text: 'Individuals have finite lifespans, while reproduction ensures species continue.' }
      ],
      distractors: [{ text: 'Living creatures never grow old.', why: 'Finite lifespan + reproduction defines Earth’s living continuity.' }]
    }
  ]
};
