window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['2'] = {
  title: 'Step-by-Step Science · Ch 2 Diversity in the Living World',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's2_l1_q1', level: 1, tag: 'Diversity · Definition',
      question: 'What does "biodiversity" mean in our living world?',
      hint: 'Bio = life; diversity = variety.',
      shape: { type: 'vocab_card', word: 'Biodiversity', meaning: 'Variety of plants & animals' },
      steps: [
        { label: 'Break Word', text: '"Bio" means living; "diversity" means wide variety.' },
        { label: 'State Meaning', text: 'It covers all different plants, animals, and microorganisms on Earth.' },
        { label: 'Final Answer', text: 'Biodiversity is the variety of all living organisms found in a region or on Earth.' }
      ],
      distractors: [{ text: 'Biodiversity means only one kind of tree growing everywhere.', why: 'Diversity refers to rich variety, not just one species.' }]
    },
    {
      id: 's2_l1_q2', level: 1, tag: 'Plant Groups · Herbs',
      question: 'Which plant group has short height and soft, green, tender stems?',
      hint: 'Think of coriander, mint, or tomato plants.',
      shape: { type: 'hierarchy_tree', root: 'Plant Types', children: ['Herbs (soft)', 'Shrubs (bushy)', 'Trees (trunk)'] },
      steps: [
        { label: 'Check Stem', text: 'Soft, green, bendable stems belong to small plants.' },
        { label: 'Name Group', text: 'These small plants are called herbs (e.g., mint, coriander).' },
        { label: 'Final Answer', text: 'Herbs are short plants with soft, green, tender stems.' }
      ],
      distractors: [{ text: 'Trees have soft green stems.', why: 'Trees have thick, hard, woody trunks.' }]
    },
    {
      id: 's2_l1_q3', level: 1, tag: 'Plant Groups · Shrubs',
      question: 'How is a shrub different from a tree?',
      hint: 'Where do the branches start growing on a rose or hibiscus bush?',
      shape: { type: 'compare_card', leftTitle: 'Shrub', rightTitle: 'Tree', left: 'Branches near base', right: 'Tall woody trunk' },
      steps: [
        { label: 'Shrub Stem', text: 'Shrubs have hard, thin woody stems branching close to the ground.' },
        { label: 'Tree Stem', text: 'Trees are tall with a single thick woody trunk branching high up.' },
        { label: 'Final Answer', text: 'Shrubs branch near the base; trees have a tall thick trunk with high branches.' }
      ],
      distractors: [{ text: 'Shrubs are taller than banyan trees.', why: 'Shrubs are medium-height bushy plants.' }]
    },
    {
      id: 's2_l1_q4', level: 1, tag: 'Plant Groups · Climbers',
      question: 'Why do climbers like money plant need a support to grow upward?',
      hint: 'Check how strong or weak their stems are.',
      shape: { type: 'concept_chain', nodes: ['Weak Stem', 'Needs Support', 'Climbs Upward'] },
      steps: [
        { label: 'Stem Trait', text: 'Climbers have thin, weak stems that cannot stand upright alone.' },
        { label: 'Adaptation', text: 'They coil around sticks, walls, or neighbouring trees to reach sunlight.' },
        { label: 'Final Answer', text: 'Climbers have weak stems, so they use external support to climb upward.' }
      ],
      distractors: [{ text: 'Climbers have thick wooden trunks like mango trees.', why: 'Their stems are too weak to hold themselves up.' }]
    },
    {
      id: 's2_l1_q5', level: 1, tag: 'Leaf Venation · Reticulate',
      question: 'What kind of leaf venation looks like a net on both sides of the midrib?',
      hint: 'Found in mango, hibiscus, and peepal leaves.',
      shape: { type: 'vocab_card', word: 'Reticulate', meaning: 'Net-like vein pattern' },
      steps: [
        { label: 'Observe Veins', text: 'Branching veins crisscross like a tiny net around the midrib.' },
        { label: 'Name It', text: 'This net-like design is called reticulate venation.' },
        { label: 'Final Answer', text: 'Net-like veins on both sides of the midrib are called reticulate venation.' }
      ],
      distractors: [{ text: 'This net-like pattern is called parallel venation.', why: 'Parallel veins run straight side by side, as in grass.' }]
    },
    {
      id: 's2_l1_q6', level: 1, tag: 'Leaf Venation · Parallel',
      question: 'Name two plants that show parallel venation in their leaves.',
      hint: 'Think of long, narrow grass-like leaves.',
      shape: { type: 'concept_chain', nodes: ['Long Narrow Leaf', 'Straight Side-by-Side Veins', 'Grass / Wheat / Banana'] },
      steps: [
        { label: 'Pattern', text: 'In parallel venation, veins run straight and parallel to each other.' },
        { label: 'Examples', text: 'Grass, wheat, maize, and banana leaves all show parallel venation.' },
        { label: 'Final Answer', text: 'Grass and wheat (also maize and banana) have parallel venation.' }
      ],
      distractors: [{ text: 'Peepal and mango leaves have parallel venation.', why: 'Peepal and mango leaves have net-like (reticulate) veins.' }]
    },
    {
      id: 's2_l1_q7', level: 1, tag: 'Roots · Types',
      question: 'What is the main difference between a taproot and a fibrous root?',
      hint: 'One main thick root vs. a bunch of thin similar roots.',
      shape: { type: 'compare_card', leftTitle: 'Taproot', rightTitle: 'Fibrous Root', left: '1 main + side roots', right: 'Bunch of thin roots' },
      steps: [
        { label: 'Taproot', text: 'A single thick main root grows deep with smaller lateral roots branching off.' },
        { label: 'Fibrous Root', text: 'A cluster of thin, similar-sized roots spreads out from the stem base.' },
        { label: 'Final Answer', text: 'Taproots have one main thick root; fibrous roots form a bunch of thin roots.' }
      ],
      distractors: [{ text: 'Both root types always have one giant central carrot-like root.', why: 'Only taproots have one main central root.' }]
    },
    {
      id: 's2_l1_q8', level: 1, tag: 'Habitat · Definition',
      question: 'What is a habitat?',
      hint: 'Where an organism naturally lives, eats, and grows.',
      shape: { type: 'vocab_card', word: 'Habitat', meaning: 'Natural home of a living thing' },
      steps: [
        { label: 'Define', text: 'A habitat provides food, water, air, and shelter.' },
        { label: 'Examples', text: 'Examples include deserts, forests, mountains, and ponds.' },
        { label: 'Final Answer', text: 'A habitat is the natural place where a plant or animal lives and survives.' }
      ],
      distractors: [{ text: 'A habitat is the name of a leaf vein.', why: 'Venation describes veins; habitat is a living home.' }]
    },
    {
      id: 's2_l1_q9', level: 1, tag: 'Seeds · Cotyledons',
      question: 'What are plants with TWO seed leaves (cotyledons) called?',
      hint: 'Di = two (like gram, pea, bean).',
      shape: { type: 'compare_card', leftTitle: 'Dicot', rightTitle: 'Monocot', left: '2 seed halves (pea)', right: '1 seed leaf (maize)' },
      steps: [
        { label: 'Prefix Hint', text: '"Di-" means two; "mono-" means one.' },
        { label: 'Example', text: 'Gram, pea, and bean split into two halves — dicotyledons (dicots).' },
        { label: 'Final Answer', text: 'Plants with two cotyledons are called dicots (dicotyledons).' }
      ],
      distractors: [{ text: 'They are called monocots.', why: 'Monocots like wheat and maize have only one cotyledon.' }]
    },
    {
      id: 's2_l1_q10', level: 1, tag: 'Animals · Movement',
      question: 'Match two animals with the body part they use to move.',
      hint: 'Think of fish, birds, or goats.',
      shape: { type: 'hierarchy_tree', root: 'Animal Movement', children: ['Fish → Fins', 'Bird → Wings', 'Goat → Legs'] },
      steps: [
        { label: 'Aquatic', text: 'Fish use fins and tails to swim through water.' },
        { label: 'Aerial', text: 'Birds flap wings to fly through the air.' },
        { label: 'Final Answer', text: 'Fish move with fins; birds move with wings (and goats walk with legs).' }
      ],
      distractors: [{ text: 'Fish use wings to walk on sand.', why: 'Fish are adapted with fins for swimming in water.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's2_l2_q1', level: 2, tag: 'Key Rule · Leaf → Root',
      question: 'You find a plant with reticulate venation in its leaves. Predict its root type and seed type.',
      hint: 'Reticulate venation ↔ Taproot ↔ Dicot!',
      shape: { type: 'concept_chain', nodes: ['Reticulate Leaf', 'Taproot System', 'Dicot (2 Cotyledons)'] },
      steps: [
        { label: 'Leaf Clue', text: 'Reticulate (net-like) venation is the clue.' },
        { label: 'Root Link', text: 'Plants with reticulate venation almost always have a taproot.' },
        { label: 'Seed Link', text: 'They are also generally dicots (2 cotyledons).' },
        { label: 'Final Answer', text: 'Predicted: Taproot system and Dicot seed (2 cotyledons).' }
      ],
      distractors: [{ text: 'Fibrous root and monocot seed.', why: 'Fibrous roots go with parallel venation and monocot seeds.' }]
    },
    {
      id: 's2_l2_q2', level: 2, tag: 'Key Rule · Grass Example',
      question: 'Grass has parallel leaf venation. What root type would you expect without uprooting it?',
      hint: 'Parallel venation goes hand-in-hand with fibrous roots.',
      shape: { type: 'concept_chain', nodes: ['Parallel Veins', 'Fibrous Roots', 'Monocot Seed'] },
      steps: [
        { label: 'Observe Leaf', text: 'Grass blades have straight parallel veins.' },
        { label: 'Apply Pattern', text: 'Parallel venation links directly to fibrous roots.' },
        { label: 'Final Answer', text: 'Grass has fibrous roots (a cluster of thin roots).' }
      ],
      distractors: [{ text: 'A single deep wooden taproot.', why: 'Parallel-veined monocots like grass have fibrous roots.' }]
    },
    {
      id: 's2_l2_q3', level: 2, tag: 'Adaptation · Camel',
      question: 'List two adaptations that help a camel survive in a hot desert.',
      hint: 'Think of its hump, long legs, padded hooves, and little urine.',
      shape: { type: 'hierarchy_tree', root: 'Desert Camel', children: ['Padded Wide Feet', 'Fat in Hump', 'Saves Water'] },
      steps: [
        { label: 'Sand Movement', text: 'Wide, padded feet stop the camel from sinking in loose sand.' },
        { label: 'Energy & Heat', text: 'Its hump stores fat for food; long legs keep its body away from hot sand.' },
        { label: 'Final Answer', text: 'Wide padded feet for sand, long legs away from heat, and a fat-storing hump.' }
      ],
      distractors: [{ text: 'Thick white fur and webbed swimming feet.', why: 'Those belong to cold/aquatic animals, not desert camels.' }]
    },
    {
      id: 's2_l2_q4', level: 2, tag: 'Adaptation · Cactus',
      question: 'How do spines instead of flat leaves help a desert cactus?',
      hint: 'Flat leaves lose lots of water through evaporation.',
      shape: { type: 'concept_chain', nodes: ['Hot Dry Desert', 'Leaves → Spines', 'Saves Precious Water'] },
      steps: [
        { label: 'Desert Problem', text: 'Water is scarce and sunlight causes rapid water loss.' },
        { label: 'Adaptation', text: 'Spines lose far less water than broad leaves; the green stem makes food.' },
        { label: 'Final Answer', text: 'Spines reduce water loss, while the fleshy green stem stores water and performs photosynthesis.' }
      ],
      distractors: [{ text: 'Spines help the cactus absorb ocean waves.', why: 'Cacti live in dry deserts and conserve water.' }]
    },
    {
      id: 's2_l2_q5', level: 2, tag: 'Adaptation · Deodar',
      question: 'Why do mountain trees like Deodar have sloping branches and cone shapes?',
      hint: 'Think about what falls heavily on high mountains in winter.',
      shape: { type: 'concept_chain', nodes: ['Heavy Snowfall', 'Cone Shape + Slopes', 'Snow Slides Off'] },
      steps: [
        { label: 'Challenge', text: 'Heavy snow can weigh down and snap flat branches.' },
        { label: 'Adaptation', text: 'Sloping branches let rainwater and snow slide off easily.' },
        { label: 'Final Answer', text: 'Cone shapes and sloping branches help mountain trees shed snow and rainwater easily.' }
      ],
      distractors: [{ text: 'To trap as much snow on top as possible.', why: 'Trapped snow would break the branches.' }]
    },
    {
      id: 's2_l2_q6', level: 2, tag: 'Adaptation · Fish',
      question: 'Why is a fish’s body streamlined (pointed at front and back)?',
      hint: 'Compare pushing a wide flat box vs. a pointed boat through water.',
      shape: { type: 'concept_chain', nodes: ['Streamlined Shape', 'Less Water Drag', 'Smooth Fast Swim'] },
      steps: [
        { label: 'Water Challenge', text: 'Water pushes back against moving objects.' },
        { label: 'Shape Advantage', text: 'A streamlined shape slices through water with less resistance.' },
        { label: 'Final Answer', text: 'A streamlined body reduces water resistance so fish swim smoothly and fast.' }
      ],
      distractors: [{ text: 'To help fish float upside down in air.', why: 'Streamlining reduces drag in water.' }]
    },
    {
      id: 's2_l2_q7', level: 2, tag: 'Compare · Creeper vs Climber',
      question: 'Distinguish between a creeper and a climber with one example each.',
      hint: 'Pumpkin spreads on the ground; money plant goes up a support.',
      shape: { type: 'compare_card', leftTitle: 'Creeper', rightTitle: 'Climber', left: 'Spreads on ground', right: 'Climbs with support' },
      steps: [
        { label: 'Creeper', text: 'Weak stems spread flat along the ground (e.g., pumpkin, watermelon).' },
        { label: 'Climber', text: 'Weak stems climb upward using a support (e.g., pea, money plant).' },
        { label: 'Final Answer', text: 'Creepers spread on the ground (pumpkin); climbers grow up supports (money plant).' }
      ],
      distractors: [{ text: 'Watermelons climb high up mango trees.', why: 'Heavy fruits like watermelon grow on creepers along the ground.' }]
    },
    {
      id: 's2_l2_q8', level: 2, tag: 'Habitat · Aquatic vs Terrestrial',
      question: 'Group these into terrestrial and aquatic habitats: lotus, camel, frog, cactus.',
      hint: 'Frog lives in both water and on land (amphibian)!',
      shape: { type: 'compare_card', leftTitle: 'Terrestrial', rightTitle: 'Aquatic / Both', left: 'Camel, Cactus', right: 'Lotus · Frog (both)' },
      steps: [
        { label: 'Land Only', text: 'Camel and cactus live on land (desert) — terrestrial.' },
        { label: 'Water / Both', text: 'Lotus grows in water (aquatic); frog lives in water and on land (amphibian).' },
        { label: 'Final Answer', text: 'Terrestrial: camel, cactus. Aquatic: lotus. Both (amphibian): frog.' }
      ],
      distractors: [{ text: 'Camel is an aquatic animal.', why: 'Camels live in dry terrestrial deserts.' }]
    },
    {
      id: 's2_l2_q9', level: 2, tag: 'Conservation · Sacred Groves',
      question: 'Why are Sacred Groves important for biodiversity conservation?',
      hint: 'Communities protect these forest patches from cutting and hunting.',
      shape: { type: 'concept_chain', nodes: ['Community Protection', 'No Cutting / Hunting', 'Safe Home for Species'] },
      steps: [
        { label: 'Practice', text: 'Sacred groves are patches of forest protected by local traditions.' },
        { label: 'Benefit', text: 'Trees, medicinal plants, and rare animals survive undisturbed.' },
        { label: 'Final Answer', text: 'Sacred groves protect native plants and wildlife from deforestation and loss.' }
      ],
      distractors: [{ text: 'Sacred groves are paved parking lots.', why: 'They are living, community-protected forest habitats.' }]
    },
    {
      id: 's2_l2_q10', level: 2, tag: 'Grouping · Why Classify',
      question: 'Why do scientists group plants and animals based on similarities?',
      hint: 'Easier to study millions of living things when sorted cleanly.',
      shape: { type: 'concept_chain', nodes: ['Millions of Species', 'Sort by Features', 'Easy to Study'] },
      steps: [
        { label: 'Challenge', text: 'Earth has too many different species to study one by one randomly.' },
        { label: 'Solution', text: 'Grouping reveals patterns and helps us understand relationships.' },
        { label: 'Final Answer', text: 'Grouping makes studying, identifying, and comparing biodiversity much easier.' }
      ],
      distractors: [{ text: 'So all living things look identical.', why: 'Grouping celebrates differences while organising them clearly.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's2_l3_q1', level: 3, tag: 'Compare · Desert vs Cold Desert',
      question: 'Compare camels in Rajasthan (hot desert) vs. camels in Ladakh (cold desert).',
      hint: 'Compare leg length, hooves, and hair coat!',
      shape: { type: 'compare_card', leftTitle: 'Hot Desert', rightTitle: 'Cold Desert', left: 'Long legs, 1 hump', right: 'Shorter, thick hair' },
      steps: [
        { label: 'Hot Desert (Thar)', text: 'Long legs lift the body off scorching sand; single hump stores fat.' },
        { label: 'Cold Desert (Ladakh)', text: 'Shorter legs, two humps, and thick long hair protect against freezing winds.' },
        { label: 'Final Answer', text: 'Hot desert camels have long legs & 1 hump; cold desert camels have thick hair & 2 humps.' }
      ],
      distractors: [{ text: 'Ladakh camels have no hair so they stay cool.', why: 'Freezing mountain deserts require thick insulating hair.' }]
    },
    {
      id: 's2_l3_q2', level: 3, tag: 'Classification · Reasoning',
      question: 'A mystery plant has hard brown stems branching near ground, net-veined leaves, and pea-like seeds. Classify it!',
      hint: 'Check all 3 clues: growth form, venation, and cotyledons.',
      shape: { type: 'hierarchy_tree', root: 'Mystery Plant', children: ['Shrub (base branch)', 'Reticulate Leaf', 'Taproot / Dicot'] },
      steps: [
        { label: 'Habit', text: 'Hard woody stems branching near ground → Shrub.' },
        { label: 'Leaf & Root', text: 'Net-veined (reticulate) leaf → Taproot system.' },
        { label: 'Seed', text: 'Pea-like 2-half seed → Dicotyledon (dicot).' },
        { label: 'Final Answer', text: 'It is a dicot shrub with reticulate venation and a taproot.' }
      ],
      distractors: [{ text: 'It is a monocot herb with fibrous roots.', why: 'Woody base branching + net veins point to a dicot shrub.' }]
    },
    {
      id: 's2_l3_q3', level: 3, tag: 'Amphibian · Dual Adaptation',
      question: 'Explain two adaptations that let a frog live BOTH in water and on land.',
      hint: 'Think of webbed hind feet and moist skin / lungs.',
      shape: { type: 'compare_card', leftTitle: 'In Water', rightTitle: 'On Land', left: 'Webbed feet + skin', right: 'Strong legs + lungs' },
      steps: [
        { label: 'Water Aid', text: 'Webbed hind feet act like oars for fast swimming.' },
        { label: 'Land Aid', text: 'Strong back legs leap far; lungs breathe air on land (moist skin helps in water).' },
        { label: 'Final Answer', text: 'Webbed feet & moist skin suit water; lungs & strong legs suit land.' }
      ],
      distractors: [{ text: 'Frogs have fins and cannot breathe on land.', why: 'Frogs are amphibians adapted for both environments.' }]
    },
    {
      id: 's2_l3_q4', level: 3, tag: 'Adaptation · Lotus Leaf',
      question: 'Why does rainwater roll off a lotus leaf instead of soaking and rotting it?',
      hint: 'Notice the smooth waxy coating on its broad floating leaf.',
      shape: { type: 'concept_chain', nodes: ['Waxy Coating', 'Water Rolls Off', 'Stays Light & Clean'] },
      steps: [
        { label: 'Surface Trait', text: 'Lotus leaves have a natural waxy waterproof coating.' },
        { label: 'Benefit', text: 'Water rolls off in drops, keeping the leaf light, afloat, and rot-free.' },
        { label: 'Final Answer', text: 'A waxy coating repels water, preventing rotting and helping the leaf stay afloat.' }
      ],
      distractors: [{ text: 'Lotus leaves absorb all pond water like sponges.', why: 'Soaked heavy leaves would sink and decay.' }]
    },
    {
      id: 's2_l3_q5', level: 3, tag: 'Biodiversity Loss · Impact',
      question: 'If a forest habitat is cleared for buildings, what happens to its biodiversity?',
      hint: 'Connect shelter/food loss to plants, insects, birds, and mammals.',
      shape: { type: 'concept_chain', nodes: ['Forest Cleared', 'Loss of Home & Food', 'Species Decline'] },
      steps: [
        { label: 'Immediate Effect', text: 'Cutting trees destroys shelter and food sources for wildlife.' },
        { label: 'Chain Reaction', text: 'Birds, insects, and mammals leave or vanish, reducing biodiversity.' },
        { label: 'Final Answer', text: 'Habitat destruction causes loss of food and shelter, sharply lowering biodiversity.' }
      ],
      distractors: [{ text: 'Wild forest species automatically multiply on concrete roads.', why: 'Concrete cannot replace natural habitats.' }]
    },
    {
      id: 's2_l3_q6', level: 3, tag: 'Observation · Mountain Goat',
      question: 'How are a mountain goat’s hooves adapted to steep rocky slopes?',
      hint: 'Compare smooth flat feet vs. strong, grippy split hooves.',
      shape: { type: 'concept_chain', nodes: ['Steep Cliffs', 'Strong Grippy Hooves', 'Safe Climbing'] },
      steps: [
        { label: 'Terrain', text: 'Mountain slopes are steep, narrow, and slippery.' },
        { label: 'Feature', text: 'Strong, flexible hooves grip rock ledges firmly without slipping.' },
        { label: 'Final Answer', text: 'Strong grippy hooves give mountain goats balance and traction on steep rocks.' }
      ],
      distractors: [{ text: 'Webbed swimming feet help goats grip rocks.', why: 'Webbed feet are for swimming, not climbing cliffs.' }]
    },
    {
      id: 's2_l3_q7', level: 3, tag: 'Classification · Two Ways',
      question: 'Show how the SAME group of animals (dog, fish, eagle, frog) can be sorted by two different features.',
      hint: 'Sort once by habitat, once by movement!',
      shape: { type: 'compare_card', leftTitle: 'By Habitat', rightTitle: 'By Movement', left: 'Land / Water / Both', right: 'Walk / Swim / Fly' },
      steps: [
        { label: 'Rule 1 (Habitat)', text: 'Land: dog · Water: fish · Air/Trees: eagle · Both: frog.' },
        { label: 'Rule 2 (Movement)', text: 'Walk: dog · Swim: fish · Fly: eagle · Jump/Swim: frog.' },
        { label: 'Final Answer', text: 'Choosing different features (habitat vs movement) creates different valid groups.' }
      ],
      distractors: [{ text: 'There is only one allowed way to sort animals.', why: 'We can classify organisms by habitat, movement, diet, or body covering.' }]
    },
    {
      id: 's2_l3_q8', level: 3, tag: 'Data Link · Dicot vs Monocot',
      question: 'Complete the pattern: Maize = Monocot + Parallel veins + ______. Mango = Dicot + ______ + Taproot.',
      hint: 'Match each trio carefully.',
      shape: { type: 'compare_card', leftTitle: 'Maize (Monocot)', rightTitle: 'Mango (Dicot)', left: 'Parallel + Fibrous', right: 'Reticulate + Taproot' },
      steps: [
        { label: 'Maize Blank', text: 'Monocot + Parallel veins → Fibrous roots.' },
        { label: 'Mango Blank', text: 'Dicot + Taproot → Reticulate (net-like) venation.' },
        { label: 'Final Answer', text: 'Maize: fibrous roots. Mango: reticulate venation.' }
      ],
      distractors: [{ text: 'Maize: taproot. Mango: parallel veins.', why: 'Those two trios are reversed.' }]
    },
    {
      id: 's2_l3_q9', level: 3, tag: 'Field Trip · Care',
      question: 'During a nature walk to study leaf diversity, why should we photograph fallen leaves instead of plucking living ones?',
      hint: 'Leaves make food for the plant — plucking harms living trees.',
      shape: { type: 'concept_chain', nodes: ['Living Leaf Makes Food', 'Avoid Plucking', 'Use Fallen / Photos'] },
      steps: [
        { label: 'Role of Leaf', text: 'Green leaves carry out photosynthesis to feed the plant.' },
        { label: 'Conservation', text: 'Photos and fallen leaves let us study diversity without harming life.' },
        { label: 'Final Answer', text: 'Avoid plucking leaves so plants stay healthy; use fallen leaves or photos instead.' }
      ],
      distractors: [{ text: 'Plucking leaves makes a young plant grow faster.', why: 'Removing leaves reduces food production and can harm the plant.' }]
    },
    {
      id: 's2_l3_q10', level: 3, tag: 'Synthesis · Interdependence',
      question: 'Explain in 3 steps why protecting plants also protects animals.',
      hint: 'Plants give food, oxygen, and shelter.',
      shape: { type: 'cycle_ring', stages: ['Plants Thrive', 'Food & Shelter', 'Oxygen & Air', 'Animals Thrive'] },
      steps: [
        { label: 'Food & O₂', text: 'Plants produce food and release oxygen needed by animals.' },
        { label: 'Shelter', text: 'Trees and bushes provide safe nests and homes.' },
        { label: 'Final Answer', text: 'Plants supply food, oxygen, and shelter — so saving plants directly saves animals.' }
      ],
      distractors: [{ text: 'Animals can survive easily without any plants on Earth.', why: 'All food chains ultimately depend on green plants.' }]
    }
  ]
};
