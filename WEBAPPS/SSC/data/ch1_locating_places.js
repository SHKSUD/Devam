window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SSC = window.DEVAM_WB_DATA.SSC || {};
window.DEVAM_WB_DATA.SSC['1'] = {
  title: 'Step-by-Step SSC · Ch 1 Locating Places on the Earth',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 'ss1_l1_q1', level: 1, tag: 'Maps · Definition',
      question: 'What is a map, and why is it more handy than a globe for small areas?',
      hint: 'A flat drawing of Earth (or part of it) drawn to scale.',
      shape: { type: 'compare_card', leftTitle: 'Map', rightTitle: 'Globe', left: 'Flat, folds easily', right: '3D model of Earth' },
      steps: [
        { label: 'Define Map', text: 'A map is a flat drawing of Earth or a part of it drawn to scale.' },
        { label: 'Compare', text: 'Unlike a bulky globe, a map folds easily and shows fine local details.' },
        { label: 'Final Answer', text: 'A map is a flat scaled drawing that is portable and detailed for small areas.' }
      ],
      distractors: [{ text: 'A globe fits easily inside a shirt pocket.', why: 'Globes are 3D spheres best for viewing the whole Earth.' }]
    },
    {
      id: 'ss1_l1_q2', level: 1, tag: 'Maps · Three Components',
      question: 'Name the three essential components of every good map.',
      hint: 'Distance (Scale), Direction, and Symbols!',
      shape: { type: 'hierarchy_tree', root: '3 Map Components', children: ['Scale (Distance)', 'Direction (N-S-E-W)', 'Symbols (Key)'] },
      steps: [
        { label: 'Distance', text: 'Scale relates map length to real ground distance.' },
        { label: 'Direction & Symbols', text: 'Directions (N, S, E, W) orient us; symbols represent roads, rivers, and temples.' },
        { label: 'Final Answer', text: 'Distance (scale), direction, and symbols are the three components of a map.' }
      ],
      distractors: [{ text: 'Only bright neon paint is needed to make a map.', why: 'Scale, direction, and symbols make a map readable and accurate.' }]
    },
    {
      id: 'ss1_l1_q3', level: 1, tag: 'Directions · Cardinal',
      question: 'Name the four cardinal directions and four intermediate directions.',
      hint: 'N, E, S, W plus NE, SE, SW, NW.',
      shape: { type: 'hierarchy_tree', root: 'Compass Directions', children: ['Cardinal: N,E,S,W', 'NE & SE', 'SW & NW'] },
      steps: [
        { label: 'Cardinal (4)', text: 'North (N), East (E), South (S), and West (W).' },
        { label: 'Intermediate (4)', text: 'North-East (NE), South-East (SE), South-West (SW), North-West (NW).' },
        { label: 'Final Answer', text: 'Cardinal: N, E, S, W · Intermediate: NE, SE, SW, NW.' }
      ],
      distractors: [{ text: 'Up and down are the two main intermediate directions.', why: 'Intermediate directions sit halfway between cardinal points.' }]
    },
    {
      id: 'ss1_l1_q4', level: 1, tag: 'Scale · Meaning',
      question: 'On a map, "1 cm = 5 km". What real distance separates two towns that are 4 cm apart on the map?',
      hint: 'Multiply 4 × 5 km!',
      shape: { type: 'number_box', top: '4 × 5 = 20 km', bottom: 'Scale: 1 cm = 5 km' },
      steps: [
        { label: 'Read Scale', text: '1 cm on map = 5 km on the ground.' },
        { label: 'Multiply', text: '4 cm × 5 km = 20 km.' },
        { label: 'Final Answer', text: 'The real distance between the two towns is 20 km.' }
      ],
      distractors: [{ text: '4 + 5 = 9 km.', why: 'Scale multiplies map distance by ground distance per cm.' }]
    },
    {
      id: 'ss1_l1_q5', level: 1, tag: 'Latitude · Equator',
      question: 'What is the Equator, and into which two hemispheres does it divide Earth?',
      hint: '0° latitude running right around the middle of Earth!',
      shape: { type: 'compare_card', leftTitle: 'Above 0°', rightTitle: 'Below 0°', left: 'Northern Hemisphere', right: 'Southern Hemisphere' },
      steps: [
        { label: 'Identify', text: 'The Equator is the imaginary 0° latitude line circling Earth’s middle.' },
        { label: 'Halves', text: 'It divides Earth into the Northern and Southern Hemispheres.' },
        { label: 'Final Answer', text: 'The 0° Equator divides Earth into the Northern and Southern Hemispheres.' }
      ],
      distractors: [{ text: 'The Equator divides Earth into Eastern and Western Hemispheres.', why: 'The Prime Meridian (0° longitude) divides East and West.' }]
    },
    {
      id: 'ss1_l1_q6', level: 1, tag: 'Longitude · Prime Meridian',
      question: 'What is the 0° longitude line passing through Greenwich (London) called?',
      hint: 'Starts with P — divides East and West!',
      shape: { type: 'vocab_card', word: 'Prime Meridian', meaning: '0° longitude · Greenwich' },
      steps: [
        { label: 'Identify', text: 'The reference line for longitude runs from North Pole to South Pole through Greenwich.' },
        { label: 'Name', text: 'It is called the Prime Meridian (0° longitude).' },
        { label: 'Final Answer', text: 'The 0° longitude line is the Prime Meridian (Greenwich Meridian).' }
      ],
      distractors: [{ text: 'The 0° longitude line is called the Tropic of Cancer.', why: 'Tropic of Cancer is a latitude (23.5° N).' }]
    },
    {
      id: 'ss1_l1_q7', level: 1, tag: 'Map Types · Physical vs Political',
      question: 'Which type of map shows states, countries, and capitals vs. mountains and rivers?',
      hint: 'Boundaries = Political; landforms = Physical.',
      shape: { type: 'compare_card', leftTitle: 'Political Map', rightTitle: 'Physical Map', left: 'States & capitals', right: 'Mountains & rivers' },
      steps: [
        { label: 'Political Map', text: 'Shows cities, towns, districts, states, and country borders.' },
        { label: 'Physical Map', text: 'Shows natural features like mountains, plateaus, plains, and rivers.' },
        { label: 'Final Answer', text: 'Political maps show borders/capitals; physical maps show natural landforms.' }
      ],
      distractors: [{ text: 'Thematic maps only show cartoon characters.', why: 'Thematic maps show specific data like rainfall, roads, or population.' }]
    },
    {
      id: 'ss1_l1_q8', level: 1, tag: 'Coordinates · Grid',
      question: 'What do we call the criss-crossing network of latitudes and longitudes on a globe?',
      hint: 'It helps locate ANY exact spot on Earth!',
      shape: { type: 'concept_chain', nodes: ['Parallels (Latitude)', '+ Meridians (Longitude)', 'Earth Grid / Coordinates'] },
      steps: [
        { label: 'Lines', text: 'Horizontal parallels (latitudes) cross vertical meridians (longitudes).' },
        { label: 'Use', text: 'Together they form a coordinate grid to pinpoint any location.' },
        { label: 'Final Answer', text: 'The network of latitudes and longitudes forms Earth’s coordinate grid.' }
      ],
      distractors: [{ text: 'Latitudes never cross longitudes anywhere.', why: 'They intersect at right angles forming a complete grid.' }]
    },
    {
      id: 'ss1_l1_q9', level: 1, tag: 'Indian Standard Time · IST',
      question: 'What is the full form of IST, and which longitude is used to set India’s standard time?',
      hint: '82½° E passing near Mirzapur (UP).',
      shape: { type: 'number_box', top: '82½° E', bottom: 'IST · Mirzapur (UP)' },
      steps: [
        { label: 'Full Form', text: 'IST stands for Indian Standard Time.' },
        { label: 'Meridian', text: 'It is fixed along the 82½° E (82.5° E) longitude.' },
        { label: 'Final Answer', text: 'Indian Standard Time (IST) uses the 82½° E meridian.' }
      ],
      distractors: [{ text: 'IST uses 0° Greenwich longitude directly.', why: 'IST is 5 hours 30 minutes ahead of GMT (82.5° E).' }]
    },
    {
      id: 'ss1_l1_q10', level: 1, tag: 'Symbols · Atlas',
      question: 'What is a book containing a collection of many maps called?',
      hint: 'Starts with A!',
      shape: { type: 'vocab_card', word: 'Atlas', meaning: 'A book of maps' },
      steps: [
        { label: 'Recall', text: 'Schools use a bound collection of world, India, and thematic maps.' },
        { label: 'Name', text: 'A book of maps is called an Atlas.' },
        { label: 'Final Answer', text: 'A collection of maps bound into a book is called an Atlas.' }
      ],
      distractors: [{ text: 'It is called a thermometer.', why: 'Thermometers measure temperature; an atlas is a book of maps.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 'ss1_l2_q1', level: 2, tag: 'Latitude vs Longitude',
      question: 'Give TWO key differences between parallels of latitude and meridians of longitude.',
      hint: 'Direction (E–W vs N–S) and length (equal vs shrinking toward poles)!',
      shape: { type: 'compare_card', leftTitle: 'Latitudes', rightTitle: 'Longitudes', left: 'Parallel, shrink at poles', right: 'Meet at poles, equal' },
      steps: [
        { label: 'Direction', text: 'Latitudes run East–West (parallel); longitudes run North–South (meet at poles).' },
        { label: 'Length', text: 'Latitudes get shorter toward poles; all meridians have equal length.' },
        { label: 'Final Answer', text: 'Latitudes are E–W parallel circles of varying size; longitudes are equal N–S semicircles.' }
      ],
      distractors: [{ text: 'All latitudes meet at the Equator.', why: 'Latitudes are strictly parallel and never meet.' }]
    },
    {
      id: 'ss1_l2_q2', level: 2, tag: 'Time Rule · 15° = 1 Hour',
      question: 'Earth rotates 360° in 24 hours. How many degrees does it rotate in 1 hour (and 4 minutes)?',
      hint: '360 ÷ 24 = 15° per hour!',
      shape: { type: 'number_box', top: '360° ÷ 24 = 15°/hr', bottom: '1° every 4 minutes' },
      steps: [
        { label: 'Per Hour', text: '360° ÷ 24 hours = 15° per hour.' },
        { label: 'Per Degree', text: '60 minutes ÷ 15° = 4 minutes per 1° of longitude.' },
        { label: 'Final Answer', text: 'Earth turns 15° every hour, which equals 1° every 4 minutes.' }
      ],
      distractors: [{ text: 'Earth turns 1° every 1 hour.', why: '360 ÷ 24 = 15° per hour (1° every 4 min).' }]
    },
    {
      id: 'ss1_l2_q3', level: 2, tag: 'IST vs GMT Offset',
      question: 'Calculate how many hours AHEAD Indian Standard Time (82.5° E) is from Greenwich (0°).',
      hint: '82.5 × 4 minutes = 330 minutes!',
      shape: { type: 'number_box', top: '82.5 × 4 = 330 min', bottom: '+5 hrs 30 min' },
      steps: [
        { label: 'Longitude Gap', text: 'India’s IST meridian is 82.5° east of Greenwich (0°).' },
        { label: 'Convert to Min', text: '82.5 × 4 min = 330 minutes.' },
        { label: 'Convert to Hrs', text: '330 min = 5 hours 30 minutes (ahead, since East!).' },
        { label: 'Final Answer', text: 'IST is GMT + 5 hours 30 minutes.' }
      ],
      distractors: [{ text: 'IST is 5 hours 30 minutes behind GMT.', why: 'Places east of Greenwich see sunrise earlier, so time is AHEAD.' }]
    },
    {
      id: 'ss1_l2_q4', level: 2, tag: 'Heat Zones · 3 Belts',
      question: 'Name the three main latitude lines that help mark India and Earth’s climate zones.',
      hint: 'Equator (0°), Tropic of Cancer (23.5° N), Tropic of Capricorn (23.5° S).',
      shape: { type: 'hierarchy_tree', root: 'Key Latitudes', children: ['Cancer: 23½° N', 'Equator: 0°', 'Capricorn: 23½° S'] },
      steps: [
        { label: 'Centre', text: 'Equator at 0° receives direct sunlight year-round.' },
        { label: 'Tropics', text: 'Tropic of Cancer (23½° N, passes through India) and Tropic of Capricorn (23½° S).' },
        { label: 'Final Answer', text: 'Equator (0°), Tropic of Cancer (23½° N), and Tropic of Capricorn (23½° S).' }
      ],
      distractors: [{ text: 'The Prime Meridian passes horizontally across India.', why: 'Tropic of Cancer (latitude) crosses India horizontally.' }]
    },
    {
      id: 'ss1_l2_q5', level: 2, tag: 'Conventional Symbols',
      question: 'Why do maps all over the world use standard "conventional symbols"?',
      hint: 'So anyone can read a map without guessing local drawings!',
      shape: { type: 'concept_chain', nodes: ['Standard Symbols', 'No Language Barrier', 'Anyone Reads Map!'] },
      steps: [
        { label: 'Space Limit', text: 'Maps cannot draw real-size bridges, post offices, or trees.' },
        { label: 'Universal Key', text: 'Agreed symbols (blue = water, dashed line = track) work across languages.' },
        { label: 'Final Answer', text: 'Conventional symbols pack clear info into small maps understood globally.' }
      ],
      distractors: [{ text: 'So each student invents secret codes no one else knows.', why: 'Shared symbols make maps universally readable.' }]
    },
    {
      id: 'ss1_l2_q6', level: 2, tag: 'India · Ujjayini Meridian',
      question: 'Which ancient Indian city served as India’s traditional prime meridian (0° madhya rekha)?',
      hint: 'Famous astronomy centre in Madhya Pradesh — starts with U!',
      shape: { type: 'vocab_card', word: 'Ujjayini (Ujjain)', meaning: 'Ancient Indian prime meridian' },
      steps: [
        { label: 'History', text: 'Centuries before Greenwich, Indian astronomers defined a central meridian.' },
        { label: 'City', text: 'It ran right through Ujjayini (modern Ujjain) in Madhya Pradesh.' },
        { label: 'Final Answer', text: 'Ujjayini (Ujjain) was ancient India’s prime meridian.' }
      ],
      distractors: [{ text: 'Greenwich was built by ancient Indian astronomers.', why: 'Ujjayini (Ujjain) was India’s ancient meridian.' }]
    },
    {
      id: 'ss1_l2_q7', level: 2, tag: 'North Arrow · Orientation',
      question: 'When a map shows an arrow labelled "N" pointing straight up, where are West and South?',
      hint: 'Top = N, Bottom = S, Right = E, Left = W!',
      shape: { type: 'hierarchy_tree', root: 'Top = North', children: ['Left = West', 'Bottom = South', 'Right = East'] },
      steps: [
        { label: 'Opposite', text: 'Directly opposite North (bottom) is South.' },
        { label: 'Sides', text: 'East is to the right; West is to the left.' },
        { label: 'Final Answer', text: 'South is at the bottom, West is on the left, East is on the right.' }
      ],
      distractors: [{ text: 'West is at the top and South is on the right.', why: 'With N up: S is down, E is right, W is left.' }]
    },
    {
      id: 'ss1_l2_q8', level: 2, tag: 'Thematic Map · Examples',
      question: 'What kind of map would you open to check India’s annual rainfall or railway network?',
      hint: 'Maps focusing on ONE specific topic!',
      shape: { type: 'vocab_card', word: 'Thematic Map', meaning: 'Focuses on one specific topic' },
      steps: [
        { label: 'Identify Need', text: 'Rainfall, population, crops, and railways are special themes.' },
        { label: 'Map Type', text: 'Maps presenting a single focused theme are called thematic maps.' },
        { label: 'Final Answer', text: 'Use a thematic map for rainfall, roads, forests, or railway data.' }
      ],
      distractors: [{ text: 'Only a blank white notebook page shows rainfall.', why: 'Thematic maps display specialised geographic data.' }]
    },
    {
      id: 'ss1_l2_q9', level: 2, tag: 'Latitude Climate Link',
      question: 'Why is a city near the Equator (0°) generally much hotter than a city near the Arctic Circle (66.5° N)?',
      hint: 'Direct vertical sunrays vs. slanted low sunrays!',
      shape: { type: 'compare_card', leftTitle: 'Equator (0°)', rightTitle: 'Near Poles (66.5°+)', left: 'Direct hot rays', right: 'Slanted cool rays' },
      steps: [
        { label: 'Equator', text: 'Receives concentrated direct sunlight almost all year.' },
        { label: 'High Latitude', text: 'Sunlight hits at a steep slant, spreading energy over a wider cool area.' },
        { label: 'Final Answer', text: 'Higher latitude means more slanted sunrays and cooler climate.' }
      ],
      distractors: [{ text: 'The Poles are closer to the Sun than the Equator.', why: 'Angle of sunlight (not distance) causes heat differences.' }]
    },
    {
      id: 'ss1_l2_q10', level: 2, tag: 'International Date Line',
      question: 'What happens to the calendar date when a ship crosses the 180° International Date Line?',
      hint: 'It jumps forward or backward by one full day!',
      shape: { type: 'concept_chain', nodes: ['180° Longitude', 'International Date Line', 'Date Shifts by 1 Day'] },
      steps: [
        { label: 'Location', text: 'Opposite the Prime Meridian (0°) sits 180° longitude in the Pacific Ocean.' },
        { label: 'Rule', text: 'Crossing East→West adds a day; West→East repeats a day.' },
        { label: 'Final Answer', text: 'Crossing the International Date Line shifts the calendar date by one full day.' }
      ],
      distractors: [{ text: 'The clock stops completely for a week.', why: 'It cleanly aligns world calendar dates by ±1 day.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 'ss1_l3_q1', level: 3, tag: 'Time Problem · London to India',
      question: 'A cricket match starts in London (0° GMT) at 10:00 a.m. What time is it in Delhi (IST = GMT + 5:30)?',
      hint: 'Add 5 hours 30 minutes to 10:00 a.m.!',
      shape: { type: 'number_box', top: '10:00 + 5:30 = 3:30 p.m.', bottom: 'IST is ahead of GMT' },
      steps: [
        { label: 'Offset', text: 'IST is 5 hours 30 minutes AHEAD of GMT.' },
        { label: 'Add', text: '10:00 a.m. + 5 hrs = 3:00 p.m.; + 30 min = 3:30 p.m.' },
        { label: 'Final Answer', text: 'The match starts at 3:30 p.m. IST in Delhi.' }
      ],
      distractors: [{ text: '4:30 a.m. IST.', why: 'India is east of London, so ADD 5:30 instead of subtracting.' }]
    },
    {
      id: 'ss1_l3_q2', level: 3, tag: 'Time Problem · 30° E',
      question: 'If it is 12:00 noon at Greenwich (0°), what is the local time at 30° E longitude?',
      hint: '30° × 4 min = 120 min = 2 hrs AHEAD.',
      shape: { type: 'number_box', top: '30° ÷ 15° = +2 hrs', bottom: '12:00 → 2:00 p.m.' },
      steps: [
        { label: 'Find Hours', text: '30° ÷ 15° per hour = 2 hours.' },
        { label: 'Direction', text: 'East means AHEAD → add 2 hours.' },
        { label: 'Final Answer', text: 'Local time at 30° E is 2:00 p.m.' }
      ],
      distractors: [{ text: '10:00 a.m.', why: 'East is ahead (+2 hrs), West is behind (−2 hrs).' }]
    },
    {
      id: 'ss1_l3_q3', level: 3, tag: 'Why One Time Zone for India?',
      question: 'Gujarat and Arunachal Pradesh are ~30° apart (~2 hrs sunrise gap). Why does India still use ONE standard time (IST)?',
      hint: 'Trains, flights, exams, and broadcasts run smoothly on one shared clock!',
      shape: { type: 'concept_chain', nodes: ['~2 hr Sunrise Gap', 'Pick Central 82½° E', 'Smooth Trains & Calls'] },
      steps: [
        { label: 'Challenge', text: 'Different local times across states would confuse railways, flights, and TV.' },
        { label: 'Solution', text: 'India picked a central meridian (82½° E) as one uniform IST.' },
        { label: 'Final Answer', text: 'A single IST prevents scheduling chaos across transport, banks, and schools nationwide.' }
      ],
      distractors: [{ text: 'Because the Sun rises at the exact same minute in Gujarat and Assam.', why: 'Sunrise is ~2 hrs earlier in Arunachal Pradesh than Gujarat.' }]
    },
    {
      id: 'ss1_l3_q4', level: 3, tag: 'Map Scale · Reverse',
      question: 'Two cities are 45 km apart. On a map with scale 1 cm = 15 km, how far apart are they on paper?',
      hint: 'Divide real distance by 15 km/cm.',
      shape: { type: 'number_box', top: '45 ÷ 15 = 3 cm', bottom: 'Scale: 1 cm = 15 km' },
      steps: [
        { label: 'Formula', text: 'Map distance = Real distance ÷ Scale.' },
        { label: 'Calculate', text: '45 ÷ 15 = 3 cm.' },
        { label: 'Final Answer', text: 'They appear 3 cm apart on the map.' }
      ],
      distractors: [{ text: '45 × 15 = 675 cm.', why: 'Map distances shrink down, so divide!' }]
    },
    {
      id: 'ss1_l3_q5', level: 3, tag: 'Hemisphere Check',
      question: 'A city lies at 28.6° N, 77.2° E (Delhi). Which two hemispheres is it inside?',
      hint: 'N = Northern; E = Eastern.',
      shape: { type: 'compare_card', leftTitle: '28.6° N', rightTitle: '77.2° E', left: 'Northern Hemisphere', right: 'Eastern Hemisphere' },
      steps: [
        { label: 'Latitude', text: '28.6° N → North of Equator → Northern Hemisphere.' },
        { label: 'Longitude', text: '77.2° E → East of Prime Meridian → Eastern Hemisphere.' },
        { label: 'Final Answer', text: 'Delhi lies in the Northern and Eastern Hemispheres.' }
      ],
      distractors: [{ text: 'Southern and Western Hemispheres.', why: 'N and E explicitly place it in North-Eastern hemispheres.' }]
    },
    {
      id: 'ss1_l3_q6', level: 3, tag: 'Globe Limitation',
      question: 'Why do pilots and drivers prefer maps (or digital maps) over globes during daily navigation?',
      hint: 'Zoom level, street detail, portability, and flat printing!',
      shape: { type: 'concept_chain', nodes: ['Need Street Detail', 'Maps Zoom Tight', 'Globe Too Small/Bulky'] },
      steps: [
        { label: 'Globe Limit', text: 'A classroom globe cannot show street names, tiny lanes, or turn-by-turn routes.' },
        { label: 'Map Advantage', text: 'Large-scale maps zoom deeply into single neighbourhoods clearly.' },
        { label: 'Final Answer', text: 'Maps are portable and show fine local detail impossible to fit on a small globe.' }
      ],
      distractors: [{ text: 'Globes show Earth’s wrong shape.', why: 'Globes show Earth’s true spherical shape accurately, just with less local detail.' }]
    },
    {
      id: 'ss1_l3_q7', level: 3, tag: 'Large vs Small Scale',
      question: 'Compare a large-scale map (your school colony) vs. a small-scale map (whole world).',
      hint: 'Small area = large detail; huge area = less detail.',
      shape: { type: 'compare_card', leftTitle: 'Large-Scale', rightTitle: 'Small-Scale', left: 'Colony · High detail', right: 'World · Broad view' },
      steps: [
        { label: 'Large-Scale', text: 'Shows a small area (village/colony) with lots of detail (e.g., 1 cm = 100 m).' },
        { label: 'Small-Scale', text: 'Shows a huge area (continent/world) with fewer details (e.g., 1 cm = 500 km).' },
        { label: 'Final Answer', text: 'Large-scale maps cover small areas in rich detail; small-scale maps show wide regions.' }
      ],
      distractors: [{ text: 'A world map shows every house door clearly.', why: 'World maps are small-scale and omit tiny local details.' }]
    },
    {
      id: 'ss1_l3_q8', level: 3, tag: 'Why Longitude Has No Polar Limit',
      question: 'Latitudes stop at 90° (N/S), while longitudes go up to 180° (E/W). Why?',
      hint: 'Pole-to-pole span = quarter turn (90°); around the circle each way = half turn (180°)!',
      shape: { type: 'compare_card', leftTitle: 'Latitude (0–90°)', rightTitle: 'Longitude (0–180°)', left: 'Equator to Pole (¼)', right: 'Half circle E / W' },
      steps: [
        { label: 'Latitude', text: 'Measured from Equator (0°) up to North Pole (90° N) or down to South Pole (90° S).' },
        { label: 'Longitude', text: 'Measured around the full 360° circle: 180° East and 180° West.' },
        { label: 'Final Answer', text: 'Quarter-circle from Equator to Pole = 90°; half-circle E or W = 180°.' }
      ],
      distractors: [{ text: 'Because there are 90 countries in the North.', why: 'It is pure geometry on a 360° sphere.' }]
    },
    {
      id: 'ss1_l3_q9', level: 3, tag: 'Time Problem · West Side',
      question: 'If it is 12:00 noon at Greenwich (0°), what is the local time at 45° W?',
      hint: '45 ÷ 15 = 3 hours; West means BEHIND!',
      shape: { type: 'number_box', top: '12:00 − 3:00 = 9:00 a.m.', bottom: 'West = Subtract time' },
      steps: [
        { label: 'Hours', text: '45° ÷ 15° = 3 hours.' },
        { label: 'Direction', text: 'West of Greenwich → subtract 3 hours.' },
        { label: 'Final Answer', text: 'Local time at 45° W is 9:00 a.m.' }
      ],
      distractors: [{ text: '3:00 p.m.', why: '3:00 p.m. would be 45° E (east), not 45° W (west).' }]
    },
    {
      id: 'ss1_l3_q10', level: 3, tag: 'Synthesis · Map Reading',
      question: 'List the 4-step checklist to read ANY unfamiliar map in an exam quickly.',
      hint: 'Title → North Arrow → Scale → Symbol Legend!',
      shape: { type: 'hierarchy_tree', root: 'Map Checklist', children: ['Title & Type', 'North + Scale', 'Legend Key'] },
      steps: [
        { label: 'Step 1', text: 'Read the title to know if it is political, physical, or thematic.' },
        { label: 'Step 2', text: 'Check the North arrow and scale ratio.' },
        { label: 'Step 3', text: 'Read the legend/key to decode colours and symbols accurately.' },
        { label: 'Final Answer', text: 'Title → Direction (N) → Scale → Legend symbols.' }
      ],
      distractors: [{ text: 'Guess everything without looking at the legend.', why: 'The legend defines every colour and symbol on the map.' }]
    }
  ]
};
