window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['9'] = {
  title: 'Step-by-Step Science · Ch 9 Methods of Separation',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's9_l1_q1', level: 1, tag: 'Dry Method · Handpicking',
      question: 'When is handpicking the BEST method to separate a mixture?',
      hint: 'Think of picking tiny stones out of uncooked rice or dal!',
      shape: { type: 'vocab_card', word: 'Handpicking', meaning: 'Pick visible larger impurities' },
      steps: [
        { label: 'Conditions', text: 'Impurities differ clearly in colour, size, or shape, and are small in number.' },
        { label: 'Example', text: 'Picking small pebbles or broken grains out of rice/dal.' },
        { label: 'Final Answer', text: 'Use handpicking when impurities are few, visible, and differ in size or colour.' }
      ],
      distractors: [{ text: 'Handpicking separates dissolved sugar from tea.', why: 'Dissolved substances are invisible — handpicking cannot remove them.' }]
    },
    {
      id: 's9_l1_q2', level: 1, tag: 'Dry Method · Threshing',
      question: 'What is threshing used for on farms?',
      hint: 'Separating edible grains from harvested plant stalks!',
      shape: { type: 'concept_chain', nodes: ['Harvested Stalks', 'Beat / Thresh', 'Grains Separate!'] },
      steps: [
        { label: 'Mixture', text: 'Harvested wheat or paddy stalks hold attached grains.' },
        { label: 'Method', text: 'Beating stalks against a hard surface (or using threshers) frees the grains.' },
        { label: 'Final Answer', text: 'Threshing separates grains from harvested plant stalks.' }
      ],
      distractors: [{ text: 'Threshing dissolves mud into river water.', why: 'Threshing is a dry farming method for separating grains from stalks.' }]
    },
    {
      id: 's9_l1_q3', level: 1, tag: 'Dry Method · Winnowing',
      question: 'Which force of nature powers winnowing to separate lighter husk from heavier grain?',
      hint: 'Farmers drop grain slowly from shoulder height on a breezy day!',
      shape: { type: 'concept_chain', nodes: ['Grain + Light Husk', 'Blowing Wind', 'Husk Blows Away'] },
      steps: [
        { label: 'Property', text: 'Grains are heavier; dry husk/chaff is very light.' },
        { label: 'Action', text: 'Wind blows the lighter husk away while heavy grain drops straight down.' },
        { label: 'Final Answer', text: 'Winnowing uses wind to separate lighter husk from heavier grain.' }
      ],
      distractors: [{ text: 'Winnowing separates salt from seawater.', why: 'Winnowing works only for dry mixtures with different weights.' }]
    },
    {
      id: 's9_l1_q4', level: 1, tag: 'Dry Method · Sieving',
      question: 'How does sieving separate bran from wheat flour or pebbles from sand?',
      hint: 'Fine particles pass through holes; larger ones stay on top!',
      shape: { type: 'compare_card', leftTitle: 'Smaller Particles', rightTitle: 'Larger Particles', left: 'Pass through holes', right: 'Stay on sieve' },
      steps: [
        { label: 'Key Difference', text: 'The two solids have clearly different particle sizes.' },
        { label: 'Result', text: 'Fine flour passes through sieve holes; bigger bran stays trapped.' },
        { label: 'Final Answer', text: 'Sieving separates solids of different sizes using a mesh/sieve.' }
      ],
      distractors: [{ text: 'Sieving only works on liquids of identical colour.', why: 'Sieving relies on particle size difference.' }]
    },
    {
      id: 's9_l1_q5', level: 1, tag: 'Wet Method · Sedimentation',
      question: 'What happens to heavy muddy particles when muddy water sits undisturbed in a glass?',
      hint: 'They slowly sink and settle at the bottom!',
      shape: { type: 'concept_chain', nodes: ['Muddy Water', 'Leave Undisturbed', 'Heavy Mud Settles'] },
      steps: [
        { label: 'Action', text: 'Let the beaker rest quietly without stirring.' },
        { label: 'Observation', text: 'Heavier insoluble sand/mud sinks to the bottom (sediment).' },
        { label: 'Final Answer', text: 'Sedimentation is the settling down of heavier insoluble solids at the bottom.' }
      ],
      distractors: [{ text: 'Mud evaporates into the air automatically.', why: 'Only water evaporates; heavy solids settle down.' }]
    },
    {
      id: 's9_l1_q6', level: 1, tag: 'Wet Method · Decantation',
      question: 'After mud settles down, what is gently pouring out the clear upper water called?',
      hint: 'Starts with D — always follows sedimentation!',
      shape: { type: 'concept_chain', nodes: ['Mud at Bottom', 'Tilt Glass Gently', 'Clear Top Poured'] },
      steps: [
        { label: 'Wait First', text: 'First let sediment settle completely.' },
        { label: 'Pour Gently', text: 'Slowly pour out the upper clear liquid without disturbing the mud.' },
        { label: 'Final Answer', text: 'Gently pouring off the clear upper liquid is called decantation.' }
      ],
      distractors: [{ text: 'It is called churning.', why: 'Churning extracts butter from curd.' }]
    },
    {
      id: 's9_l1_q7', level: 1, tag: 'Wet Method · Filtration',
      question: 'How do you separate tea leaves from brewed tea?',
      hint: 'Pour through a fine strainer (mesh)!',
      shape: { type: 'compare_card', leftTitle: 'Residue', rightTitle: 'Filtrate', left: 'Tea leaves (on mesh)', right: 'Liquid tea (passes)' },
      steps: [
        { label: 'Tool', text: 'Use a tea strainer or filter paper.' },
        { label: 'Result', text: 'Insoluble leaves stay behind (residue); clear liquid passes through (filtrate).' },
        { label: 'Final Answer', text: 'Filtration separates insoluble solids from liquids cleanly.' }
      ],
      distractors: [{ text: 'Use winnowing to separate tea leaves from hot tea.', why: 'Winnowing is for dry solids, not liquids.' }]
    },
    {
      id: 's9_l1_q8', level: 1, tag: 'Wet Method · Evaporation',
      question: 'How can you get back solid salt that is completely dissolved in water?',
      hint: 'Heat/evaporate away the water!',
      shape: { type: 'concept_chain', nodes: ['Salt Solution', 'Heat / Sun Evap', 'White Salt Left'] },
      steps: [
        { label: 'Why Filter Fails', text: 'Dissolved salt passes straight through filter paper.' },
        { label: 'Solution', text: 'Evaporate the water by heating — solid salt stays behind.' },
        { label: 'Final Answer', text: 'Evaporation recovers dissolved solids like salt from a liquid.' }
      ],
      distractors: [{ text: 'Use a magnet to pull out salt.', why: 'Salt is non-magnetic.' }]
    },
    {
      id: 's9_l1_q9', level: 1, tag: 'Dairy · Churning',
      question: 'Which separation method extracts butter from curd (or buttermilk)?',
      hint: 'Spinning rapidly with a churner (mathani)!',
      shape: { type: 'vocab_card', word: 'Churning', meaning: 'Butter floats up from curd' },
      steps: [
        { label: 'Action', text: 'Stir/spin curd briskly using a wooden churner or mixer.' },
        { label: 'Result', text: 'Lighter butter collects on top, leaving buttermilk below.' },
        { label: 'Final Answer', text: 'Churning separates butter from curd/milk.' }
      ],
      distractors: [{ text: 'Sieving separates butter from curd.', why: 'Churning brings light butter fat to the surface.' }]
    },
    {
      id: 's9_l1_q10', level: 1, tag: 'Magnet · Separation',
      question: 'Which method quickly separates iron pins mixed with wooden toothpicks?',
      hint: 'Only one of them sticks to a magnet!',
      shape: { type: 'concept_chain', nodes: ['Iron Pins + Wood', 'Pass Magnet Over', 'Pins Stick Cleanly'] },
      steps: [
        { label: 'Property', text: 'Iron is magnetic; wood is non-magnetic.' },
        { label: 'Method', text: 'Move a magnet over the mixture to lift only the iron pins.' },
        { label: 'Final Answer', text: 'Magnetic separation separates iron pins from non-magnetic toothpicks.' }
      ],
      distractors: [{ text: 'Evaporation lifts the iron pins.', why: 'Magnetic separation works directly and dry.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's9_l2_q1', level: 2, tag: 'Residue vs Filtrate',
      question: 'When muddy water is poured through filter paper, name what stays ON the paper and what passes THROUGH.',
      hint: 'Residue remains; filtrate filters through!',
      shape: { type: 'compare_card', leftTitle: 'Residue', rightTitle: 'Filtrate', left: 'Mud on paper', right: 'Clear water below' },
      steps: [
        { label: 'Stays On Paper', text: 'Insoluble mud particles caught on the paper → Residue.' },
        { label: 'Passes Through', text: 'Clear water dripping into the beaker → Filtrate.' },
        { label: 'Final Answer', text: 'Mud = Residue (stays on paper) · Clear water = Filtrate (passes through).' }
      ],
      distractors: [{ text: 'Mud is the filtrate and water is the residue.', why: 'Those two terms are swapped.' }]
    },
    {
      id: 's9_l2_q2', level: 2, tag: 'Immiscible Liquids',
      question: 'Oil and water sit in two separate layers in a bottle. How can you separate them using decantation?',
      hint: 'Top layer pours off first once layers settle!',
      shape: { type: 'concept_chain', nodes: ['Let Layers Settle', 'Oil Floats on Top', 'Pour Oil Gently Off'] },
      steps: [
        { label: 'Wait', text: 'Allow the lighter oil to float completely on top of water.' },
        { label: 'Separate', text: 'Gently decant (pour off) the top oil layer (or use a separating funnel).' },
        { label: 'Final Answer', text: 'Decantation (or a separating funnel) cleanly separates immiscible oil and water.' }
      ],
      distractors: [{ text: 'Use a paper tea strainer to catch the oil.', why: 'Both liquids pass right through paper strainers.' }]
    },
    {
      id: 's9_l2_q3', level: 2, tag: 'Why Winnowing Fails',
      question: 'Why can you NOT use winnowing to separate a mixture of rice grains and tiny stones of similar weight?',
      hint: 'Wind separates by WEIGHT difference!',
      shape: { type: 'compare_card', leftTitle: 'Rice + Husk', rightTitle: 'Rice + Stones', left: 'Big weight gap ✓', right: 'Similar weight ✗' },
      steps: [
        { label: 'Compare', text: 'Winnowing works only when one solid is much lighter than the other.' },
        { label: 'Problem', text: 'Small stones are as heavy as (or heavier than) rice, so both fall together.' },
        { label: 'Final Answer', text: 'Use handpicking instead — winnowing fails when both solids are heavy.' }
      ],
      distractors: [{ text: 'Because wind dissolves rice grains.', why: 'Wind only fails due to lack of weight difference.' }]
    },
    {
      id: 's9_l2_q4', level: 2, tag: 'Filter vs Decant',
      question: 'Why does filtration give CLEARER water than decantation for fine chalk powder?',
      hint: 'Fine suspended particles slip over during pouring, but filter paper traps them!',
      shape: { type: 'compare_card', leftTitle: 'Decantation', rightTitle: 'Filtration', left: 'Some cloudiness', right: 'Traps fine specks ✓' },
      steps: [
        { label: 'Decantation', text: 'Very fine particles stay suspended and pour out with the water.' },
        { label: 'Filtration', text: 'Tiny pores in filter paper trap even microscopic suspended specks.' },
        { label: 'Final Answer', text: 'Filtration traps fine insoluble particles that decantation leaves behind.' }
      ],
      distractors: [{ text: 'Filter paper dissolves the chalk into clear juice.', why: 'It physically traps the solid particles.' }]
    },
    {
      id: 's9_l2_q5', level: 2, tag: 'Flour + Sugar Trap',
      question: 'Can you separate wheat flour and powdered sugar by sieving? Explain why or why not!',
      hint: 'Compare their particle sizes!',
      shape: { type: 'concept_chain', nodes: ['Flour: Tiny', 'Powdered Sugar: Tiny', 'Both Pass Through!'] },
      steps: [
        { label: 'Size Check', text: 'Both flour and powdered sugar have very similar tiny particle sizes.' },
        { label: 'Result', text: 'Both fall straight through the same sieve holes together.' },
        { label: 'Final Answer', text: 'No — sieving requires clearly different particle sizes.' }
      ],
      distractors: [{ text: 'Yes, sieving separates them by sweetness.', why: 'Sieves filter only by physical size, not taste.' }]
    },
    {
      id: 's9_l2_q6', level: 2, tag: 'Pick Method · Construction',
      question: 'Why do construction workers throw sand against a tilted big wire mesh screen?',
      hint: 'Fast sieving of large pebbles out of fine plaster sand!',
      shape: { type: 'concept_chain', nodes: ['Sand + Pebbles', 'Big Tilted Sieve', 'Fine Sand Passes'] },
      steps: [
        { label: 'Size Gap', text: 'Pebbles and stones are much larger than fine sand grains.' },
        { label: 'Method', text: 'Large-scale sieving lets fine sand drop through while stones roll off.' },
        { label: 'Final Answer', text: 'Large-scale sieving removes stones and pebbles from construction sand quickly.' }
      ],
      distractors: [{ text: 'They are drying water out of the pebbles.', why: 'It is mechanical sieving by particle size.' }]
    },
    {
      id: 's9_l2_q7', level: 2, tag: 'Condensation Recovery',
      question: 'If you evaporate saltwater openly, you get the salt back — how can you save the WATER too?',
      hint: 'Trap the steam against a cool tilted plate (condensation)!',
      shape: { type: 'cycle_ring', stages: ['Heat Saltwater', 'Vapour Rises', 'Hits Cool Lid', 'Pure Drops Saved'] },
      steps: [
        { label: 'Problem', text: 'Open evaporation loses pure water vapour into the room air.' },
        { label: 'Fix', text: 'Hold a cool metal plate above the steam so pure water condenses back into a cup.' },
        { label: 'Final Answer', text: 'Evaporation + condensation recovers BOTH the solid salt and the pure liquid water.' }
      ],
      distractors: [{ text: 'Filter the salty water twice to stop evaporation.', why: 'Dissolved salt passes through filter paper.' }]
    },
    {
      id: 's9_l2_q8', level: 2, tag: 'Pick Method · Match',
      question: 'Match: (a) Tea leaves from tea, (b) Stones from wheat, (c) Husk from grain.',
      hint: 'Filtration, Handpicking, Winnowing.',
      shape: { type: 'hierarchy_tree', root: '3 Quick Matches', children: ['Tea → Filtration', 'Stones → Handpick', 'Husk → Winnowing'] },
      steps: [
        { label: '(a) Tea', text: 'Insoluble leaves in liquid → Filtration (strainer).' },
        { label: '(b) Stones', text: 'Few visible stones in wheat → Handpicking.' },
        { label: '(c) Husk', text: 'Light husk + heavy grain → Winnowing.' },
        { label: 'Final Answer', text: '(a) Filtration · (b) Handpicking · (c) Winnowing.' }
      ],
      distractors: [{ text: '(a) Winnowing · (b) Filtration · (c) Handpicking.', why: 'Each method mismatches the mixture state.' }]
    },
    {
      id: 's9_l2_q9', level: 2, tag: 'Alum / Loading',
      question: 'Why does adding a tiny piece of alum (phitkari) help muddy water clear faster?',
      hint: 'Fine dust clumps together, gets heavier, and settles quicker!',
      shape: { type: 'concept_chain', nodes: ['Fine Suspended Mud', '+ Tiny Alum', 'Clumps & Settles Fast'] },
      steps: [
        { label: 'Problem', text: 'Ultra-fine clay stays floating for hours in muddy water.' },
        { label: 'Action', text: 'Alum makes tiny specks stick together into heavier clumps that sink quickly.' },
        { label: 'Final Answer', text: 'Alum speeds up sedimentation by weighing down fine clay particles.' }
      ],
      distractors: [{ text: 'Alum turns mud into sugar.', why: 'It helps fine mud clump and settle down.' }]
    },
    {
      id: 's9_l2_q10', level: 2, tag: 'Why Pure Water?',
      question: 'After filtering muddy river water, is it automatically 100% safe to drink?',
      hint: 'Invisible germs and dissolved salts pass right through filter paper!',
      shape: { type: 'concept_chain', nodes: ['Clear Filtered Water', 'Germs Still Inside!', 'Boil / Purify First'] },
      steps: [
        { label: 'Limit of Filter', text: 'Normal filtration removes only visible insoluble mud.' },
        { label: 'Safety Step', text: 'Boil or use proper purification to kill invisible germs before drinking.' },
        { label: 'Final Answer', text: 'No — clear filtered water must still be boiled or purified to kill germs.' }
      ],
      distractors: [{ text: 'If water looks clear, it can never contain germs.', why: 'Microscopic germs are invisible to the naked eye.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's9_l3_q1', level: 3, tag: '3-Step Lab · Sand + Salt + Water',
      question: 'Separate sand AND salt from a beaker of water — recover ALL three components cleanly!',
      hint: 'Filter first (sand), then evaporate + condense (salt + pure water).',
      shape: { type: 'concept_chain', nodes: ['1. Filter → Sand', '2. Evaporate → Salt', '3. Condense → Water'] },
      steps: [
        { label: 'Step 1', text: 'Filter the mix → insoluble sand stays on filter paper (residue).' },
        { label: 'Step 2', text: 'Heat the clear salt-water filtrate so water evaporates away.' },
        { label: 'Step 3', text: 'Condense the rising steam on a cool plate for pure water; salt remains in dish.' },
        { label: 'Final Answer', text: 'Filtration (sand) → Evaporation (salt) → Condensation (pure water).' }
      ],
      distractors: [{ text: 'Evaporate first while sand is still mixed in.', why: 'That leaves sand and salt stuck together in the dish.' }]
    },
    {
      id: 's9_l3_q2', level: 3, tag: '4-Component Challenge',
      question: 'Outline the exact sequence to separate: iron filings + sawdust + salt + sand.',
      hint: 'Magnet → Water (sawdust floats!) → Filter (sand) → Evaporate (salt).',
      shape: { type: 'hierarchy_tree', root: '4-Way Separation', children: ['Magnet: Iron', 'Float: Sawdust', 'Filter + Evap'] },
      steps: [
        { label: 'Step 1 (Magnet)', text: 'Pass a magnet over the dry mix to pull out iron filings.' },
        { label: 'Step 2 (Water + Skim)', text: 'Add water: salt dissolves, sawdust floats (skim off), sand sinks.' },
        { label: 'Step 3 (Filter)', text: 'Filter out the sunken sand.' },
        { label: 'Step 4 (Evaporate)', text: 'Evaporate the filtrate to recover solid salt.' }
      ],
      distractors: [{ text: 'Heat everything dry in one pan first.', why: 'Heating sawdust burns it and keeps everything mixed.' }]
    },
    {
      id: 's9_l3_q3', level: 3, tag: 'Order Trap · Filter vs Evap',
      question: 'A student boils a sand + salt + water mix until dry. Why can she NOT easily separate sand from salt now?',
      hint: 'Both sand and salt are now dry solids of similar tiny size!',
      shape: { type: 'concept_chain', nodes: ['Boiled First', 'Dry Sand + Salt Left', 'Must Re-Add Water!'] },
      steps: [
        { label: 'Mistake', text: 'Boiling first removed the water that made salt separable from sand.' },
        { label: 'Fix', text: 'Add water back to dissolve salt, filter out sand, then evaporate.' },
        { label: 'Final Answer', text: 'Filtering must come BEFORE evaporation while salt is still dissolved.' }
      ],
      distractors: [{ text: 'Use a magnet to lift the salt grains.', why: 'Neither sand nor salt is magnetic.' }]
    },
    {
      id: 's9_l3_q4', level: 3, tag: 'Puffed Rice + Gram',
      question: 'How would you separate puffed rice (murmura) mixed with whole roasted chana in 10 seconds?',
      hint: 'Compare their weight — blow gently (winnowing)!',
      shape: { type: 'compare_card', leftTitle: 'Puffed Rice', rightTitle: 'Roasted Chana', left: 'Very light (blows)', right: 'Heavier (stays)' },
      steps: [
        { label: 'Compare', text: 'Puffed rice is very light; chana is much heavier.' },
        { label: 'Method', text: 'Gentle winnowing / blowing lifts the light murmura aside.' },
        { label: 'Final Answer', text: 'Winnowing separates lightweight puffed rice from heavier roasted chana.' }
      ],
      distractors: [{ text: 'Add boiling water and dissolve the chana.', why: 'Winnowing keeps both crisp and dry.' }]
    },
    {
      id: 's9_l3_q5', level: 3, tag: 'Filter Folding',
      question: 'Why do labs fold circular filter paper into a cone before placing it inside a funnel?',
      hint: 'A cone fits snugly against the funnel walls so liquid passes THROUGH the paper!',
      shape: { type: 'concept_chain', nodes: ['Fold Paper → Cone', 'Fits Funnel Snugly', 'Forces All Liquid Through'] },
      steps: [
        { label: 'Shape Fit', text: 'A cone sits smoothly inside the funnel with no side gaps.' },
        { label: 'Benefit', text: 'All liquid must pass through the paper pores, catching every solid speck.' },
        { label: 'Final Answer', text: 'Folding into a cone seals the funnel so unfiltered liquid cannot slip past the edges.' }
      ],
      distractors: [{ text: 'To make the funnel look prettier.', why: 'A snug cone prevents bypassing the filter.' }]
    },
    {
      id: 's9_l3_q6', level: 3, tag: 'Sugar + Chalk',
      question: 'Separate white sugar mixed with white chalk powder — why does handpicking fail?',
      hint: 'Both are tiny white powders! Use water solubility!',
      shape: { type: 'compare_card', leftTitle: 'Sugar', rightTitle: 'Chalk Powder', left: 'Soluble → filtrate', right: 'Insoluble → residue' },
      steps: [
        { label: 'Why Handpick Fails', text: 'Both look identical white and are tiny powders.' },
        { label: 'Dissolve & Filter', text: 'Add water: sugar dissolves, chalk stays insoluble → filter out chalk.' },
        { label: 'Evaporate', text: 'Evaporate filtrate water to recover solid white sugar.' },
        { label: 'Final Answer', text: 'Dissolve in water → filter (chalk) → evaporate (sugar).' }
      ],
      distractors: [{ text: 'Use a magnet to separate chalk.', why: 'Chalk is non-magnetic; solubility separates them cleanly.' }]
    },
    {
      id: 's9_l3_q7', level: 3, tag: 'Home Water Filter',
      question: 'In a natural sand–gravel–charcoal filter, what job does the layer order do?',
      hint: 'Big stones catch big leaves first; fine sand catches tiny mud last!',
      shape: { type: 'hierarchy_tree', root: 'Layered Filter', children: ['Top: Gravel (big)', 'Mid: Sand (fine)', 'Base: Clean Flow'] },
      steps: [
        { label: 'Top Layer', text: 'Coarse pebbles trap twigs and large debris first.' },
        { label: 'Lower Layers', text: 'Fine sand catches tiny mud; charcoal helps reduce odour.' },
        { label: 'Final Answer', text: 'Coarse-to-fine layering traps big debris first so fine layers do not clog fast.' }
      ],
      distractors: [{ text: 'Fine silt sits on top to block instantly.', why: 'Gradual coarse-to-fine sizing keeps filtration working longer.' }]
    },
    {
      id: 's9_l3_q8', level: 3, tag: 'Temperature + Solubility',
      question: 'A saturated salt solution has extra salt at the bottom. What happens if you gently warm it?',
      hint: 'Warm water holds slightly more dissolved solid!',
      shape: { type: 'concept_chain', nodes: ['Saturated Solution', 'Gently Warm', 'More Solid Dissolves'] },
      steps: [
        { label: 'Concept', text: 'Solubility of most solids (like sugar and salt) increases with temperature.' },
        { label: 'Observe', text: 'Heating lets the extra solid dissolve into the warmer water.' },
        { label: 'Final Answer', text: 'Warming increases solubility so more of the undissolved solid dissolves.' }
      ],
      distractors: [{ text: 'Warming immediately freezes all salt into ice.', why: 'Heating generally increases solid solubility in water.' }]
    },
    {
      id: 's9_l3_q9', level: 3, tag: 'Property Matching',
      question: 'Name the exact physical property used by: (a) Magnet, (b) Sieve, (c) Winnowing.',
      hint: 'Magnetism, Particle Size, Weight!',
      shape: { type: 'hierarchy_tree', root: 'Property Used', children: ['Magnet: Magnetism', 'Sieve: Size', 'Winnow: Weight'] },
      steps: [
        { label: 'Magnetic', text: 'Magnetic vs non-magnetic attraction.' },
        { label: 'Sieving', text: 'Difference in particle size.' },
        { label: 'Winnowing', text: 'Difference in weight (heavy vs light).' },
        { label: 'Final Answer', text: '(a) Magnetism · (b) Size difference · (c) Weight difference.' }
      ],
      distractors: [{ text: 'All three use colour difference only.', why: 'Each method exploits a distinct physical property.' }]
    },
    {
      id: 's9_l3_q10', level: 3, tag: 'Synthesis · Why Separate?',
      question: 'Give TWO distinct real-life reasons why we separate mixtures.',
      hint: 'Remove harmful impurities AND recover useful components!',
      shape: { type: 'compare_card', leftTitle: 'Remove Harmful', rightTitle: 'Get Useful', left: 'Stones / mud / husk', right: 'Butter / salt / grain' },
      steps: [
        { label: 'Reason 1', text: 'Remove harmful or non-useful parts (e.g., pebbles from rice, mud from water).' },
        { label: 'Reason 2', text: 'Obtain useful separate items (e.g., butter from curd, salt from seawater).' },
        { label: 'Final Answer', text: 'We separate mixtures to remove impurities and to recover useful pure substances.' }
      ],
      distractors: [{ text: 'We separate mixtures only to throw everything away.', why: 'Separation improves safety and recovers valuable materials.' }]
    }
  ]
};
