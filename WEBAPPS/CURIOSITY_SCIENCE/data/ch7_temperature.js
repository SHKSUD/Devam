window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['7'] = {
  title: 'Step-by-Step Science · Ch 7 Temperature & Measurement',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's7_l1_q1', level: 1, tag: 'Definition · Temperature',
      question: 'What does "temperature" measure?',
      hint: 'A reliable measure of how hot or cold something is.',
      shape: { type: 'vocab_card', word: 'Temperature', meaning: 'Degree of hotness or coldness' },
      steps: [
        { label: 'Core Idea', text: 'Our sense of touch can be fooled by warm and cold water.' },
        { label: 'Define', text: 'Temperature is the reliable measure of hotness or coldness of a body.' },
        { label: 'Final Answer', text: 'Temperature measures how hot or cold an object is accurately.' }
      ],
      distractors: [{ text: 'Temperature measures the weight of an object in kilograms.', why: 'Weight/mass uses kg; temperature uses °C, °F, or K.' }]
    },
    {
      id: 's7_l1_q2', level: 1, tag: 'Tool · Thermometer',
      question: 'What device is used to measure temperature accurately?',
      hint: 'Thermo = heat, meter = measure.',
      shape: { type: 'vocab_card', word: 'Thermometer', meaning: 'Measures temperature' },
      steps: [
        { label: 'Word Break', text: '"Thermo" means heat; "meter" means measuring device.' },
        { label: 'Name Tool', text: 'A thermometer measures body, water, or room temperature.' },
        { label: 'Final Answer', text: 'A thermometer is used to measure temperature accurately.' }
      ],
      distractors: [{ text: 'A magnetic compass measures fever.', why: 'Compasses show direction; thermometers measure temperature.' }]
    },
    {
      id: 's7_l1_q3', level: 1, tag: 'Scale · Celsius',
      question: 'What is the most common temperature scale used in India and science labs?',
      hint: 'Written as °C.',
      shape: { type: 'number_box', top: '°C (Celsius)', bottom: '0 °C ice · 100 °C boil' },
      steps: [
        { label: 'Symbol', text: 'It is written as degree Celsius (°C).' },
        { label: 'Benchmarks', text: 'Pure water freezes at 0 °C and boils at 100 °C.' },
        { label: 'Final Answer', text: 'The Celsius scale (°C) is used across India and science labs.' }
      ],
      distractors: [{ text: 'Metre scale (m) measures water temperature.', why: 'Metres measure length, not temperature.' }]
    },
    {
      id: 's7_l1_q4', level: 1, tag: 'SI Unit · Kelvin',
      question: 'What is the official SI unit of temperature?',
      hint: 'Starts with K — no degree symbol!',
      shape: { type: 'vocab_card', word: 'Kelvin (K)', meaning: 'SI unit of temperature' },
      steps: [
        { label: 'Recall SI', text: 'Scientists use °C daily, °F in some clinics, and K as the SI unit.' },
        { label: 'Notation', text: 'Written simply as K (never °K).' },
        { label: 'Final Answer', text: 'The SI unit of temperature is the Kelvin (K).' }
      ],
      distractors: [{ text: 'The SI unit of temperature is Fahrenheit.', why: 'Kelvin (K) is the official SI unit.' }]
    },
    {
      id: 's7_l1_q5', level: 1, tag: 'Human Body · Normal',
      question: 'What is the normal healthy human body temperature in °C and °F?',
      hint: '37.0 °C or 98.6 °F.',
      shape: { type: 'compare_card', leftTitle: 'Celsius', rightTitle: 'Fahrenheit', left: '37.0 °C', right: '98.6 °F' },
      steps: [
        { label: 'Celsius', text: 'Normal human body temperature is 37.0 °C.' },
        { label: 'Fahrenheit', text: 'On the Fahrenheit scale, it equals 98.6 °F.' },
        { label: 'Final Answer', text: 'Normal body temperature is 37.0 °C (98.6 °F).' }
      ],
      distractors: [{ text: 'Normal body temperature is 100 °C.', why: '100 °C is boiling water — fatal to humans!' }]
    },
    {
      id: 's7_l1_q6', level: 1, tag: 'Clinical Range',
      question: 'What is the typical range of a clinical thermometer in °C?',
      hint: 'Human body stays just below or above 37 °C!',
      shape: { type: 'number_box', top: '35 °C to 42 °C', bottom: 'Clinical thermometer' },
      steps: [
        { label: 'Reason', text: 'Human body temperature rarely drops below 35 °C or rises above 42 °C.' },
        { label: 'Range', text: 'Clinical thermometers span 35 °C to 42 °C.' },
        { label: 'Final Answer', text: 'A clinical thermometer measures from 35 °C to 42 °C.' }
      ],
      distractors: [{ text: '0 °C to 100 °C is the clinical fever range.', why: 'That is the laboratory thermometer range, not clinical.' }]
    },
    {
      id: 's7_l1_q7', level: 1, tag: 'Lab Range',
      question: 'What is the typical temperature range of a laboratory thermometer?',
      hint: 'From below freezing (−10 °C) up to 110 °C!',
      shape: { type: 'number_box', top: '−10 °C to 110 °C', bottom: 'Laboratory thermometer' },
      steps: [
        { label: 'Purpose', text: 'Lab thermometers measure icy water, room air, and boiling liquids.' },
        { label: 'Range', text: 'Typically marked from −10 °C to 110 °C.' },
        { label: 'Final Answer', text: 'A laboratory thermometer usually ranges from −10 °C to 110 °C.' }
      ],
      distractors: [{ text: '35 °C to 42 °C only.', why: 'That narrow range is for clinical fever checks.' }]
    },
    {
      id: 's7_l1_q8', level: 1, tag: 'Water · Freezing & Boiling',
      question: 'At what temperatures (°C) does pure water freeze and boil?',
      hint: '0 and 100!',
      shape: { type: 'compare_card', leftTitle: 'Freezing Point', rightTitle: 'Boiling Point', left: '0 °C (ice)', right: '100 °C (steam)' },
      steps: [
        { label: 'Freezing', text: 'Pure water turns to ice at 0 °C.' },
        { label: 'Boiling', text: 'Pure water boils into steam at 100 °C (sea level).' },
        { label: 'Final Answer', text: 'Water freezes at 0 °C and boils at 100 °C.' }
      ],
      distractors: [{ text: 'Water freezes at 37 °C and boils at 42 °C.', why: '37–42 °C is human body temperature.' }]
    },
    {
      id: 's7_l1_q9', level: 1, tag: 'Digital vs Mercury',
      question: 'Why are digital clinical thermometers preferred over old mercury thermometers?',
      hint: 'Mercury is a toxic liquid metal if the glass breaks!',
      shape: { type: 'compare_card', leftTitle: 'Digital', rightTitle: 'Mercury Glass', left: 'Safe & easy read', right: 'Toxic if broken' },
      steps: [
        { label: 'Safety', text: 'Mercury is toxic and hard to clean up if a glass bulb breaks.' },
        { label: 'Ease', text: 'Digital thermometers are safer, faster, and show clear numbers.' },
        { label: 'Final Answer', text: 'Digital thermometers avoid toxic mercury and are easier and safer to read.' }
      ],
      distractors: [{ text: 'Mercury is safe to drink like water.', why: 'Mercury is highly toxic.' }]
    },
    {
      id: 's7_l1_q10', level: 1, tag: 'Weather · Air Temp',
      question: 'What kind of thermometer tells us the daily maximum and minimum air temperature?',
      hint: 'Used by weather stations to report day and night highs/lows.',
      shape: { type: 'vocab_card', word: 'Room / Air Temp', meaning: 'Tracks daily max & min' },
      steps: [
        { label: 'Need', text: 'Weather reports record the hottest and coolest moments of a day.' },
        { label: 'Tool', text: 'A maximum–minimum (room/air) thermometer tracks both extremes.' },
        { label: 'Final Answer', text: 'Air temperature is recorded with a maximum–minimum (or room) thermometer.' }
      ],
      distractors: [{ text: 'A clinical mouth thermometer hung on a tree.', why: 'Clinical thermometers only read 35–42 °C.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's7_l2_q1', level: 2, tag: 'Three Bowls Activity',
      question: 'Dip one hand in warm water and one in cold, then put both in lukewarm water. What happens?',
      hint: 'The SAME lukewarm water feels cool to one hand and warm to the other!',
      shape: { type: 'compare_card', leftTitle: 'From Warm Water', rightTitle: 'From Cold Water', left: 'Feels COOL', right: 'Feels WARM' },
      steps: [
        { label: 'Warm Hand', text: 'Going from warm → lukewarm feels COOL.' },
        { label: 'Cold Hand', text: 'Going from cold → lukewarm feels WARM.' },
        { label: 'Lesson', text: 'Touch is relative, NOT reliable — use a thermometer!' },
        { label: 'Final Answer', text: 'Same water feels different to each hand, proving touch cannot reliably measure temperature.' }
      ],
      distractors: [{ text: 'Both hands always report the exact same °C number.', why: 'Skin senses relative change, not exact temperature.' }]
    },
    {
      id: 's7_l2_q2', level: 2, tag: 'Lab Rule · Read While In',
      question: 'Why must a laboratory thermometer be read WHILE its bulb is still inside the liquid?',
      hint: 'As soon as you lift it out, air cools/warms the bulb and the level moves!',
      shape: { type: 'concept_chain', nodes: ['Lift Out of Liquid', 'Air Changes Bulb Temp', 'Reading Drops Fast!'] },
      steps: [
        { label: 'Design', text: 'Lab thermometers have NO kink to hold the liquid column steady.' },
        { label: 'Consequence', text: 'Taking it out causes the reading to shift immediately toward room temperature.' },
        { label: 'Final Answer', text: 'Read a lab thermometer while immersed in the liquid so the reading stays accurate.' }
      ],
      distractors: [{ text: 'Wait 10 minutes outside the beaker before reading.', why: 'By then it reads room temperature, not the liquid.' }]
    },
    {
      id: 's7_l2_q3', level: 2, tag: 'Safety · No Boiling Water',
      question: 'What happens if you dip a clinical thermometer (35–42 °C) into boiling water (100 °C)?',
      hint: 'The liquid expands way past 42 °C and breaks the glass!',
      shape: { type: 'concept_chain', nodes: ['100 °C Boiling Water', 'Far Above 42 °C Max', 'Glass Tube Bursts!'] },
      steps: [
        { label: 'Compare', text: 'Boiling water is 100 °C, well above a clinical thermometer’s 42 °C limit.' },
        { label: 'Result', text: 'Over-expansion of the liquid can crack or burst the thermometer.' },
        { label: 'Final Answer', text: 'Never put a clinical thermometer in boiling water — it can break from excess expansion.' }
      ],
      distractors: [{ text: 'It automatically switches to a lab thermometer.', why: 'Clinical thermometers are unsafe above 42 °C.' }]
    },
    {
      id: 's7_l2_q4', level: 2, tag: 'Reading Scale · Least Count',
      question: 'If 1 °C on a lab thermometer is divided into 10 equal small marks, what is 1 small mark worth?',
      hint: '1 ÷ 10 = 0.1 °C.',
      shape: { type: 'number_box', top: '1 ÷ 10 = 0.1 °C', bottom: 'Least count' },
      steps: [
        { label: 'Count Divisions', text: '1 °C interval split into 10 equal small divisions.' },
        { label: 'Divide', text: '1 ÷ 10 = 0.1 °C per small division.' },
        { label: 'Final Answer', text: 'Each small mark represents 0.1 °C.' }
      ],
      distractors: [{ text: 'Each small mark represents 10 °C.', why: 'Dividing 1 °C into 10 parts gives 0.1 °C, not 10 °C.' }]
    },
    {
      id: 's7_l2_q5', level: 2, tag: 'Kelvin Conversion',
      question: 'Convert 27 °C into Kelvin (K) using K = °C + 273.',
      hint: '27 + 273 = 300 K.',
      shape: { type: 'number_box', top: '27 + 273 = ?', bottom: 'K = °C + 273' },
      steps: [
        { label: 'Formula', text: 'K = °C + 273' },
        { label: 'Substitute', text: 'K = 27 + 273 = 300' },
        { label: 'Final Answer', text: '27 °C = 300 K' }
      ],
      distractors: [{ text: '27 °C = 246 K', why: 'Add 273 (do not subtract) to convert °C to K.' }]
    },
    {
      id: 's7_l2_q6', level: 2, tag: 'Boiling Water · Lab Setup',
      question: 'Where should the bulb of a lab thermometer sit when measuring water temperature?',
      hint: 'Surrounded by water — NOT touching the bottom or walls of the beaker!',
      shape: { type: 'concept_chain', nodes: ['Hold Upright', 'Surrounded by Water', 'No Wall/Bottom Touch'] },
      steps: [
        { label: 'Position', text: 'Hold the thermometer vertically with the bulb fully submerged.' },
        { label: 'Avoid', text: 'Keep it off the hot glass bottom or sides of the container.' },
        { label: 'Final Answer', text: 'Keep it upright with the bulb surrounded only by water, not touching beaker walls.' }
      ],
      distractors: [{ text: 'Press the bulb tightly against the gas flame.', why: 'That reads the beaker/flame heat and risks breaking the glass.' }]
    },
    {
      id: 's7_l2_q7', level: 2, tag: 'Clinical Hygiene',
      question: 'State two hygiene steps before and after using a digital clinical thermometer.',
      hint: 'Clean with soap/water/antiseptic and dry before placing under the tongue.',
      shape: { type: 'hierarchy_tree', root: 'Thermometer Care', children: ['Wash Tip First', 'Dry Gently', 'Wash After Use'] },
      steps: [
        { label: 'Before', text: 'Wash the tip with clean water and mild soap/antiseptic, then dry.' },
        { label: 'After', text: 'Clean the tip again before storing in its protective case.' },
        { label: 'Final Answer', text: 'Wash and dry the thermometer tip both before and after every use.' }
      ],
      distractors: [{ text: 'Never wash a thermometer so germs stay on it.', why: 'Sharing an unwashed thermometer spreads infection.' }]
    },
    {
      id: 's7_l2_q8', level: 2, tag: 'Fever Check · Reasoning',
      question: 'A child’s digital thermometer reads 38.8 °C. Does the child have a fever? By how many °C above normal?',
      hint: 'Normal = 37.0 °C. Subtract!',
      shape: { type: 'number_box', top: '38.8 − 37.0 = ?', bottom: 'Normal = 37.0 °C' },
      steps: [
        { label: 'Compare', text: '38.8 °C is higher than normal body temperature (37.0 °C).' },
        { label: 'Difference', text: '38.8 − 37.0 = 1.8 °C above normal.' },
        { label: 'Final Answer', text: 'Yes — fever of 1.8 °C above normal.' }
      ],
      distractors: [{ text: 'No fever, because 38.8 °C is below 42 °C.', why: '42 °C is the maximum thermometer scale, not normal temperature!' }]
    },
    {
      id: 's7_l2_q9', level: 2, tag: 'Temperature Variation',
      question: 'Does a healthy person’s body temperature stay EXACTLY 37.0 °C all day?',
      hint: 'It fluctuates slightly with time of day, activity, and age!',
      shape: { type: 'concept_chain', nodes: ['Morning: Slightly Lower', 'Activity: Slightly Higher', 'Around 37.0 °C'] },
      steps: [
        { label: 'Fact', text: '37.0 °C is an average across healthy people.' },
        { label: 'Variation', text: 'Normal temperature shifts slightly (~36.5 °C to 37.5 °C) during the day.' },
        { label: 'Final Answer', text: 'No, it varies slightly around 37.0 °C depending on age, time, and activity.' }
      ],
      distractors: [{ text: 'Even a 0.1 °C shift means emergency fever.', why: 'Small daily variations around 37 °C are completely normal.' }]
    },
    {
      id: 's7_l2_q10', level: 2, tag: 'Data Reading · Weather',
      question: 'Delhi recorded 12 °C at 5 a.m. and 29 °C at 2 p.m. Find the daily temperature range.',
      hint: 'Range = Maximum − Minimum.',
      shape: { type: 'number_box', top: '29 − 12 = ?', bottom: 'Max − Min' },
      steps: [
        { label: 'Read', text: 'Max = 29 °C · Min = 12 °C.' },
        { label: 'Subtract', text: '29 − 12 = 17 °C.' },
        { label: 'Final Answer', text: 'Daily temperature range = 17 °C.' }
      ],
      distractors: [{ text: '29 + 12 = 41 °C', why: 'Range is the difference (Max − Min), not the sum.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's7_l3_q1', level: 3, tag: 'Kelvin · Benchmarks',
      question: 'Convert the freezing point (0 °C) and boiling point (100 °C) of water into Kelvin.',
      hint: 'Add 273 to both numbers!',
      shape: { type: 'compare_card', leftTitle: 'Freezing (0 °C)', rightTitle: 'Boiling (100 °C)', left: '273 K', right: '373 K' },
      steps: [
        { label: 'Freezing', text: '0 + 273 = 273 K' },
        { label: 'Boiling', text: '100 + 273 = 373 K' },
        { label: 'Final Answer', text: 'Water freezes at 273 K and boils at 373 K.' }
      ],
      distractors: [{ text: '0 K and 100 K.', why: '0 K is absolute zero (−273 °C), not water’s freezing point!' }]
    },
    {
      id: 's7_l3_q2', level: 3, tag: 'Kink Design · Comparison',
      question: 'Compare the clinical thermometer and lab thermometer on 3 features: range, kink, and reading time.',
      hint: 'Clinical holds the reading; lab changes live.',
      shape: { type: 'compare_card', leftTitle: 'Clinical', rightTitle: 'Laboratory', left: '35–42 °C · read out', right: '−10–110 °C · read in' },
      steps: [
        { label: 'Range', text: 'Clinical: 35–42 °C · Lab: −10 to 110 °C.' },
        { label: 'Kink / Hold', text: 'Clinical keeps the reading steady; Lab has no kink and shifts immediately.' },
        { label: 'Reading', text: 'Clinical is read after removing; Lab is read while immersed.' },
        { label: 'Final Answer', text: 'Clinical (35–42 °C, holds reading, read out) vs Lab (−10–110 °C, live reading, read in).' }
      ],
      distractors: [{ text: 'Both have identical ranges and identical designs.', why: 'They are built for very different temperature ranges and tasks.' }]
    },
    {
      id: 's7_l3_q3', level: 3, tag: 'Zero Shift · Ice Melting',
      question: 'While ice melts into water in a beaker, what happens to the thermometer reading until all ice melts?',
      hint: 'Heat goes into melting the ice — temperature pauses!',
      shape: { type: 'concept_chain', nodes: ['Ice + Water Mix', 'Heat Melts Ice', 'Stays Steady at 0 °C'] },
      steps: [
        { label: 'Observe', text: 'Even while gaining room heat, the ice–water mix holds steady.' },
        { label: 'Reason', text: 'The absorbed heat breaks the solid ice into liquid instead of raising temperature.' },
        { label: 'Final Answer', text: 'The temperature stays steady at 0 °C until all the ice has melted.' }
      ],
      distractors: [{ text: 'It jumps straight to 50 °C while ice is still inside.', why: 'During a phase change, temperature stays constant at 0 °C.' }]
    },
    {
      id: 's7_l3_q4', level: 3, tag: 'Negative Reading · Subzero',
      question: 'Leh drops from 3 °C at noon to −7 °C at midnight. By how many °C did the temperature fall?',
      hint: 'Count on a number line from +3 down to −7!',
      shape: { type: 'number_line', min: -8, max: 4, start: 3, move: -10 },
      steps: [
        { label: 'Noon to Zero', text: 'From 3 °C down to 0 °C is a drop of 3 °C.' },
        { label: 'Zero to −7', text: 'From 0 °C down to −7 °C is another 7 °C.' },
        { label: 'Total Drop', text: '3 + 7 = 10 °C fall.' },
        { label: 'Final Answer', text: 'The temperature fell by 10 °C.' }
      ],
      distractors: [{ text: '7 − 3 = 4 °C drop.', why: 'Watch the minus sign: 3 − (−7) = 10 °C!' }]
    },
    {
      id: 's7_l3_q5', level: 3, tag: 'Liquid Choice · Lab',
      question: 'Why do thermometers use alcohol or mercury instead of plain water?',
      hint: 'Water freezes at 0 °C and sticks to glass walls!',
      shape: { type: 'concept_chain', nodes: ['Water Freezes at 0 °C', 'Sticks to Glass', 'Alcohol / Mercury Better'] },
      steps: [
        { label: 'Water Flaw', text: 'Water freezes at 0 °C, boils at 100 °C, and wets glass unevenly.' },
        { label: 'Better Liquid', text: 'Coloured alcohol stays liquid below 0 °C and expands uniformly.' },
        { label: 'Final Answer', text: 'Water freezes too easily and expands unevenly; coloured alcohol works across wide ranges.' }
      ],
      distractors: [{ text: 'Water is completely invisible so it works best.', why: 'Thermometer liquids must be visible, non-freezing, and expand steadily.' }]
    },
    {
      id: 's7_l3_q6', level: 3, tag: 'Least Count · 2-°C Gap',
      question: 'Between 20 °C and 30 °C there are 5 equal big gaps, so each mark is worth how many °C?',
      hint: 'Difference ÷ number of gaps = (30 − 20) ÷ 5.',
      shape: { type: 'number_box', top: '10 ÷ 5 = 2 °C', bottom: 'Span ÷ divisions' },
      steps: [
        { label: 'Span', text: '30 − 20 = 10 °C total span.' },
        { label: 'Divide', text: '10 ÷ 5 = 2 °C per mark.' },
        { label: 'Final Answer', text: 'Each mark equals 2 °C.' }
      ],
      distractors: [{ text: 'Each mark equals 0.5 °C.', why: '5 gaps across 10 °C = 2 °C each.' }]
    },
    {
      id: 's7_l3_q7', level: 3, tag: 'Fahrenheit Reference',
      question: 'If a doctor says a child has a temperature of 101 °F, compare it to normal 98.6 °F.',
      hint: 'Subtract 98.6 from 101.0.',
      shape: { type: 'number_box', top: '101.0 − 98.6 = ?', bottom: 'Normal = 98.6 °F' },
      steps: [
        { label: 'Compare', text: '101.0 °F > 98.6 °F → fever present.' },
        { label: 'Subtract', text: '101.0 − 98.6 = 2.4 °F above normal.' },
        { label: 'Final Answer', text: 'The child has a fever 2.4 °F above normal.' }
      ],
      distractors: [{ text: 'Normal temperature is 105 °F.', why: 'Normal human body temperature is 98.6 °F (37 °C).' }]
    },
    {
      id: 's7_l3_q8', level: 3, tag: 'Heat Transfer · Equilibrium',
      question: 'A hot steel spoon (70 °C) is dropped into cold water (20 °C). What happens to both temperatures?',
      hint: 'Heat flows from hot → cold until both match!',
      shape: { type: 'compare_card', leftTitle: 'Hot Spoon (70 °C)', rightTitle: 'Cold Water (20 °C)', left: 'Cools down', right: 'Warms up → Equal' },
      steps: [
        { label: 'Direction', text: 'Heat always flows from the hotter object to the cooler one.' },
        { label: 'End State', text: 'Spoon cools and water warms until both reach the SAME temperature.' },
        { label: 'Final Answer', text: 'Spoon cools down and water warms up until both share one equal temperature.' }
      ],
      distractors: [{ text: 'The spoon gets hotter while water freezes.', why: 'Heat naturally flows from hotter to cooler objects.' }]
    },
    {
      id: 's7_l3_q9', level: 3, tag: 'Boiling · Steady Temp',
      question: 'As water continues boiling briskly in an open kettle, why does the thermometer stay stuck at 100 °C?',
      hint: 'Added heat turns liquid water into steam instead of raising °C.',
      shape: { type: 'concept_chain', nodes: ['Water at 100 °C', 'Added Heat → Steam', 'Temp Stays 100 °C'] },
      steps: [
        { label: 'Observation', text: 'Boiling bubbles vigorously, yet temperature reads 100 °C.' },
        { label: 'Explain', text: 'Heat energy converts liquid water into water vapour (steam).' },
        { label: 'Final Answer', text: 'Energy goes into changing state (liquid → steam), so temperature stays 100 °C.' }
      ],
      distractors: [{ text: 'The thermometer stops working at 100 °C.', why: 'Lab thermometers read up to 110 °C; boiling keeps water steady at 100 °C.' }]
    },
    {
      id: 's7_l3_q10', level: 3, tag: 'Synthesis · Weather Graph',
      question: 'Explain why desert regions have hot afternoons and chilly nights compared to coastal cities.',
      hint: 'Sand heats and cools quickly; ocean water holds heat steadily!',
      shape: { type: 'compare_card', leftTitle: 'Desert (Sand)', rightTitle: 'Coast (Ocean)', left: 'Big day/night swing', right: 'Mild steady temp' },
      steps: [
        { label: 'Sand', text: 'Dry sand heats fast in sun and loses heat rapidly at night.' },
        { label: 'Sea', text: 'Ocean water warms and cools slowly, moderating coastal air.' },
        { label: 'Final Answer', text: 'Deserts show wide day–night temperature swings; seas keep coasts milder.' }
      ],
      distractors: [{ text: 'Oceans freeze every afternoon.', why: 'Water changes temperature slowly, buffering coastal weather.' }]
    }
  ]
};
