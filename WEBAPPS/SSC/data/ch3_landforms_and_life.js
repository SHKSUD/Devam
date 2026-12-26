window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['3'] = {
  title: 'Step-by-Step SSC · Ch 3 Landforms and Life',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss3_l1_q1', level: 1, tag: 'Landforms · Big 3',
      question: 'Name the three major landforms of the Earth.',
      hint: 'High peaks, flat raised tables, and low fertile flats!',
      shape: { type: 'hierarchy_tree', root: '3 Major Landforms', children: ['Mountains', 'Plateaus', 'Plains'] },
      steps: [
        { label: 'High', text: 'Mountains rise sharply to high peaks with steep slopes.' },
        { label: 'Elevated Flat', text: 'Plateaus are high, flat-topped "tablelands".' },
        { label: 'Low Flat', text: 'Plains are wide, low-lying fertile flat lands.' },
        { label: 'Final Answer', text: 'Mountains, Plateaus, and Plains are Earth’s three major landforms.' }
      ],
      distractors: [{ text: 'Clouds, oceans, and rainbows are the three landforms.', why: 'Landforms are physical shapes of solid land.' }]
    },
    {
      id: 'ss3_l1_q2', level: 1, tag: 'Mountains · Traits',
      question: 'How do you identify a mountain compared to a small hill?',
      hint: 'Higher altitude, steeper slopes, often narrow summit/peaks!',
      shape: { type: 'compare_card', leftTitle: 'Mountain', rightTitle: 'Hill', left: 'Higher, steeper', right: 'Lower, gentler' },
      steps: [
        { label: 'Height', text: 'Mountains rise much higher above surrounding land with steep slopes.' },
        { label: 'Summit', text: 'They often form sharp peaks and cold snow-capped ranges.' },
        { label: 'Final Answer', text: 'Mountains are tall with steep slopes; hills are lower with rounded tops.' }
      ],
      distractors: [{ text: 'Mountains are always flat and below sea level.', why: 'Mountains are Earth’s tallest elevated landforms.' }]
    },
    {
      id: 'ss3_l1_q3', level: 1, tag: 'Glacier · Meaning',
      question: 'What is a glacier?',
      hint: 'A slow-moving river of permanently frozen ice on high mountains!',
      shape: { type: 'vocab_card', word: 'Glacier', meaning: 'Moving river of ice' },
      steps: [
        { label: 'Formation', text: 'Snow piles up high on cold peaks and compresses into thick ice.' },
        { label: 'Role', text: 'Melting glaciers feed major perennial rivers like the Ganga.' },
        { label: 'Final Answer', text: 'A glacier is a huge, slow-moving mass of ice on high mountains.' }
      ],
      distractors: [{ text: 'A glacier is a boiling hot desert spring.', why: 'Glaciers are frozen rivers of snow and ice.' }]
    },
    {
      id: 'ss3_l1_q4', level: 1, tag: 'Highest Peak · Everest',
      question: 'Name the world’s highest mountain peak and the mountain range it belongs to.',
      hint: 'Mount Everest in the Himalayas!',
      shape: { type: 'vocab_card', word: 'Mt. Everest', meaning: '8,849 m · Himalayas' },
      steps: [
        { label: 'Peak', text: 'Mount Everest (Sagarmatha / Chomolungma) is the highest peak (~8,849 m).' },
        { label: 'Range', text: 'It lies in the mighty Himalayan range in Asia.' },
        { label: 'Final Answer', text: 'Mount Everest, in the Himalayas, is Earth’s highest peak.' }
      ],
      distractors: [{ text: 'Mount Everest lies inside the Thar Desert.', why: 'It is in the Himalayas on the Nepal–Tibet border.' }]
    },
    {
      id: 'ss3_l1_q5', level: 1, tag: 'Plateaus · Tableland',
      question: 'Why is a plateau called a "tableland"? Give one Indian example.',
      hint: 'Flat top + steep sides — think of the Deccan Plateau!',
      shape: { type: 'vocab_card', word: 'Deccan Plateau', meaning: 'High flat-topped tableland' },
      steps: [
        { label: 'Shape', text: 'Elevated flat surface standing above lower surrounding land — like a table.' },
        { label: 'Example', text: 'The Deccan Plateau (southern India) and Chhota Nagpur Plateau.' },
        { label: 'Final Answer', text: 'Flat elevated tops earn plateaus the name "tableland" (e.g., Deccan Plateau).' }
      ],
      distractors: [{ text: 'Plateaus have razor-sharp snowy needle peaks.', why: 'Pointed peaks describe mountains; plateaus have broad flat tops.' }]
    },
    {
      id: 'ss3_l1_q6', level: 1, tag: 'Plains · Most Populated',
      question: 'Why are river plains (like the Ganga Plain) the MOST densely populated landform?',
      hint: 'Flat land + rich soil + abundant river water = easy farming & roads!',
      shape: { type: 'hierarchy_tree', root: 'Why Live on Plains?', children: ['Fertile Soil', 'Flat Roads / Rails', 'River Water'] },
      steps: [
        { label: 'Farming', text: 'Rivers deposit rich alluvial silt ideal for growing crops.' },
        { label: 'Building', text: 'Flat terrain makes houses, roads, and railways cheap and easy.' },
        { label: 'Final Answer', text: 'Fertile soil, steady water, and flat land make plains ideal for farming and cities.' }
      ],
      distractors: [{ text: 'Plains are impossible to farm or build roads on.', why: 'Plains are the easiest landform for farming and transport.' }]
    },
    {
      id: 'ss3_l1_q7', level: 1, tag: 'Mountain Range',
      question: 'What is a long chain of connected mountains called?',
      hint: 'Examples: Himalayas, Andes, Alps!',
      shape: { type: 'vocab_card', word: 'Mountain Range', meaning: 'Chain of peaks (Himalayas)' },
      steps: [
        { label: 'Define', text: 'Many mountains lined up together form a mountain range.' },
        { label: 'Examples', text: 'Himalayas (Asia), Andes (South America), Alps (Europe).' },
        { label: 'Final Answer', text: 'A connected line of mountains is called a mountain range.' }
      ],
      distractors: [{ text: 'It is called an island group.', why: 'A line of mountains is a mountain range.' }]
    },
    {
      id: 'ss3_l1_q8', level: 1, tag: 'Plateaus · Minerals',
      question: 'Why are plateaus often called "storehouses of minerals"?',
      hint: 'Iron, coal, manganese, and gold ores abound in plateaus!',
      shape: { type: 'concept_chain', nodes: ['Ancient Hard Rocks', 'Rich Ore Deposits', 'Coal, Iron & Minerals'] },
      steps: [
        { label: 'Geology', text: 'Old plateau rocks hold huge deposits of metallic and mineral ores.' },
        { label: 'India Example', text: 'Chhota Nagpur Plateau is rich in coal, iron, and manganese.' },
        { label: 'Final Answer', text: 'Plateaus hold massive mineral deposits, powering mining and industries.' }
      ],
      distractors: [{ text: 'Plateaus contain only empty air bubbles.', why: 'Mining thrives heavily in plateau regions.' }]
    },
    {
      id: 'ss3_l1_q9', level: 1, tag: 'Terrace Farming',
      question: 'How do mountain farmers grow crops on steep hillsides without soil washing away?',
      hint: 'Carving flat stair-like steps into the slope!',
      shape: { type: 'concept_chain', nodes: ['Steep Slope', 'Cut Flat Steps', 'Terrace Farming!'] },
      steps: [
        { label: 'Problem', text: 'Heavy rain washes topsoil straight down steep slopes.' },
        { label: 'Solution', text: 'Flat stepped terraces slow water runoff and hold soil firmly.' },
        { label: 'Final Answer', text: 'Terrace farming cuts flat steps along slopes to grow crops and save soil.' }
      ],
      distractors: [{ text: 'Mountain farmers plant rice underwater on icy peaks.', why: 'Terrace steps enable stable hill agriculture.' }]
    },
    {
      id: 'ss3_l1_q10', level: 1, tag: 'Deserts · Hot & Cold',
      question: 'What defines a desert, and name one hot and one cold desert in India.',
      hint: 'Very LOW rainfall! Thar (hot) & Ladakh (cold).',
      shape: { type: 'compare_card', leftTitle: 'Hot Desert', rightTitle: 'Cold Desert', left: 'Thar (Rajasthan)', right: 'Ladakh (Himalayas)' },
      steps: [
        { label: 'Define', text: 'A desert is an arid region with very little rainfall and sparse plants.' },
        { label: 'India Examples', text: 'Thar Desert (hot, sandy) and Ladakh (cold, high mountain desert).' },
        { label: 'Final Answer', text: 'Deserts get very little rain — Thar (hot) and Ladakh (cold).' }
      ],
      distractors: [{ text: 'Deserts must always be boiling hot sand dunes.', why: 'Cold high-altitude deserts like Ladakh also exist.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss3_l2_q1', level: 2, tag: 'Young vs Old Mountains',
      question: 'Compare the young Himalayas with the ancient Aravalli Hills.',
      hint: 'Tall sharp peaks vs. worn-down lower rounded hills!',
      shape: { type: 'compare_card', leftTitle: 'Himalayas (Young)', rightTitle: 'Aravalli (Old)', left: 'Tall, sharp, snowy', right: 'Lower, worn smooth' },
      steps: [
        { label: 'Himalayas', text: 'Geologically young → soaring height, sharp snow peaks.' },
        { label: 'Aravalli', text: 'Millions of years of wind/rain wore down peaks → lower, rounded hills.' },
        { label: 'Final Answer', text: 'Young mountains are tall and sharp; old mountains are worn lower and rounded.' }
      ],
      distractors: [{ text: 'The Aravallis are taller than Mount Everest.', why: 'Aravallis are among the world’s oldest worn-down ranges.' }]
    },
    {
      id: 'ss3_l2_q2', level: 2, tag: 'Waterfalls · Plateaus',
      question: 'Why are dramatic waterfalls (like Jog Falls) commonly found at the edges of plateaus?',
      hint: 'Rivers drop suddenly off the steep edge of the elevated tableland!',
      shape: { type: 'concept_chain', nodes: ['River on High Plateau', 'Hits Steep Edge', 'Plunges → Waterfall!'] },
      steps: [
        { label: 'Terrain', text: 'Plateaus drop sharply down to surrounding lowlands.' },
        { label: 'Effect', text: 'Flowing rivers plunge straight down the cliff edge, forming waterfalls.' },
        { label: 'Final Answer', text: 'Rivers dropping off steep plateau edges create waterfalls (good for hydro-power).' }
      ],
      distractors: [{ text: 'Waterfalls only form on completely flat plains.', why: 'They need a sudden steep drop in elevation.' }]
    },
    {
      id: 'ss3_l2_q3', level: 2, tag: 'Mountain Livelihoods',
      question: 'Name THREE common livelihoods of people living in mountain regions.',
      hint: 'Tourism, herding animals, terrace farming / orchards!',
      shape: { type: 'hierarchy_tree', root: 'Mountain Life', children: ['Tourism', 'Herding Yaks/Sheep', 'Orchards / Steps'] },
      steps: [
        { label: 'Tourism', text: 'Scenic valleys and snow sports support guides, homestays, and shops.' },
        { label: 'Farming & Herding', text: 'Terrace farming (rice, apples, tea) and yak/sheep herding.' },
        { label: 'Final Answer', text: 'Tourism, terrace/orchard farming, and animal herding sustain mountain communities.' }
      ],
      distractors: [{ text: 'Giant shipyards dominate high snowy peaks.', why: 'Shipyards need ocean coastlines, not peaks.' }]
    },
    {
      id: 'ss3_l2_q4', level: 2, tag: 'River Plains · Formation',
      question: 'How do mighty rivers like the Ganga and Brahmaputra actually BUILD fertile plains?',
      hint: 'They carry sand and silt down from mountains and drop it on flat lowlands!',
      shape: { type: 'concept_chain', nodes: ['Erode Mountain Rock', 'Carry Fine Silt', 'Deposit → Fertile Plain'] },
      steps: [
        { label: 'Erosion', text: 'Fast mountain rivers carve rocks into sand and silt.' },
        { label: 'Deposition', text: 'Slowing down on flat ground, rivers drop fertile sediments layer by layer.' },
        { label: 'Final Answer', text: 'Rivers deposit eroded mountain silt across flat areas to build fertile alluvial plains.' }
      ],
      distractors: [{ text: 'Plains are built solely by volcanic ice.', why: 'Most major Indian plains are river-deposited sediments.' }]
    },
    {
      id: 'ss3_l2_q5', level: 2, tag: 'Mountain Hazards',
      question: 'List two natural hazards common in steep mountain zones.',
      hint: 'Landslides, flash floods, avalanches!',
      shape: { type: 'hierarchy_tree', root: 'Mountain Hazards', children: ['Landslides', 'Avalanches', 'Flash Floods'] },
      steps: [
        { label: 'Heavy Rain', text: 'Saturated slopes slip downward as landslides or flash floods.' },
        { label: 'Snow', text: 'Loose snow crashing down steep peaks forms avalanches.' },
        { label: 'Final Answer', text: 'Landslides, flash floods, and snow avalanches are major mountain hazards.' }
      ],
      distractors: [{ text: 'Ocean tsunamis strike high inland peaks.', why: 'Tsunamis occur on ocean coasts, not high mountains.' }]
    },
    {
      id: 'ss3_l2_q6', level: 2, tag: 'Alluvial Soil · Advantage',
      question: 'Why is alluvial soil deposited on plains ideal for rice, wheat, and sugarcane?',
      hint: 'Soft, mineral-rich, easy to plough and irrigate!',
      shape: { type: 'concept_chain', nodes: ['River-Deposited Silt', 'Rich in Minerals', 'High Crop Yields!'] },
      steps: [
        { label: 'Nutrients', text: 'Fresh silt replenishes essential minerals year after year.' },
        { label: 'Water', text: 'Nearby rivers make irrigation simple across flat fields.' },
        { label: 'Final Answer', text: 'Mineral-rich alluvial soil plus easy river irrigation yields abundant crops.' }
      ],
      distractors: [{ text: 'Alluvial soil is solid granite rock.', why: 'It is soft, fine, nutrient-rich river sediment.' }]
    },
    {
      id: 'ss3_l2_q7', level: 2, tag: 'Confluence · Sangam',
      question: 'What is the meeting place of two or more rivers (like Ganga & Yamuna at Prayagraj) called?',
      hint: 'Called a confluence — or Sangam in India!',
      shape: { type: 'concept_chain', nodes: ['River A (Ganga)', '+ River B (Yamuna)', 'Confluence (Sangam)'] },
      steps: [
        { label: 'Term', text: 'The point where rivers join together is a confluence (Sangam).' },
        { label: 'Significance', text: 'Ancient cities and cultural gatherings grew near river confluences.' },
        { label: 'Final Answer', text: 'It is called a confluence (Sangam), e.g., Prayagraj.' }
      ],
      distractors: [{ text: 'It is called a desert dune.', why: 'Meeting rivers form a confluence.' }]
    },
    {
      id: 'ss3_l2_q8', level: 2, tag: 'Plateau Soil · Black Soil',
      question: 'Which dark soil formed from ancient lava on the Deccan Plateau is great for growing cotton?',
      hint: 'Black lava soil (regur soil)!',
      shape: { type: 'vocab_card', word: 'Black Soil', meaning: 'Volcanic · great for cotton' },
      steps: [
        { label: 'Origin', text: 'Weathered volcanic lava rocks created dark black soil.' },
        { label: 'Crop', text: 'Holds moisture well, making it ideal for cotton crops.' },
        { label: 'Final Answer', text: 'Volcanic black soil (regur) makes the Deccan Plateau famous for cotton.' }
      ],
      distractors: [{ text: 'Icy glacier gravel grows the most cotton.', why: 'Black volcanic soil retains moisture for cotton.' }]
    },
    {
      id: 'ss3_l2_q9', level: 2, tag: 'Sacred Peaks · Culture',
      question: 'Why are mountain peaks like Kailash and rivers like the Ganga held sacred in Indian tradition?',
      hint: 'Life-giving water, quiet purity, and deep respect for nature!',
      shape: { type: 'concept_chain', nodes: ['Supply Freshwater', 'Calm Majestic Beauty', 'Cultural Reverence'] },
      steps: [
        { label: 'Survival', text: 'Glaciers and rivers sustain drinking water, crops, and life.' },
        { label: 'Values', text: 'Reverence encourages protecting forests, peaks, and rivers from harm.' },
        { label: 'Final Answer', text: 'Communities honour peaks and rivers for sustaining life and nature’s harmony.' }
      ],
      distractors: [{ text: 'Sacred traditions encourage polluting rivers.', why: 'They celebrate respect and conservation of nature.' }]
    },
    {
      id: 'ss3_l2_q10', level: 2, tag: 'Tibet · Roof of the World',
      question: 'Which is the largest and highest plateau on Earth, nicknamed the "Roof of the World"?',
      hint: 'Just north of the Himalayas!',
      shape: { type: 'vocab_card', word: 'Tibetan Plateau', meaning: 'Highest · Roof of the World' },
      steps: [
        { label: 'Location', text: 'Lies north of the Himalayan mountain range.' },
        { label: 'Height', text: 'Averages ~4,500 m above sea level — Earth’s highest plateau.' },
        { label: 'Final Answer', text: 'The Tibetan Plateau is nicknamed the "Roof of the World".' }
      ],
      distractors: [{ text: 'The Ganga Plain is the Roof of the World.', why: 'The Tibetan Plateau holds that title.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss3_l3_q1', level: 3, tag: 'Compare · 3 Landforms Table',
      question: 'Compare Mountains, Plateaus, and Plains by ONE key economic strength each.',
      hint: 'Forests/Tourism · Minerals/Hydro · Farming/Cities.',
      shape: { type: 'hierarchy_tree', root: 'Strength by Landform', children: ['Mtns: Forests/Tour', 'Plateau: Minerals', 'Plains: Farming'] },
      steps: [
        { label: 'Mountains', text: 'Source of rivers, forests, orchards, and tourism.' },
        { label: 'Plateaus', text: 'Rich mineral ores, mining, and waterfalls (hydro-power).' },
        { label: 'Plains', text: 'Fertile agriculture, dense cities, fast roads and railways.' },
        { label: 'Final Answer', text: 'Mountains → water/tourism · Plateaus → minerals · Plains → agriculture/transport.' }
      ],
      distractors: [{ text: 'All three support identical crops and giant ports.', why: 'Elevation and slope shape each landform’s economy.' }]
    },
    {
      id: 'ss3_l3_q2', level: 3, tag: 'Responsible Tourism',
      question: 'Heavy tourism in Himalayan towns creates plastic litter and landslides. Suggest TWO solutions.',
      hint: 'Zero single-use plastic + controlled building on safe slopes!',
      shape: { type: 'compare_card', leftTitle: 'Waste Rule', rightTitle: 'Safety Rule', left: 'Carry trash back', right: 'Limit hill concrete' },
      steps: [
        { label: 'Waste', text: 'Ban single-use plastic and encourage travellers to carry waste back.' },
        { label: 'Safety', text: 'Avoid cutting forests or building heavy hotels on fragile steep slopes.' },
        { label: 'Final Answer', text: 'Eco-tourism rules (no litter, safe building) protect fragile mountain ecosystems.' }
      ],
      distractors: [{ text: 'Dump extra plastic into glacier streams.', why: 'Mountain streams feed drinking water for millions downstream.' }]
    },
    {
      id: 'ss3_l3_q3', level: 3, tag: 'Population Link · Case',
      question: 'Why does Uttar Pradesh (Ganga Plain) have far more people than Arunachal Pradesh (Eastern Himalayas)?',
      hint: 'Flat fertile farms & easy transport vs. rugged steep forests!',
      shape: { type: 'compare_card', leftTitle: 'Ganga Plain (UP)', rightTitle: 'Himalayas (Arunachal)', left: 'Flat, fertile, dense', right: 'Steep, forested, sparse' },
      steps: [
        { label: 'Plain', text: 'Flat terrain, abundant crops, and dense rail/road links support huge cities.' },
        { label: 'Mountains', text: 'Steep slopes, colder winters, and tough transport limit settlement size.' },
        { label: 'Final Answer', text: 'Geography (slope, soil, transport) drives why plains are far more densely populated.' }
      ],
      distractors: [{ text: 'Mountains have flat farms easier to build highways on.', why: 'Rugged slopes make construction and large-scale farming difficult.' }]
    },
    {
      id: 'ss3_l3_q4', level: 3, tag: 'Tributary System',
      question: 'How does a tributary differ from a distributary of a river?',
      hint: 'Joins IN vs. splits OUT near the sea delta!',
      shape: { type: 'compare_card', leftTitle: 'Tributary', rightTitle: 'Distributary', left: 'Joins main river', right: 'Splits off at delta' },
      steps: [
        { label: 'Tributary', text: 'A smaller stream that flows INTO a main river (e.g., Yamuna into Ganga).' },
        { label: 'Distributary', text: 'A branch that splits AWAY from the main river near a sea delta.' },
        { label: 'Final Answer', text: 'Tributaries add water to a main river; distributaries split water out near deltas.' }
      ],
      distractors: [{ text: 'Both terms mean a dry mountain pass.', why: 'They describe joining vs. splitting river channels.' }]
    },
    {
      id: 'ss3_l3_q5', level: 3, tag: 'Climate · Altitude Effect',
      question: 'Why is Shimla (in the Himalayas) much cooler than Chandigarh just 115 km away in summer?',
      hint: 'Higher altitude = thinner, cooler air!',
      shape: { type: 'concept_chain', nodes: ['Climb Higher Up', 'Air Gets Thinner', 'Temperature Drops!'] },
      steps: [
        { label: 'Compare Height', text: 'Shimla sits above 2,200 m; Chandigarh sits on the flat plain (~320 m).' },
        { label: 'Rule', text: 'Temperature drops steadily as altitude rises above sea level.' },
        { label: 'Final Answer', text: 'Higher elevation makes Shimla significantly cooler than nearby plains.' }
      ],
      distractors: [{ text: 'Shimla is 5,000 km closer to the South Pole.', why: 'Elevation (altitude), not latitude, cools hill stations.' }]
    },
    {
      id: 'ss3_l3_q6', level: 3, tag: 'Mining Impact · Plateaus',
      question: 'Plateaus provide vital coal and iron. Name one environmental downside of careless mining.',
      hint: 'Deforestation, dust, and polluted local streams!',
      shape: { type: 'concept_chain', nodes: ['Open-Pit Mining', 'Trees Cleared + Dust', 'Must Restore Land!'] },
      steps: [
        { label: 'Impact', text: 'Digging removes forests and topsoil, creating dust and runoff pollution.' },
        { label: 'Balance', text: 'Responsible mining restores soil and replants native trees afterward.' },
        { label: 'Final Answer', text: 'Unregulated mining harms forests, air, and water — reclamation is essential.' }
      ],
      distractors: [{ text: 'Digging coal automatically replants denser forests.', why: 'Mining disturbs land unless carefully restored.' }]
    },
    {
      id: 'ss3_l3_q7', level: 3, tag: 'Monsoon Barrier · Himalayas',
      question: 'What crucial job do the Himalayas do for India’s monsoon rainfall and winter weather?',
      hint: 'Block icy northern winds AND trap moist monsoon clouds!',
      shape: { type: 'hierarchy_tree', root: 'Himalayan Shield', children: ['Blocks Cold Winds', 'Traps Monsoon Rain', 'Feeds Major Rivers'] },
      steps: [
        { label: 'Winter', text: 'Blocks freezing winds from Central Asia, keeping North India milder.' },
        { label: 'Monsoon', text: 'Traps moist ocean winds, forcing heavy rainfall across Indian plains.' },
        { label: 'Final Answer', text: 'The Himalayas shield India from icy winds and catch vital monsoon rains.' }
      ],
      distractors: [{ text: 'They push all monsoon clouds away into space.', why: 'They trap moisture, feeding India’s fertile plains.' }]
    },
    {
      id: 'ss3_l3_q8', level: 3, tag: 'Adaptations · Houses',
      question: 'Why do traditional mountain houses have SLOPING roofs while desert houses often have thick mud walls and flat roofs?',
      hint: 'Snow slides off slopes; thick mud keeps scorching heat out!',
      shape: { type: 'compare_card', leftTitle: 'Mountain House', rightTitle: 'Desert House', left: 'Sloping roof (snow)', right: 'Thick walls (cool)' },
      steps: [
        { label: 'Mountains', text: 'Steep sloping roofs prevent heavy snow from crushing the roof.' },
        { label: 'Deserts', text: 'Thick walls insulate rooms from intense afternoon heat.' },
        { label: 'Final Answer', text: 'Architecture adapts smartly to local landforms and weather.' }
      ],
      distractors: [{ text: 'Flat roofs shed heavy snow fastest.', why: 'Snow piles up on flat roofs; sloping roofs shed it safely.' }]
    },
    {
      id: 'ss3_l3_q9', level: 3, tag: 'River Pollution · Action',
      question: 'Why does dumping factory waste in a river plain affect people far downstream?',
      hint: 'Flowing rivers carry pollutants across cities and farms all the way to the sea!',
      shape: { type: 'concept_chain', nodes: ['Upstream Waste', 'River Carries It Far', 'Harms Farms & Coasts'] },
      steps: [
        { label: 'Movement', text: 'A river connects highlands, plains, and coasts in one continuous flow.' },
        { label: 'Consequence', text: 'Polluted water harms fish, irrigated crops, and drinking supplies downstream.' },
        { label: 'Final Answer', text: 'Rivers connect communities; keeping them clean upstream protects everyone downstream.' }
      ],
      distractors: [{ text: 'Waste stays frozen strictly in one city forever.', why: 'Flowing water spreads pollution along the entire basin.' }]
    },
    {
      id: 'ss3_l3_q10', level: 3, tag: 'Synthesis · Interdependence',
      question: 'Give one real link showing how Mountains, Plateaus, and Plains depend on EACH OTHER.',
      hint: 'Mountain rivers irrigate plains; plateau metals build plain industries & mountain bridges!',
      shape: { type: 'cycle_ring', stages: ['Mtns: Water', 'Plains: Food', 'Plateau: Metals', 'Shared Economy'] },
      steps: [
        { label: 'Water & Food', text: 'Mountain rivers irrigate plains, which supply grain to mountain towns.' },
        { label: 'Materials', text: 'Plateau minerals supply steel/coal for roads, railways, and tools everywhere.' },
        { label: 'Final Answer', text: 'All three landforms support one another with water, food, and minerals.' }
      ],
      distractors: [{ text: 'Plains could survive with zero rivers from mountains.', why: 'Many perennial rivers originate high in mountain glaciers.' }]
    }
  ]
};
