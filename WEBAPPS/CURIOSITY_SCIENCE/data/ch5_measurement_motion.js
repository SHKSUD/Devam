window.DEVAM_WB_DATA = window.DEVAM_WB_DATA || {};
window.DEVAM_WB_DATA.SCIENCE = window.DEVAM_WB_DATA.SCIENCE || {};
window.DEVAM_WB_DATA.SCIENCE['5'] = {
  title: 'Step-by-Step Science · Ch 5 Measurement of Length & Motion',
  problems: [
    // LEVEL 1 · STARTER (10 Qs)
    {
      id: 's5_l1_q1', level: 1, tag: 'SI Unit · Length',
      question: 'What is the standard SI unit of length?',
      hint: 'Abbreviated simply as "m".',
      shape: { type: 'vocab_card', word: 'Metre (m)', meaning: 'SI standard unit of length' },
      steps: [
        { label: 'Recall SI', text: 'Every country uses one common standard unit for fair measurement.' },
        { label: 'Name Unit', text: 'For length, the SI unit is the metre (symbol: m).' },
        { label: 'Final Answer', text: 'The SI unit of length is the metre (m).' }
      ],
      distractors: [{ text: 'The SI unit of length is the handspan.', why: 'Handspans differ from person to person — non-standard.' }]
    },
    {
      id: 's5_l1_q2', level: 1, tag: 'Unit Ladder · m to cm',
      question: 'Convert 4 metres (m) into centimetres (cm).',
      hint: '1 m = 100 cm.',
      shape: { type: 'number_box', top: '4 m = ? cm', bottom: '1 m = 100 cm' },
      steps: [
        { label: 'Relation', text: '1 m = 100 cm' },
        { label: 'Multiply', text: '4 × 100 = 400' },
        { label: 'Final Answer', text: '4 m = 400 cm' }
      ],
      distractors: [{ text: '4 m = 40 cm', why: '1 m has 100 cm, not 10 cm.' }]
    },
    {
      id: 's5_l1_q3', level: 1, tag: 'Unit Ladder · cm to mm',
      question: 'Convert 7 cm into millimetres (mm).',
      hint: '1 cm = 10 mm.',
      shape: { type: 'number_box', top: '7 cm = ? mm', bottom: '1 cm = 10 mm' },
      steps: [
        { label: 'Relation', text: '1 cm = 10 mm' },
        { label: 'Multiply', text: '7 × 10 = 70' },
        { label: 'Final Answer', text: '7 cm = 70 mm' }
      ],
      distractors: [{ text: '7 cm = 700 mm', why: '1 cm is 10 mm (1 m = 1000 mm).' }]
    },
    {
      id: 's5_l1_q4', level: 1, tag: 'Unit Ladder · km to m',
      question: 'Convert 3 kilometres (km) into metres (m).',
      hint: 'Kilo means 1,000!',
      shape: { type: 'number_box', top: '3 km = ? m', bottom: '1 km = 1000 m' },
      steps: [
        { label: 'Relation', text: '1 km = 1,000 m' },
        { label: 'Multiply', text: '3 × 1,000 = 3,000' },
        { label: 'Final Answer', text: '3 km = 3,000 m' }
      ],
      distractors: [{ text: '3 km = 300 m', why: '1 km equals 1,000 m, not 100 m.' }]
    },
    {
      id: 's5_l1_q5', level: 1, tag: 'Non-Standard Units',
      question: 'Why are handspan, cubit, and footstep unreliable for measuring cloth?',
      hint: 'Compare a child’s handspan with a tall adult’s handspan!',
      shape: { type: 'compare_card', leftTitle: 'Handspan', rightTitle: 'Metre Scale', left: 'Varies by person', right: 'Always fixed' },
      steps: [
        { label: 'Problem', text: 'Body parts vary in size from person to person.' },
        { label: 'Impact', text: 'Measurements won’t match, causing unfair trades and errors.' },
        { label: 'Final Answer', text: 'They vary between people, so we need fixed standard units like metres.' }
      ],
      distractors: [{ text: 'Because cloth shrinks when touched by fingers.', why: 'The body-part unit itself changes from person to person.' }]
    },
    {
      id: 's5_l1_q6', level: 1, tag: 'Motion · Linear',
      question: 'What kind of motion does a stone dropped straight down show?',
      hint: 'It moves along a straight path!',
      shape: { type: 'vocab_card', word: 'Linear Motion', meaning: 'Straight-line motion' },
      steps: [
        { label: 'Trace Path', text: 'A falling stone travels straight downward toward Earth.' },
        { label: 'Name Type', text: 'Motion along a straight line is called linear (rectilinear) motion.' },
        { label: 'Final Answer', text: 'A stone falling straight down shows linear motion.' }
      ],
      distractors: [{ text: 'It shows circular motion.', why: 'Circular motion follows a round path like a spinning fan blade.' }]
    },
    {
      id: 's5_l1_q7', level: 1, tag: 'Motion · Circular',
      question: 'Give two examples of circular motion.',
      hint: 'Think of clocks, ceiling fans, or giant wheels!',
      shape: { type: 'cycle_ring', stages: ['Top', 'Right', 'Bottom', 'Left'] },
      steps: [
        { label: 'Example 1', text: 'Tip of a clock’s minute hand moving around the dial.' },
        { label: 'Example 2', text: 'A blade of a ceiling fan or a stone whirled on a string.' },
        { label: 'Final Answer', text: 'Clock hands and ceiling fan blades show circular motion.' }
      ],
      distractors: [{ text: 'A march-past along a straight road.', why: 'Straight-line marching is linear motion.' }]
    },
    {
      id: 's5_l1_q8', level: 1, tag: 'Motion · Oscillatory',
      question: 'What type of motion does a playground swing show?',
      hint: 'Back and forth about the same middle point!',
      shape: { type: 'concept_chain', nodes: ['Swing Left', 'Middle Rest', 'Swing Right (Repeat)'] },
      steps: [
        { label: 'Observe Path', text: 'The swing moves to and fro repeatedly across its centre.' },
        { label: 'Name Type', text: 'To-and-fro motion about a fixed position is oscillatory motion.' },
        { label: 'Final Answer', text: 'A playground swing shows oscillatory motion (also periodic).' }
      ],
      distractors: [{ text: 'A swing moves only in one straight endless line.', why: 'It swings back and forth repeatedly.' }]
    },
    {
      id: 's5_l1_q9', level: 1, tag: 'Reference Point',
      question: 'When is an object said to be "in motion"?',
      hint: 'Check if its position changes compared to a fixed reference point.',
      shape: { type: 'concept_chain', nodes: ['Fixed Reference Point', 'Position Changes', 'Object is in Motion'] },
      steps: [
        { label: 'Pick Anchor', text: 'Choose a fixed nearby object (like a tree or pole).' },
        { label: 'Compare', text: 'If the distance/position changes with time, it is moving.' },
        { label: 'Final Answer', text: 'An object is in motion when its position changes with time relative to a reference point.' }
      ],
      distractors: [{ text: 'Whenever an object has bright colours.', why: 'Motion depends strictly on position change over time.' }]
    },
    {
      id: 's5_l1_q10', level: 1, tag: 'Tool Choice · Ruler vs Tape',
      question: 'Which tool is best to measure your chest size or a tree trunk?',
      hint: 'Can a stiff wooden ruler wrap cleanly around a curved trunk?',
      shape: { type: 'compare_card', leftTitle: 'Stiff Ruler', rightTitle: 'Measuring Tape', left: 'Flat straight edges', right: 'Curved round surfaces' },
      steps: [
        { label: 'Surface Shape', text: 'A tree trunk and chest are curved (circular).' },
        { label: 'Best Tool', text: 'A flexible measuring tape bends smoothly around curves.' },
        { label: 'Final Answer', text: 'Use a flexible measuring tape for curved surfaces.' }
      ],
      distractors: [{ text: 'Use a stiff steel ruler bent sharply.', why: 'Stiff rulers cannot wrap around curved objects accurately.' }]
    },
    // LEVEL 2 · BUILDER (10 Qs)
    {
      id: 's5_l2_q1', level: 2, tag: 'Broken Scale Math',
      question: 'A pencil starts at the 2.3 cm mark and ends at the 9.8 cm mark on a broken ruler. Find its true length.',
      hint: 'True length = Final reading − Starting reading.',
      shape: { type: 'number_box', top: '9.8 − 2.3 = ?', bottom: 'Subtract start mark' },
      steps: [
        { label: 'Read Marks', text: 'Start mark = 2.3 cm; End mark = 9.8 cm.' },
        { label: 'Subtract', text: '9.8 − 2.3 = 7.5' },
        { label: 'Final Answer', text: 'True length of pencil = 7.5 cm' }
      ],
      distractors: [{ text: 'Length = 9.8 cm', why: 'Always subtract the starting mark when not starting from 0!' }]
    },
    {
      id: 's5_l2_q2', level: 2, tag: 'Parallax Error',
      question: 'Where MUST your eye be placed when reading a scale mark to avoid parallax error?',
      hint: 'Directly vertically ABOVE the reading mark!',
      shape: { type: 'compare_card', leftTitle: 'Tilted Angle', rightTitle: 'Directly Above', left: 'Wrong (Parallax)', right: 'Exact Reading ✓' },
      steps: [
        { label: 'Error Cause', text: 'Looking sideways makes the mark appear shifted left or right.' },
        { label: 'Correct Rule', text: 'Keep your eye straight vertically above the mark being read.' },
        { label: 'Final Answer', text: 'Place your eye directly above the mark to eliminate parallax error.' }
      ],
      distractors: [{ text: 'Look from the far left corner of the table.', why: 'Angled viewing causes parallax error.' }]
    },
    {
      id: 's5_l2_q3', level: 2, tag: 'Curved Line Method',
      question: 'How can you measure the length of a curved wavy line using only a thread and a ruler?',
      hint: 'Trace the curve with the thread, mark the end, then straighten on a ruler!',
      shape: { type: 'concept_chain', nodes: ['1. Lay Thread on Curve', '2. Mark End Knot', '3. Measure Straight'] },
      steps: [
        { label: 'Trace', text: 'Place a knot at start and carefully press the thread along the curve.' },
        { label: 'Mark', text: 'Mark the point where the thread reaches the end of the curve.' },
        { label: 'Read', text: 'Stretch the thread straight along a metre scale to read the length.' },
        { label: 'Final Answer', text: 'Trace with a thread, mark the endpoints, then stretch straight along a ruler.' }
      ],
      distractors: [{ text: 'Guess the curve length by closing one eye.', why: 'The thread-and-ruler method gives an accurate measurement.' }]
    },
    {
      id: 's5_l2_q4', level: 2, tag: 'Dual Motion · Bicycle',
      question: 'A bicycle moves straight down a road. Name TWO different motions happening at the same time.',
      hint: 'Look at the whole bike AND look at its spinning wheels!',
      shape: { type: 'compare_card', leftTitle: 'Whole Bicycle', rightTitle: 'Bicycle Wheels', left: 'Linear (straight)', right: 'Circular (spinning)' },
      steps: [
        { label: 'Frame', text: 'The entire bicycle moves forward in a straight line (linear motion).' },
        { label: 'Wheels', text: 'Each wheel spins around its axle (circular/rotational motion).' },
        { label: 'Final Answer', text: 'The bicycle shows BOTH linear motion (frame) and circular motion (wheels).' }
      ],
      distractors: [{ text: 'Only oscillatory motion occurs.', why: 'The wheels spin continuously while the frame travels straight.' }]
    },
    {
      id: 's5_l2_q5', level: 2, tag: 'Unit Conversion · Mixed',
      question: 'Convert 2 km 350 m into metres.',
      hint: 'Convert 2 km to 2,000 m first, then add 350 m.',
      shape: { type: 'number_box', top: '2000 + 350 = ?', bottom: '1 km = 1000 m' },
      steps: [
        { label: 'Convert km', text: '2 km = 2 × 1,000 = 2,000 m' },
        { label: 'Add Remaining', text: '2,000 m + 350 m = 2,350 m' },
        { label: 'Final Answer', text: '2 km 350 m = 2,350 m' }
      ],
      distractors: [{ text: '2,035 m', why: 'Watch place value: 2,000 + 350 = 2,350 m.' }]
    },
    {
      id: 's5_l2_q6', level: 2, tag: 'Compare · Distance Unit',
      question: 'Choose the BEST unit to measure: (a) thickness of a coin, (b) distance between Delhi and Agra.',
      hint: 'Tiny = mm; city-to-city = km.',
      shape: { type: 'compare_card', leftTitle: 'Coin Thickness', rightTitle: 'Delhi to Agra', left: 'mm (millimetre)', right: 'km (kilometre)' },
      steps: [
        { label: 'Coin Thickness', text: 'Very tiny → millimetres (mm).' },
        { label: 'City Distance', text: 'Very large → kilometres (km).' },
        { label: 'Final Answer', text: 'Coin thickness: mm · Distance between cities: km.' }
      ],
      distractors: [{ text: 'Coin in km and cities in mm.', why: 'Those units are reversed.' }]
    },
    {
      id: 's5_l2_q7', level: 2, tag: 'Motion · Periodic',
      question: 'What makes a motion "periodic"? Give one example.',
      hint: 'It repeats at EQUAL intervals of time!',
      shape: { type: 'vocab_card', word: 'Periodic Motion', meaning: 'Repeats in equal time' },
      steps: [
        { label: 'Rule', text: 'Motion that repeats itself after fixed, equal intervals of time.' },
        { label: 'Example', text: 'A pendulum tick, Earth orbiting the Sun, or a child on a swing.' },
        { label: 'Final Answer', text: 'Periodic motion repeats at equal time intervals (e.g., pendulum, clock hands).' }
      ],
      distractors: [{ text: 'Any random stop-and-go traffic.', why: 'Random irregular movement is not periodic.' }]
    },
    {
      id: 's5_l2_q8', level: 2, tag: 'Aligning Zero Mark',
      question: 'Before measuring a book with a standard ruler, where should the left edge of the book be placed?',
      hint: 'At the 0 cm mark — NOT the plastic edge of the ruler!',
      shape: { type: 'concept_chain', nodes: ['Ignore Plastic Tip', 'Align at 0 cm Mark', 'Read Right Edge'] },
      steps: [
        { label: 'Zero Alignment', text: 'Line up the object’s edge strictly with the 0 cm line.' },
        { label: 'Keep Flat', text: 'Place the scale parallel and touching the book edge.' },
        { label: 'Final Answer', text: 'Align the book’s edge exactly with the 0 cm mark, keeping the scale straight.' }
      ],
      distractors: [{ text: 'Start from the blank plastic tip before 0.', why: 'The small blank gap adds an unwanted error.' }]
    },
    {
      id: 's5_l2_q9', level: 2, tag: 'Compare · Order Lengths',
      question: 'Arrange from SHORTEST to LONGEST: 1 m, 150 cm, 900 mm.',
      hint: 'Convert ALL three to cm first!',
      shape: { type: 'number_box', top: '90 · 100 · 150 cm', bottom: 'Same unit first!' },
      steps: [
        { label: 'Convert All to cm', text: '1 m = 100 cm · 150 cm = 150 cm · 900 mm = 90 cm.' },
        { label: 'Sort', text: '90 cm < 100 cm < 150 cm' },
        { label: 'Final Answer', text: '900 mm < 1 m < 150 cm' }
      ],
      distractors: [{ text: '1 m < 150 cm < 900 mm', why: '900 mm is only 90 cm — shorter than 1 m!' }]
    },
    {
      id: 's5_l2_q10', level: 2, tag: 'Frame of Reference · Train',
      question: 'You sit quietly inside a moving train. Are you at rest or in motion relative to your seat vs. a tree outside?',
      hint: 'Compare distance to your seat vs. distance to the tree!',
      shape: { type: 'compare_card', leftTitle: 'vs. Your Seat', rightTitle: 'vs. Tree Outside', left: 'At REST', right: 'In MOTION' },
      steps: [
        { label: 'Seat', text: 'Your position relative to your seat does not change → at rest.' },
        { label: 'Tree', text: 'Your position relative to the outside tree changes rapidly → in motion.' },
        { label: 'Final Answer', text: 'At rest relative to your seat; in motion relative to the tree outside.' }
      ],
      distractors: [{ text: 'You are strictly at rest relative to everything.', why: 'Rest and motion always depend on the chosen reference point.' }]
    },
    // LEVEL 3 · BOSS (10 Qs)
    {
      id: 's5_l3_q1', level: 3, tag: 'Broken Scale · Zero Check',
      question: 'A student measures a ribbon from the 3.5 cm mark to 18.2 cm, then divides by 2 to get half the ribbon. Find half-length.',
      hint: 'Subtract FIRST (18.2 − 3.5), THEN divide by 2!',
      shape: { type: 'number_box', top: '(18.2 − 3.5) ÷ 2', bottom: 'Find true length first' },
      steps: [
        { label: 'True Length', text: '18.2 − 3.5 = 14.7 cm' },
        { label: 'Half Length', text: '14.7 ÷ 2 = 7.35 cm' },
        { label: 'Final Answer', text: 'Half-length of ribbon = 7.35 cm' }
      ],
      distractors: [{ text: '18.2 ÷ 2 = 9.1 cm', why: 'You must subtract the 3.5 cm offset before halving.' }]
    },
    {
      id: 's5_l3_q2', level: 3, tag: 'KM + M Addition',
      question: 'Riya walks 1.65 km to school and 850 m to the library. What total distance did she walk in km?',
      hint: 'Convert 850 m to 0.85 km first!',
      shape: { type: 'number_box', top: '1.65 + 0.85 = ?', bottom: '850 m = 0.85 km' },
      steps: [
        { label: 'Convert', text: '850 m = 850 ÷ 1000 = 0.85 km' },
        { label: 'Add', text: '1.65 + 0.85 = 2.50 km' },
        { label: 'Final Answer', text: 'Total distance = 2.5 km (or 2,500 m)' }
      ],
      distractors: [{ text: '1.65 + 850 = 851.65 km', why: 'Never add km and m without converting to the same unit.' }]
    },
    {
      id: 's5_l3_q3', level: 3, tag: 'Classify · 3 Motions',
      question: 'Classify: (a) needle of sewing machine, (b) carousel horse, (c) arrow shot straight.',
      hint: 'Up/down = oscillatory; round = circular; straight = linear.',
      shape: { type: 'hierarchy_tree', root: '3 Motion Types', children: ['Needle: Oscillatory', 'Carousel: Circular', 'Arrow: Linear'] },
      steps: [
        { label: 'Needle', text: 'Moves rapidly up and down repeatedly → oscillatory (and periodic).' },
        { label: 'Carousel', text: 'Follows a circular track → circular.' },
        { label: 'Arrow', text: 'Travels straight ahead → linear.' },
        { label: 'Final Answer', text: '(a) Oscillatory, (b) Circular, (c) Linear.' }
      ],
      distractors: [{ text: 'All three are purely linear.', why: 'Each traces a completely different path shape.' }]
    },
    {
      id: 's5_l3_q4', level: 3, tag: 'Indirect Measure · Coins',
      question: 'How do you find the thickness of ONE coin accurately if it is too thin for a ruler?',
      hint: 'Stack 10 identical coins together, measure total, divide by 10!',
      shape: { type: 'concept_chain', nodes: ['Stack 10 Coins', 'Measure Total (mm)', 'Divide by 10'] },
      steps: [
        { label: 'Stack', text: 'Place 10 identical coins neatly in one vertical stack.' },
        { label: 'Measure', text: 'Say total height = 20 mm.' },
        { label: 'Divide', text: 'Thickness of 1 coin = 20 ÷ 10 = 2 mm.' },
        { label: 'Final Answer', text: 'Measure a stack of 10 (or 20) coins and divide the total height by the count.' }
      ],
      distractors: [{ text: 'Estimate one coin thickness without stacking.', why: 'Stacking averages out small reading errors.' }]
    },
    {
      id: 's5_l3_q5', level: 3, tag: 'Period vs Oscillatory',
      question: 'Is every circular motion periodic, and is every periodic motion circular? Explain!',
      hint: 'A swing is periodic but NOT circular!',
      shape: { type: 'compare_card', leftTitle: 'Steady Circular', rightTitle: 'Periodic Swing', left: 'Always repeats', right: 'Not a circle' },
      steps: [
        { label: 'Part 1', text: 'A steady clock hand completes each circle in equal time → periodic.' },
        { label: 'Part 2', text: 'A pendulum repeats in equal time (periodic) along an arc, not a full circle.' },
        { label: 'Final Answer', text: 'Steady circular motion is periodic, but periodic motion does not have to be circular.' }
      ],
      distractors: [{ text: 'Every periodic motion must move in a circle.', why: 'Oscillatory swings and pendulums are periodic too.' }]
    },
    {
      id: 's5_l3_q6', level: 3, tag: 'km Marker Reading',
      question: 'A highway stone reads "Jaipur 120 km", and 45 min later reads "Jaipur 75 km". How far did the bus travel?',
      hint: 'Subtract the smaller remaining distance from the larger.',
      shape: { type: 'number_box', top: '120 − 75 = ?', bottom: 'Distance covered' },
      steps: [
        { label: 'Read Both', text: 'Start = 120 km away; End = 75 km away.' },
        { label: 'Subtract', text: '120 − 75 = 45' },
        { label: 'Final Answer', text: 'The bus travelled 45 km toward Jaipur.' }
      ],
      distractors: [{ text: '120 + 75 = 195 km', why: 'The stones show remaining distance, so subtract.' }]
    },
    {
      id: 's5_l3_q7', level: 3, tag: 'SI Prefix Ladder',
      question: 'How many millimetres (mm) are in 1 kilometre (km)?',
      hint: '1 km = 1,000 m, and 1 m = 1,000 mm!',
      shape: { type: 'number_box', top: '1000 × 1000', bottom: 'km → m → mm' },
      steps: [
        { label: 'km to m', text: '1 km = 1,000 m' },
        { label: 'm to mm', text: '1 m = 100 cm = 1,000 mm' },
        { label: 'Multiply', text: '1,000 × 1,000 = 10,00,000 (1 million)' },
        { label: 'Final Answer', text: '1 km = 1,000,000 mm (10⁶ mm).' }
      ],
      distractors: [{ text: '1 km = 10,000 mm', why: 'Count the zeros: 3 zeros (km→m) + 3 zeros (m→mm) = 6 zeros!' }]
    },
    {
      id: 's5_l3_q8', level: 3, tag: 'Error Analysis',
      question: 'Three students measure the same desk: 120.1 cm, 120.2 cm, 126.5 cm. Spot the likely error and find the fair estimate.',
      hint: 'One measurement is far off (likely parallax or wrong start mark)!',
      shape: { type: 'concept_chain', nodes: ['Spot Outlier: 126.5', 'Keep 120.1 & 120.2', 'Mean ≈ 120.15 cm'] },
      steps: [
        { label: 'Spot Outlier', text: '126.5 cm is over 6 cm higher — likely a reading or start-mark error.' },
        { label: 'Average Valid', text: '(120.1 + 120.2) ÷ 2 = 120.15 cm' },
        { label: 'Final Answer', text: '126.5 cm is an outlier error; the fair desk length is ~120.15 cm.' }
      ],
      distractors: [{ text: 'Trust 126.5 cm because it is the biggest number.', why: 'Outliers indicate measurement errors and should be re-checked.' }]
    },
    {
      id: 's5_l3_q9', level: 3, tag: 'Motion Combination · Earth',
      question: 'Describe the TWO main motions of Earth around itself and the Sun.',
      hint: 'Spinning on its own axis + orbiting the Sun!',
      shape: { type: 'compare_card', leftTitle: 'Rotation', rightTitle: 'Revolution', left: '24 h → Day/Night', right: '365 d → Seasons' },
      steps: [
        { label: 'Rotation', text: 'Earth spins on its axis every 24 hours → day and night.' },
        { label: 'Revolution', text: 'Earth orbits the Sun every 365¼ days → year and seasons.' },
        { label: 'Final Answer', text: 'Earth shows rotational motion (24 h) AND periodic orbital motion (1 year).' }
      ],
      distractors: [{ text: 'Earth only moves in a straight line forever.', why: 'Earth rotates daily and revolves around the Sun annually.' }]
    },
    {
      id: 's5_l3_q10', level: 3, tag: 'Synthesis · Standard Rules',
      question: 'List the 3 golden rules for an error-free length measurement.',
      hint: 'Tool contact/parallel, 0 mark (or subtract), eye vertically above!',
      shape: { type: 'hierarchy_tree', root: 'Error-Free Measure', children: ['Scale Straight', 'Start at 0 / Diff', 'Eye Directly Above'] },
      steps: [
        { label: 'Rule 1', text: 'Keep the scale straight and in contact along the length.' },
        { label: 'Rule 2', text: 'Start at 0 cm (or subtract the starting mark if broken).' },
        { label: 'Rule 3', text: 'Keep eye vertically above the mark to avoid parallax error.' },
        { label: 'Final Answer', text: 'Straight contact + proper zero alignment + vertical eye reading.' }
      ],
      distractors: [{ text: 'Hold the scale diagonally and read from afar.', why: 'Diagonal placement and angled eyes both introduce large errors.' }]
    }
  ]
};
