window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['6'] = {
  title: 'Step-by-Step Science · Ch 6 Materials Around Us',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's6_l1_q1', level: 1, tag: 'Classification · Meaning',
      question: 'Why do we group similar objects and materials together?',
      hint: 'Think of a grocery shop or library!',
      shape: { type: 'concept_chain', nodes: ['Many Objects', 'Sort by Property', 'Easy to Find & Study'] },
      steps: [
        { label: 'Reason 1', text: 'Grouping makes locating items quick and neat (like shelves in a shop).' },
        { label: 'Reason 2', text: 'It helps scientists spot shared properties and patterns easily.' },
        { label: 'Final Answer', text: 'Classification organises materials for convenience and makes studying their properties easy.' }
      ],
      distractors: [{ text: 'So every object turns into the same material.', why: 'Grouping organises objects without changing them.' }]
    },
    {
      id: 's6_l1_q2', level: 1, tag: 'Property · Lustre',
      question: 'What does "lustrous" mean? Give one lustrous and one non-lustrous material.',
      hint: 'Freshly cut metals shine!',
      shape: { type: 'compare_card', leftTitle: 'Lustrous (Shiny)', rightTitle: 'Non-Lustrous', left: 'Copper, Gold', right: 'Wood, Chalk' },
      steps: [
        { label: 'Define', text: 'Lustre means having a bright, shiny surface.' },
        { label: 'Examples', text: 'Metals like copper, gold, and aluminium shine; wood and chalk look dull.' },
        { label: 'Final Answer', text: 'Lustrous = shiny (copper/gold). Non-lustrous = dull (wood/chalk).' }
      ],
      distractors: [{ text: 'Chalk is lustrous and gold is dull.', why: 'Metals are lustrous; chalk and wood are dull.' }]
    },
    {
      id: 's6_l1_q3', level: 1, tag: 'Property · Hardness',
      question: 'Distinguish between soft and hard materials with examples.',
      hint: 'Can you compress or scratch it easily?',
      shape: { type: 'compare_card', leftTitle: 'Soft', rightTitle: 'Hard', left: 'Sponge, Cotton', right: 'Iron, Stone' },
      steps: [
        { label: 'Soft', text: 'Easily compressed or scratched (sponge, cotton).' },
        { label: 'Hard', text: 'Difficult to compress or scratch (iron, stone, granite).' },
        { label: 'Final Answer', text: 'Soft materials compress easily (sponge); hard materials resist scratching (iron).' }
      ],
      distractors: [{ text: 'A steel key is softer than cotton.', why: 'Iron/steel is hard; cotton is soft.' }]
    },
    {
      id: 's6_l1_q4', level: 1, tag: 'Solubility · Soluble',
      question: 'What happens when you stir salt or sugar into a glass of water?',
      hint: 'They disappear completely into the clear liquid!',
      shape: { type: 'concept_chain', nodes: ['Salt / Sugar', 'Stir in Water', 'Dissolves Completely'] },
      steps: [
        { label: 'Observe', text: 'Particles spread evenly and vanish from sight.' },
        { label: 'Name', text: 'Substances that dissolve completely in water are called soluble.' },
        { label: 'Final Answer', text: 'Salt and sugar dissolve completely — they are soluble in water.' }
      ],
      distractors: [{ text: 'Salt floats permanently on top like sawdust.', why: 'Salt dissolves completely in water.' }]
    },
    {
      id: 's6_l1_q5', level: 1, tag: 'Solubility · Insoluble',
      question: 'Name two solids that are INSOLUBLE in water.',
      hint: 'They stay visible and settle down or float!',
      shape: { type: 'concept_chain', nodes: ['Sand / Chalk Powder', 'Stir in Water', 'Does NOT Dissolve'] },
      steps: [
        { label: 'Test', text: 'Stir sand or chalk powder in water — it stays cloudy or settles.' },
        { label: 'Define', text: 'Such substances are called insoluble in water.' },
        { label: 'Final Answer', text: 'Sand and chalk powder (also sawdust) are insoluble in water.' }
      ],
      distractors: [{ text: 'Sugar and glucose are insoluble in water.', why: 'Sugar and glucose dissolve easily.' }]
    },
    {
      id: 's6_l1_q6', level: 1, tag: 'Optical · Transparent',
      question: 'What is a transparent material? Give two examples.',
      hint: 'You can see clearly right through it!',
      shape: { type: 'vocab_card', word: 'Transparent', meaning: 'See clearly through it' },
      steps: [
        { label: 'Define', text: 'Allows almost all light to pass through clearly.' },
        { label: 'Examples', text: 'Clear glass, clean water, and air.' },
        { label: 'Final Answer', text: 'Transparent materials let us see clearly through them (glass, clean water).' }
      ],
      distractors: [{ text: 'Cardboard and brick walls are transparent.', why: 'They block all light (opaque).' }]
    },
    {
      id: 's6_l1_q7', level: 1, tag: 'Optical · Translucent',
      question: 'How is a translucent material different from an opaque one?',
      hint: 'Frosted glass vs. a wooden door!',
      shape: { type: 'compare_card', leftTitle: 'Translucent', rightTitle: 'Opaque', left: 'Frosted glass (blur)', right: 'Wood (blocks light)' },
      steps: [
        { label: 'Translucent', text: 'Lets SOME light through, objects look blurry (oiled paper, frosted glass).' },
        { label: 'Opaque', text: 'Lets NO light through at all (wood, metal, brick).' },
        { label: 'Final Answer', text: 'Translucent lets partial blurry light through; opaque blocks all light.' }
      ],
      distractors: [{ text: 'Translucent materials are completely invisible.', why: 'They scatter light so shapes appear blurred.' }]
    },
    {
      id: 's6_l1_q8', level: 1, tag: 'Liquids · Miscible',
      question: 'Which liquid mixes completely with water: vinegar or cooking oil?',
      hint: 'Oil always floats in a separate layer!',
      shape: { type: 'compare_card', leftTitle: 'Vinegar', rightTitle: 'Cooking Oil', left: 'Mixes (miscible)', right: 'Separates (layer)' },
      steps: [
        { label: 'Vinegar', text: 'Blends completely with water to form one clear layer (miscible).' },
        { label: 'Oil', text: 'Does not mix; floats as a separate top layer (immiscible).' },
        { label: 'Final Answer', text: 'Vinegar mixes completely with water; cooking oil floats separately.' }
      ],
      distractors: [{ text: 'Cooking oil dissolves completely in plain water.', why: 'Oil and water are immiscible.' }]
    },
    {
      id: 's6_l1_q9', level: 1, tag: 'Matter · Definition',
      question: 'What two properties define ALL matter around us?',
      hint: 'Every object has weight/mass and takes up ______!',
      shape: { type: 'hierarchy_tree', root: 'Matter', children: ['Has Mass (kg)', 'Occupies Volume'] },
      steps: [
        { label: 'Property 1', text: 'Matter has mass (measured in grams/kilograms).' },
        { label: 'Property 2', text: 'Matter occupies space / volume (measured in litres/mL).' },
        { label: 'Final Answer', text: 'Anything that has mass and occupies space (volume) is matter.' }
      ],
      distractors: [{ text: 'Only shiny metal objects are matter.', why: 'Solids, liquids, and gases (even air) are all matter.' }]
    },
    {
      id: 's6_l1_q10', level: 1, tag: 'Floating vs Sinking',
      question: 'Sort these in water: iron coin, dry leaf, plastic bottle cap, stone.',
      hint: 'Light/air-filled float; dense heavy sink.',
      shape: { type: 'compare_card', leftTitle: 'Floats', rightTitle: 'Sinks', left: 'Leaf, plastic cap', right: 'Iron coin, stone' },
      steps: [
        { label: 'Floaters', text: 'Dry leaf and plastic bottle cap float on water.' },
        { label: 'Sinkers', text: 'Iron coin and stone sink to the bottom.' },
        { label: 'Final Answer', text: 'Float: dry leaf, plastic cap. Sink: iron coin, stone.' }
      ],
      distractors: [{ text: 'Stones float while dry leaves sink immediately.', why: 'Stones are far denser than water and sink.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's6_l2_q1', level: 2, tag: 'Design · Tumbler Choice',
      question: 'Why is a tumbler made of steel, glass, or plastic — NEVER of cloth or paper napkin?',
      hint: 'What job must a tumbler do?',
      shape: { type: 'concept_chain', nodes: ['Job: Hold Water', 'Need: Waterproof + Rigid', 'Steel / Glass / Plastic'] },
      steps: [
        { label: 'Required Trait', text: 'A tumbler must hold liquid without leaking or collapsing.' },
        { label: 'Eliminate', text: 'Cloth absorbs water and leaks; paper weakens and tears when wet.' },
        { label: 'Final Answer', text: 'A tumbler needs a waterproof, rigid material like steel, glass, or plastic.' }
      ],
      distractors: [{ text: 'Cloth tumblers are cheaper and hold boiling tea safely.', why: 'Water passes straight through cloth.' }]
    },
    {
      id: 's6_l2_q2', level: 2, tag: 'Same Object, Different Materials',
      question: 'Give one object that can be made from THREE different materials.',
      hint: 'Think of a chair, ruler, spoon, or bottle!',
      shape: { type: 'hierarchy_tree', root: 'Chair', children: ['Wood', 'Plastic', 'Steel'] },
      steps: [
        { label: 'Pick Object', text: 'Example: a chair (or a bottle / spoon).' },
        { label: 'List 3', text: 'It can be made of wood, plastic, or iron/steel.' },
        { label: 'Final Answer', text: 'A chair can be made from wood, plastic, or metal depending on use and cost.' }
      ],
      distractors: [{ text: 'Every object can be made from only one material.', why: 'Many objects use different materials for different needs.' }]
    },
    {
      id: 's6_l2_q3', level: 2, tag: 'Shop Display · Glass',
      question: 'Why do shopkeepers keep biscuits and sweets inside transparent glass or plastic jars?',
      hint: 'Customers want to SEE inside before buying!',
      shape: { type: 'concept_chain', nodes: ['Transparent Jar', 'Clear Visibility', 'Easy Choice & Fresh'] },
      steps: [
        { label: 'Visibility', text: 'Transparent jars let buyers inspect contents without opening them.' },
        { label: 'Hygiene', text: 'Closed lids keep dust and moisture away.' },
        { label: 'Final Answer', text: 'Transparent jars keep food visible for buyers while sealing out dust and moisture.' }
      ],
      distractors: [{ text: 'To hide the sweets completely from shoppers.', why: 'Transparent jars showcase items clearly.' }]
    },
    {
      id: 's6_l2_q4', level: 2, tag: 'Metals · Losing Shine',
      question: 'Why do copper and iron objects often lose their shine over time? How do you check their lustre?',
      hint: 'Air and moisture form a dull surface layer — rub with sandpaper!',
      shape: { type: 'concept_chain', nodes: ['Air + Moisture', 'Dull Surface Layer', 'Fresh Cut Shines!'] },
      steps: [
        { label: 'Cause', text: 'Exposure to air and moisture dulls metal surfaces.' },
        { label: 'Test', text: 'Gently rub with sandpaper or inspect a freshly cut edge to reveal shine.' },
        { label: 'Final Answer', text: 'Air/moisture dulls metal surfaces; rubbing reveals the true shiny lustre underneath.' }
      ],
      distractors: [{ text: 'Metals permanently turn into wood when wet.', why: 'Only the outer surface tarnishes; the metal underneath stays lustrous.' }]
    },
    {
      id: 's6_l2_q5', level: 2, tag: 'Dissolved Gases · Life',
      question: 'Why is oxygen gas dissolving in water important for fish and aquatic plants?',
      hint: 'How do fish breathe underwater?',
      shape: { type: 'concept_chain', nodes: ['Oxygen Dissolves', 'Gills Absorb O₂', 'Aquatic Life Survives'] },
      steps: [
        { label: 'Key Fact', text: 'Small amounts of gases like oxygen dissolve naturally in water.' },
        { label: 'Impact', text: 'Fish and aquatic animals breathe this dissolved oxygen to survive.' },
        { label: 'Final Answer', text: 'Dissolved oxygen in water is essential for the survival of fish and aquatic life.' }
      ],
      distractors: [{ text: 'No gas can ever dissolve inside water.', why: 'Both oxygen and carbon dioxide dissolve in water.' }]
    },
    {
      id: 's6_l2_q6', level: 2, tag: 'Units · Mass & Volume',
      question: 'Match Mass and Volume with their correct everyday units.',
      hint: 'Grams/kg measure mass; millilitres/litres measure liquid volume.',
      shape: { type: 'compare_card', leftTitle: 'Mass', rightTitle: 'Volume', left: 'g / kg', right: 'mL / L' },
      steps: [
        { label: 'Mass', text: 'Measures how heavy an object is → grams (g) or kilograms (kg).' },
        { label: 'Volume', text: 'Measures space occupied → millilitres (mL) or litres (L).' },
        { label: 'Final Answer', text: 'Mass → g / kg · Volume → mL / L.' }
      ],
      distractors: [{ text: 'Milk is bought in metres and cloth in litres.', why: 'Length uses metres; liquid volume uses litres; mass uses kg.' }]
    },
    {
      id: 's6_l2_q7', level: 2, tag: 'Sports Ball · Properties',
      question: 'Why is a rubber ball better than a stone ball for playing cricket or catch?',
      hint: 'Compare bounce, softness, weight, and safety!',
      shape: { type: 'compare_card', leftTitle: 'Rubber Ball', rightTitle: 'Stone Ball', left: 'Light & bouncy', right: 'Heavy & unsafe' },
      steps: [
        { label: 'Bounce & Safety', text: 'Rubber is elastic, light, and bounces without causing severe injury.' },
        { label: 'Stone Issue', text: 'A stone is too heavy, rigid, and dangerous to throw or catch.' },
        { label: 'Final Answer', text: 'Material properties (weight, elasticity, safety) decide its best use.' }
      ],
      distractors: [{ text: 'Stone bounces higher than rubber.', why: 'Stone has almost zero elasticity and is dangerous for catch.' }]
    },
    {
      id: 's6_l2_q8', level: 2, tag: 'Oiled Paper Activity',
      question: 'How can you turn an opaque sheet of white notebook paper into a translucent sheet?',
      hint: 'Add a tiny drop of cooking oil!',
      shape: { type: 'concept_chain', nodes: ['Opaque Paper', '+ Drop of Oil', 'Translucent Patch'] },
      steps: [
        { label: 'Before', text: 'Dry white paper blocks light clearly (opaque).' },
        { label: 'Action', text: 'Spread a tiny drop of oil across its centre.' },
        { label: 'After', text: 'A bulb behind it now glows faintly and blurry — translucent!' },
        { label: 'Final Answer', text: 'Smearing a drop of oil turns opaque paper translucent.' }
      ],
      distractors: [{ text: 'Painting it thick black makes it transparent.', why: 'Black paint makes it even more opaque.' }]
    },
    {
      id: 's6_l2_q9', level: 2, tag: 'Identify Odd One Out',
      question: 'Pick the odd one out with a reason: (a) Sugar, (b) Salt, (c) Sand, (d) Glucose.',
      hint: 'Test solubility in water!',
      shape: { type: 'compare_card', leftTitle: 'Soluble (3)', rightTitle: 'Odd One Out', left: 'Sugar, Salt, Glucose', right: 'Sand (Insoluble)' },
      steps: [
        { label: 'Check Property', text: 'Sugar, salt, and glucose ALL dissolve completely in water.' },
        { label: 'Find Outlier', text: 'Sand does NOT dissolve in water.' },
        { label: 'Final Answer', text: 'Odd one out: Sand — it is insoluble in water while the others are soluble.' }
      ],
      distractors: [{ text: 'Sugar is the odd one out because it is white.', why: 'All four can look light-coloured; solubility separates sand cleanly.' }]
    },
    {
      id: 's6_l2_q10', level: 2, tag: 'ORS · Solubility',
      question: 'How does preparing Oral Rehydration Solution (ORS) use solubility in daily life?',
      hint: 'Clean water dissolves salt and sugar evenly so the body absorbs them fast!',
      shape: { type: 'concept_chain', nodes: ['Boiled Cool Water', '+ Salt & Sugar', 'Quick Energy & Salts'] },
      steps: [
        { label: 'Mix', text: 'Salt and sugar dissolve completely in clean drinking water.' },
        { label: 'Benefit', text: 'Dissolved nutrients quickly rehydrate someone during dehydration.' },
        { label: 'Final Answer', text: 'ORS relies on salt and sugar being soluble in water for fast body absorption.' }
      ],
      distractors: [{ text: 'ORS uses insoluble chalk powder and sand.', why: 'Only soluble salt and sugar dissolve safely in ORS.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's6_l3_q1', level: 3, tag: 'Unit Conversion · mL & L',
      question: 'A 1.5 L water bottle already has 650 mL of water. How much more mL is needed to fill it?',
      hint: '1.5 L = 1,500 mL — subtract 650!',
      shape: { type: 'number_box', top: '1500 − 650 = ?', bottom: '1 L = 1000 mL' },
      steps: [
        { label: 'Convert', text: '1.5 L = 1.5 × 1,000 = 1,500 mL' },
        { label: 'Subtract', text: '1,500 − 650 = 850' },
        { label: 'Final Answer', text: '850 mL more water is needed to fill the bottle.' }
      ],
      distractors: [{ text: '150 − 65 = 85 mL', why: '1 L = 1,000 mL, so 1.5 L = 1,500 mL.' }]
    },
    {
      id: 's6_l3_q2', level: 3, tag: 'Multi-Property Design',
      question: 'An engineer builds a cooking pot with a metal base and a wooden/plastic handle. Explain BOTH material choices.',
      hint: 'Base must conduct heat well; handle must block heat so hands stay safe!',
      shape: { type: 'compare_card', leftTitle: 'Metal Base', rightTitle: 'Plastic Handle', left: 'Strong + heats fast', right: 'Stays cool to hold' },
      steps: [
        { label: 'Base', text: 'Metal (steel/aluminium) is hard, strong, and lets heat cook food quickly.' },
        { label: 'Handle', text: 'Wood or heat-resistant plastic does not pass heat easily, protecting hands.' },
        { label: 'Final Answer', text: 'Metal base cooks efficiently; non-conducting handle prevents burns.' }
      ],
      distractors: [{ text: 'A plastic base melts nicely on a gas flame.', why: 'Plastic melts over flame; metal must form the base.' }]
    },
    {
      id: 's6_l3_q3', level: 3, tag: 'Solubility vs Density',
      question: 'A liquid is mixed in water and forms a hazy layer on top. Does "floating" mean the liquid is heavier or lighter than water?',
      hint: 'Less dense things rise and float on top!',
      shape: { type: 'concept_chain', nodes: ['Top Layer (Oil)', 'Lower Density', 'Floats Above Water'] },
      steps: [
        { label: 'Observation', text: 'Oil stays on top and water stays at the bottom.' },
        { label: 'Deduction', text: 'A floating substance is lighter (less dense) than water for the same volume.' },
        { label: 'Final Answer', text: 'It is less dense (lighter per unit volume) than water, and immiscible.' }
      ],
      distractors: [{ text: 'The top oil layer is heavier than water.', why: 'Heavier immiscible liquids sink to the bottom.' }]
    },
    {
      id: 's6_l3_q4', level: 3, tag: 'Window Glass · 3 Zones',
      question: 'Design a house window plan choosing transparent, translucent, and opaque materials for bedroom, bathroom, and wall.',
      hint: 'Outside view = transparent; privacy + daylight = translucent; full privacy = opaque.',
      shape: { type: 'hierarchy_tree', root: 'Smart House', children: ['View: Clear Glass', 'Bath: Frosted', 'Wall: Brick'] },
      steps: [
        { label: 'Bedroom View', text: 'Transparent clear glass lets in light AND clear outdoor views.' },
        { label: 'Bathroom', text: 'Translucent frosted glass admits daylight while keeping privacy.' },
        { label: 'Wall', text: 'Opaque brick blocks light completely for strength and privacy.' },
        { label: 'Final Answer', text: 'Bedroom: transparent · Bathroom: translucent · Wall: opaque.' }
      ],
      distractors: [{ text: 'Use clear transparent glass for all bathroom walls.', why: 'Bathrooms need translucent glass for daylight with privacy.' }]
    },
    {
      id: 's6_l3_q5', level: 3, tag: 'Scratch Test · Hardness',
      question: 'Material A scratches B, and B scratches C. Arrange A, B, and C from SOFTEST to HARDEST.',
      hint: 'Harder materials always scratch softer ones!',
      shape: { type: 'concept_chain', nodes: ['C (Softest)', 'B (Medium)', 'A (Hardest)'] },
      steps: [
        { label: 'Compare A & B', text: 'A scratches B → A is harder than B (A > B).' },
        { label: 'Compare B & C', text: 'B scratches C → B is harder than C (B > C).' },
        { label: 'Combine', text: 'C < B < A' },
        { label: 'Final Answer', text: 'Softest to hardest: C → B → A.' }
      ],
      distractors: [{ text: 'A is the softest and C is the hardest.', why: 'A scratches both, making A the hardest.' }]
    },
    {
      id: 's6_l3_q6', level: 3, tag: 'Saturation · Concept',
      question: 'You keep adding sugar to cold water until extra grains sit at the bottom even after stirring. Why?',
      hint: 'Every glass of water holds only a limit at a given temperature!',
      shape: { type: 'vocab_card', word: 'Saturated', meaning: 'Cannot dissolve more sugar' },
      steps: [
        { label: 'Cause', text: 'Water reaches its dissolving limit at that temperature.' },
        { label: 'Name', text: 'Such a solution is called a saturated solution.' },
        { label: 'Final Answer', text: 'The water became saturated and could not dissolve any more sugar at that temperature.' }
      ],
      distractors: [{ text: 'The extra sugar turned into sand grains.', why: 'It is still sugar; the solution simply reached saturation.' }]
    },
    {
      id: 's6_l3_q7', level: 3, tag: 'Density · Air Matter Proof',
      question: 'How can you prove that invisible AIR inside a balloon is actually matter?',
      hint: 'Weigh an empty balloon vs. an inflated balloon!',
      shape: { type: 'compare_card', leftTitle: 'Empty Balloon', rightTitle: 'Inflated Balloon', left: 'Flat, less mass', right: 'Takes space + heavier' },
      steps: [
        { label: 'Volume Proof', text: 'Blowing air in expands the balloon — air occupies space.' },
        { label: 'Mass Proof', text: 'A sensitive balance tilts toward the inflated balloon — air has mass.' },
        { label: 'Final Answer', text: 'Air expands a balloon (volume) and adds slight weight (mass), proving it is matter.' }
      ],
      distractors: [{ text: 'Air is invisible so it cannot be matter.', why: 'Visibility is not required — mass and volume define matter.' }]
    },
    {
      id: 's6_l3_q8', level: 3, tag: 'Unit Check · Mass',
      question: 'Convert 3.25 kg into grams (g) and subtract 750 g.',
      hint: '1 kg = 1,000 g → 3,250 − 750.',
      shape: { type: 'number_box', top: '3250 − 750 = ?', bottom: '1 kg = 1000 g' },
      steps: [
        { label: 'Convert', text: '3.25 kg = 3.25 × 1,000 = 3,250 g' },
        { label: 'Subtract', text: '3,250 − 750 = 2,500 g' },
        { label: 'Final Answer', text: '2,500 g (or 2.5 kg).' }
      ],
      distractors: [{ text: '325 − 750', why: 'Convert 3.25 kg to 3,250 g before subtracting.' }]
    },
    {
      id: 's6_l3_q9', level: 3, tag: 'Grouping Rule · Logic',
      question: 'Why might a steel knife fit in "Hard", "Lustrous", AND "Opaque" groups at the same time?',
      hint: 'One material has MULTIPLE properties simultaneously!',
      shape: { type: 'hierarchy_tree', root: 'Steel Knife', children: ['Hard', 'Lustrous', 'Opaque'] },
      steps: [
        { label: 'Audit Properties', text: 'Hard? Yes. Shiny/lustrous? Yes. Blocks light/opaque? Yes.' },
        { label: 'Principle', text: 'Materials have multiple properties, so they can belong to several groups at once.' },
        { label: 'Final Answer', text: 'A single object shares multiple properties and fits into each matching group.' }
      ],
      distractors: [{ text: 'An object can have only one property in science.', why: 'Every material has a whole combination of properties.' }]
    },
    {
      id: 's6_l3_q10', level: 3, tag: 'Synthesis · Eco Choice',
      question: 'Why should we prefer reusable steel or glass bottles over single-use thin plastic bottles?',
      hint: 'Link durability, safety, and reducing waste pollution.',
      shape: { type: 'compare_card', leftTitle: 'Steel / Glass', rightTitle: 'Single-Use Plastic', left: 'Reusable, durable', right: 'Piles up as waste' },
      steps: [
        { label: 'Durability', text: 'Steel and glass last for years and clean easily.' },
        { label: 'Environment', text: 'Single-use plastic breaks down poorly, clogging soil and oceans.' },
        { label: 'Final Answer', text: 'Reusable steel/glass bottles are durable, safer, and prevent plastic waste pollution.' }
      ],
      distractors: [{ text: 'Single-use plastic dissolves instantly in rainwater.', why: 'Plastics persist in nature for hundreds of years.' }]
    }
  ]
};
