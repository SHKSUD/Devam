window.STEP_SOLVER_DATA = window.STEP_SOLVER_DATA || {};
window.STEP_SOLVER_DATA['6'] = {
  chapterNum: 6,
  title: 'Step-by-Step Math Solver · Ch 6 Perimeter & Area',
  subtitle: 'Squares & rectangles — exact minimum steps, live sketches, and Jumble Puzzle.',
  problems: [
  // LEVEL 1: STARTER (5 Questions)
  {
    id: 'l1_sq_perim',
    level: 1,
    tag: 'Square · Perimeter',
    question: 'A square tile has side 9 cm. Find its perimeter.',
    shape: { type: 'square', top: '9 cm', side: '9 cm', fill: '#7C3AED' },
    hint: 'A square has 4 equal sides. Perimeter is a length, so the unit is cm.',
    steps: [
      { label: 'Given', text: 'side (s) = 9 cm' },
      { label: 'Formula', text: 'Perimeter of square = 4 × s' },
      { label: 'Substitute & Solve', text: 'Perimeter = 4 × 9 = 36' },
      { label: 'Final Answer', text: 'Perimeter = 36 cm' }
    ],
    distractors: [
      { text: 'Area of square = s × s', why: 'The question asks for perimeter (boundary), not area.' }
    ]
  },
  {
    id: 'l1_rect_area',
    level: 1,
    tag: 'Rectangle · Area',
    question: 'A rectangle has length 8 cm and breadth 5 cm. Find its area.',
    shape: { type: 'rect', top: '8 cm', side: '5 cm', fill: '#0284C7' },
    hint: 'Area counts the inside squares, so the final unit MUST be cm² (not cm).',
    steps: [
      { label: 'Given', text: 'l = 8 cm, b = 5 cm' },
      { label: 'Formula', text: 'Area of rectangle = l × b' },
      { label: 'Substitute & Solve', text: 'Area = 8 × 5 = 40' },
      { label: 'Final Answer', text: 'Area = 40 cm²' }
    ],
    distractors: [
      { text: 'Perimeter = 2 × (l + b)', why: 'That formula finds the boundary (perimeter), not the area.' },
      { text: 'Area = 40 cm', why: 'Unit trap! Area is always in square units (cm²).' }
    ]
  },
  {
    id: 'l1_rect_perim',
    level: 1,
    tag: 'Rectangle · Perimeter',
    question: 'A notebook is 12 cm long and 7 cm wide. Find its perimeter.',
    shape: { type: 'rect', top: '12 cm', side: '7 cm', fill: '#0891B2' },
    hint: 'Add length and breadth first, THEN multiply by 2.',
    steps: [
      { label: 'Given', text: 'l = 12 cm, b = 7 cm' },
      { label: 'Formula', text: 'Perimeter = 2 × (l + b)' },
      { label: 'Substitute & Solve', text: 'Perimeter = 2 × (12 + 7) = 2 × 19 = 38' },
      { label: 'Final Answer', text: 'Perimeter = 38 cm' }
    ],
    distractors: [
      { text: 'Perimeter = 2 × 12 + 7 = 31 cm', why: 'You must double BOTH length and breadth: 2 × (l + b).' }
    ]
  },
  {
    id: 'l1_sq_area',
    level: 1,
    tag: 'Square · Area',
    question: 'A square carrom board has side 6 m. Find its area.',
    shape: { type: 'square', top: '6 m', side: '6 m', fill: '#2563EB' },
    hint: 'For a square, multiply side by itself: s × s.',
    steps: [
      { label: 'Given', text: 'side (s) = 6 m' },
      { label: 'Formula', text: 'Area of square = s × s' },
      { label: 'Substitute & Solve', text: 'Area = 6 × 6 = 36' },
      { label: 'Final Answer', text: 'Area = 36 m²' }
    ],
    distractors: [
      { text: 'Perimeter = 4 × 6 = 24 m', why: 'That finds the border length, not the area inside.' }
    ]
  },
  {
    id: 'l2_sq_side',
    level: 1,
    tag: 'Square · Reverse',
    question: 'A square garden has perimeter 36 m. Find the length of one side.',
    shape: { type: 'square', top: '? m', side: 'P = 36 m', fill: '#059669' },
    hint: 'Reverse the formula: divide perimeter by 4 to get one side.',
    steps: [
      { label: 'Given', text: 'Perimeter (P) = 36 m' },
      { label: 'Formula', text: 'side = P ÷ 4' },
      { label: 'Substitute & Solve', text: 'side = 36 ÷ 4 = 9' },
      { label: 'Final Answer', text: 'Side of square = 9 m' }
    ],
    distractors: [
      { text: 'side = 36 × 4 = 144 m', why: 'That multiplies instead of dividing by 4 equal sides.' }
    ]
  },

  // LEVEL 2: CHALLENGE (5 Questions)
  {
    id: 'l2_rect_breadth',
    level: 2,
    tag: 'Rectangle · Missing Side',
    question: 'The area of a rectangle is 60 cm² and its length is 10 cm. Find its breadth.',
    shape: { type: 'rect', top: '10 cm', side: 'b = ?', fill: '#D97706' },
    hint: 'Since Area = l × b, the missing breadth is Area ÷ length.',
    steps: [
      { label: 'Given', text: 'Area = 60 cm², l = 10 cm' },
      { label: 'Formula', text: 'b = Area ÷ l' },
      { label: 'Substitute & Solve', text: 'b = 60 ÷ 10 = 6' },
      { label: 'Final Answer', text: 'Breadth = 6 cm' }
    ],
    distractors: [
      { text: 'Breadth = 6 cm²', why: 'Unit trap! Breadth is a length, so its unit is cm (not cm²).' }
    ]
  },
  {
    id: 'l2_sq_area_from_perim',
    level: 2,
    tag: 'Square · 2-Formula',
    question: 'A square handkerchief has perimeter 40 cm. Find its area.',
    shape: { type: 'square', top: 's = ?', side: 'P = 40 cm', fill: '#9333EA' },
    hint: 'Find the side first (P ÷ 4), then square it to get the area.',
    steps: [
      { label: 'Given', text: 'Perimeter (P) = 40 cm' },
      { label: 'Find Side', text: 's = P ÷ 4 = 40 ÷ 4 = 10 cm' },
      { label: 'Area Formula', text: 'Area = s × s = 10 × 10 = 100' },
      { label: 'Final Answer', text: 'Area = 100 cm²' }
    ],
    distractors: [
      { text: 'Area = 40 × 40 = 1600 cm²', why: 'You squared the perimeter instead of finding one side first.' }
    ]
  },
  {
    id: 'l3_fence_cost',
    level: 3,
    tag: 'Cost · Fencing',
    question: 'A rectangular plot is 12 m long and 8 m wide. Find the cost of fencing it at ₹15 per metre.',
    shape: { type: 'rect', top: '12 m', side: '8 m', fill: '#E11D48' },
    hint: 'Fencing goes around the boundary → find PERIMETER first, then multiply by rate.',
    steps: [
      { label: 'Given', text: 'l = 12 m, b = 8 m, rate = ₹15/m' },
      { label: 'Formula', text: 'Perimeter = 2 × (l + b)' },
      { label: 'Find Boundary', text: 'P = 2 × (12 + 8) = 40 m' },
      { label: 'Calculate Cost', text: 'Cost = 40 × 15 = 600' },
      { label: 'Final Answer', text: 'Total cost = ₹600' }
    ],
    distractors: [
      { text: 'Area = 12 × 8 = 96 m²', why: 'Fencing is placed around the boundary (perimeter), not the inside (area).' }
    ]
  },
  {
    id: 'l3_mixed_units',
    level: 3,
    tag: 'Mixed Units · Area',
    question: 'A tabletop is 2 m long and 50 cm wide. Find its area in square metres (m²).',
    shape: { type: 'rect', top: '2 m', side: '50 cm', fill: '#0D9488' },
    hint: 'Never multiply m with cm directly! Convert 50 cm to 0.5 m first.',
    steps: [
      { label: 'Given', text: 'l = 2 m, b = 50 cm' },
      { label: 'Convert Unit', text: 'b = 50 ÷ 100 = 0.5 m' },
      { label: 'Formula', text: 'Area = l × b' },
      { label: 'Substitute & Solve', text: 'Area = 2 × 0.5 = 1' },
      { label: 'Final Answer', text: 'Area = 1 m²' }
    ],
    distractors: [
      { text: 'Area = 2 × 50 = 100 m²', why: 'Unit trap! You cannot multiply metres and centimetres without converting first.' }
    ]
  },
  {
    id: 'l3_two_rounds',
    level: 3,
    tag: 'Multi-Step · Wire',
    question: 'A square park has side 15 m. How much wire is needed to fence it with 2 rounds?',
    shape: { type: 'square', top: '15 m', side: '2 rounds', fill: '#4F46E5' },
    hint: 'Find 1 round (perimeter = 4 × side), then multiply by 2 rounds.',
    steps: [
      { label: 'Given', text: 'side (s) = 15 m, rounds = 2' },
      { label: 'Formula', text: 'Perimeter = 4 × s' },
      { label: '1 Round Length', text: 'P = 4 × 15 = 60 m' },
      { label: '2 Rounds Wire', text: 'Total = 60 × 2 = 120' },
      { label: 'Final Answer', text: 'Wire needed = 120 m' }
    ],
    distractors: [
      { text: 'Wire needed = 60 m', why: 'That is only 1 round. Multiply by 2 for 2 rounds.' }
    ]
  },
  // --- EXTRA LEVEL 1 (5 more → 10 total) ---
  {
    id: 'l1_rect_perim_2',
    level: 1,
    tag: 'Rectangle · Perimeter',
    question: 'A swimming pool is 15 m long and 10 m wide. Find its perimeter.',
    shape: { type: 'rect', top: '15 m', side: '10 m', fill: '#0284C7' },
    hint: 'Add length and breadth, then multiply by 2.',
    steps: [
      { label: 'Given', text: 'l = 15 m, b = 10 m' },
      { label: 'Formula', text: 'Perimeter = 2 × (l + b)' },
      { label: 'Substitute & Solve', text: 'P = 2 × (15 + 10) = 2 × 25 = 50' },
      { label: 'Final Answer', text: 'Perimeter = 50 m' }
    ],
    distractors: [{ text: 'Perimeter = 150 m²', why: 'That is the area, not the perimeter.' }]
  },
  {
    id: 'l1_sq_perim_2',
    level: 1,
    tag: 'Square · Perimeter',
    question: 'A square photo frame has side 12 cm. Find its perimeter.',
    shape: { type: 'square', top: '12 cm', side: '12 cm', fill: '#7C3AED' },
    hint: 'Multiply one side by 4.',
    steps: [
      { label: 'Given', text: 'side (s) = 12 cm' },
      { label: 'Formula', text: 'Perimeter = 4 × s' },
      { label: 'Substitute & Solve', text: 'P = 4 × 12 = 48' },
      { label: 'Final Answer', text: 'Perimeter = 48 cm' }
    ],
    distractors: [{ text: 'Perimeter = 144 cm²', why: 'Perimeter is 4 × s, not s × s.' }]
  },
  {
    id: 'l1_rect_area_2',
    level: 1,
    tag: 'Rectangle · Area',
    question: 'A classroom floor is 11 m long and 6 m wide. Find its area.',
    shape: { type: 'rect', top: '11 m', side: '6 m', fill: '#0891B2' },
    hint: 'Multiply length × breadth and write the unit as m².',
    steps: [
      { label: 'Given', text: 'l = 11 m, b = 6 m' },
      { label: 'Formula', text: 'Area = l × b' },
      { label: 'Substitute & Solve', text: 'Area = 11 × 6 = 66' },
      { label: 'Final Answer', text: 'Area = 66 m²' }
    ],
    distractors: [{ text: 'Area = 66 m', why: 'Unit trap! Area uses square metres (m²).' }]
  },
  {
    id: 'l1_sq_area_2',
    level: 1,
    tag: 'Square · Area',
    question: 'A square handkerchief has side 14 cm. Find its area.',
    shape: { type: 'square', top: '14 cm', side: '14 cm', fill: '#2563EB' },
    hint: 'Multiply 14 by 14.',
    steps: [
      { label: 'Given', text: 'side (s) = 14 cm' },
      { label: 'Formula', text: 'Area = s × s' },
      { label: 'Substitute & Solve', text: 'Area = 14 × 14 = 196' },
      { label: 'Final Answer', text: 'Area = 196 cm²' }
    ],
    distractors: [{ text: 'Area = 56 cm', why: '56 cm is the perimeter (4 × 14), not the area.' }]
  },
  {
    id: 'l1_rect_area_3',
    level: 1,
    tag: 'Rectangle · Area',
    question: 'A postcard is 15 cm long and 9 cm wide. Find its area.',
    shape: { type: 'rect', top: '15 cm', side: '9 cm', fill: '#059669' },
    hint: 'Area = length × breadth.',
    steps: [
      { label: 'Given', text: 'l = 15 cm, b = 9 cm' },
      { label: 'Formula', text: 'Area = l × b' },
      { label: 'Substitute & Solve', text: 'Area = 15 × 9 = 135' },
      { label: 'Final Answer', text: 'Area = 135 cm²' }
    ],
    distractors: [{ text: 'Area = 48 cm', why: 'That is the perimeter, not the area.' }]
  },
  // --- EXTRA LEVEL 2 (8 more → 10 total) ---
  {
    id: 'l2_sq_side_2',
    level: 2,
    tag: 'Square · Reverse',
    question: 'A square field has perimeter 64 m. Find the length of one side.',
    shape: { type: 'square', top: '? m', side: 'P = 64 m', fill: '#059669' },
    hint: 'Divide the perimeter by 4.',
    steps: [
      { label: 'Given', text: 'Perimeter (P) = 64 m' },
      { label: 'Formula', text: 'side = P ÷ 4' },
      { label: 'Substitute & Solve', text: 'side = 64 ÷ 4 = 16' },
      { label: 'Final Answer', text: 'Side = 16 m' }
    ],
    distractors: [{ text: 'Side = 256 m', why: 'Divide by 4 instead of multiplying.' }]
  },
  {
    id: 'l2_rect_length',
    level: 2,
    tag: 'Rectangle · Missing Side',
    question: 'A rectangle has area 96 m² and breadth 8 m. Find its length.',
    shape: { type: 'rect', top: 'l = ?', side: '8 m', fill: '#D97706' },
    hint: 'Length = Area ÷ breadth.',
    steps: [
      { label: 'Given', text: 'Area = 96 m², b = 8 m' },
      { label: 'Formula', text: 'l = Area ÷ b' },
      { label: 'Substitute & Solve', text: 'l = 96 ÷ 8 = 12' },
      { label: 'Final Answer', text: 'Length = 12 m' }
    ],
    distractors: [{ text: 'Length = 12 m²', why: 'Length is measured in m, not m².' }]
  },
  {
    id: 'l2_rect_b_from_p',
    level: 2,
    tag: 'Rectangle · Reverse',
    question: 'A rectangle has perimeter 40 cm and length 12 cm. Find its breadth.',
    shape: { type: 'rect', top: '12 cm', side: 'b = ?', fill: '#9333EA' },
    hint: 'First divide perimeter by 2 to get (l + b), then subtract length.',
    steps: [
      { label: 'Given', text: 'P = 40 cm, l = 12 cm' },
      { label: 'Half Perimeter', text: 'l + b = P ÷ 2 = 40 ÷ 2 = 20 cm' },
      { label: 'Subtract Length', text: 'b = 20 − 12 = 8' },
      { label: 'Final Answer', text: 'Breadth = 8 cm' }
    ],
    distractors: [{ text: 'b = 40 − 12 = 28 cm', why: 'Remember to divide perimeter by 2 first.' }]
  },
  {
    id: 'l2_rect_l_from_p',
    level: 2,
    tag: 'Rectangle · Reverse',
    question: 'A garden has perimeter 50 m and breadth 10 m. Find its length.',
    shape: { type: 'rect', top: 'l = ?', side: '10 m', fill: '#0891B2' },
    hint: 'Use l = (P ÷ 2) − b.',
    steps: [
      { label: 'Given', text: 'P = 50 m, b = 10 m' },
      { label: 'Half Perimeter', text: 'l + b = 50 ÷ 2 = 25 m' },
      { label: 'Subtract Breadth', text: 'l = 25 − 10 = 15' },
      { label: 'Final Answer', text: 'Length = 15 m' }
    ],
    distractors: [{ text: 'l = 50 − 10 = 40 m', why: 'Always halve the perimeter before subtracting breadth.' }]
  },
  {
    id: 'l2_sq_area_from_p_2',
    level: 2,
    tag: 'Square · 2-Formula',
    question: 'A square mat has perimeter 28 m. Find its area.',
    shape: { type: 'square', top: 's = ?', side: 'P = 28 m', fill: '#7C3AED' },
    hint: 'Find side = P ÷ 4 first, then Area = s × s.',
    steps: [
      { label: 'Given', text: 'Perimeter (P) = 28 m' },
      { label: 'Find Side', text: 's = 28 ÷ 4 = 7 m' },
      { label: 'Area Formula', text: 'Area = 7 × 7 = 49' },
      { label: 'Final Answer', text: 'Area = 49 m²' }
    ],
    distractors: [{ text: 'Area = 28 × 28 = 784 m²', why: 'Find one side first before squaring.' }]
  },
  {
    id: 'l2_sq_p_from_area',
    level: 2,
    tag: 'Square · 2-Formula',
    question: 'A square tile has area 64 cm². Find its perimeter.',
    shape: { type: 'square', top: 's = ?', side: 'A = 64 cm²', fill: '#2563EB' },
    hint: 'Which number times itself equals 64? That is the side!',
    steps: [
      { label: 'Given', text: 'Area = 64 cm²' },
      { label: 'Find Side', text: 's × s = 64 → s = 8 cm' },
      { label: 'Perimeter Formula', text: 'P = 4 × s = 4 × 8 = 32' },
      { label: 'Final Answer', text: 'Perimeter = 32 cm' }
    ],
    distractors: [{ text: 'P = 64 × 4 = 256 cm', why: 'Find the side (8 cm) first, then multiply by 4.' }]
  },
  {
    id: 'l2_rect_p_from_area',
    level: 2,
    tag: 'Rectangle · 2-Formula',
    question: 'A rectangle has area 48 cm² and length 8 cm. Find its perimeter.',
    shape: { type: 'rect', top: '8 cm', side: 'b = ?', fill: '#D97706' },
    hint: 'Find breadth = Area ÷ length, then calculate 2 × (l + b).',
    steps: [
      { label: 'Given', text: 'Area = 48 cm², l = 8 cm' },
      { label: 'Find Breadth', text: 'b = 48 ÷ 8 = 6 cm' },
      { label: 'Perimeter Formula', text: 'P = 2 × (8 + 6) = 2 × 14 = 28' },
      { label: 'Final Answer', text: 'Perimeter = 28 cm' }
    ],
    distractors: [{ text: 'P = 2 × (48 + 8) = 112 cm', why: 'Use breadth (6 cm), not area (48).' }]
  },
  {
    id: 'l2_rect_area_compare',
    level: 2,
    tag: 'Rectangle · Compare',
    question: 'A rectangle is 10 m by 4 m. Find its area in sq. m.',
    shape: { type: 'rect', top: '10 m', side: '4 m', fill: '#0D9488' },
    hint: 'Area = l × b.',
    steps: [
      { label: 'Given', text: 'l = 10 m, b = 4 m' },
      { label: 'Formula', text: 'Area = l × b' },
      { label: 'Substitute & Solve', text: 'Area = 10 × 4 = 40' },
      { label: 'Final Answer', text: 'Area = 40 m²' }
    ],
    distractors: [{ text: 'Area = 28 m', why: '28 m is the perimeter, not the area.' }]
  },
  // --- EXTRA LEVEL 3 (7 more → 10 total) ---
  {
    id: 'l3_tiling_cost',
    level: 3,
    tag: 'Cost · Tiling',
    question: 'A room is 6 m long and 5 m wide. Find the cost of tiling it at ₹100 per m².',
    shape: { type: 'rect', top: '6 m', side: '5 m', fill: '#E11D48' },
    hint: 'Tiling covers the inside floor → find AREA first, then multiply by rate.',
    steps: [
      { label: 'Given', text: 'l = 6 m, b = 5 m, rate = ₹100/m²' },
      { label: 'Formula', text: 'Area = l × b' },
      { label: 'Find Area', text: 'Area = 6 × 5 = 30 m²' },
      { label: 'Calculate Cost', text: 'Cost = 30 × 100 = 3000' },
      { label: 'Final Answer', text: 'Total cost = ₹3000' }
    ],
    distractors: [{ text: 'P = 2 × (6 + 5) = 22 m', why: 'Tiling covers the floor (area), not just the border.' }]
  },
  {
    id: 'l3_mixed_perim',
    level: 3,
    tag: 'Mixed Units · Perimeter',
    question: 'A banner is 3 m long and 40 cm wide. Find its perimeter in cm.',
    shape: { type: 'rect', top: '3 m', side: '40 cm', fill: '#0D9488' },
    hint: 'Convert 3 m into 300 cm first.',
    steps: [
      { label: 'Given', text: 'l = 3 m, b = 40 cm' },
      { label: 'Convert Unit', text: 'l = 3 × 100 = 300 cm' },
      { label: 'Formula', text: 'P = 2 × (l + b)' },
      { label: 'Substitute & Solve', text: 'P = 2 × (300 + 40) = 680' },
      { label: 'Final Answer', text: 'Perimeter = 680 cm' }
    ],
    distractors: [{ text: 'P = 2 × (3 + 40) = 86 cm', why: 'Convert m to cm before adding!' }]
  },
  {
    id: 'l3_paint_wall',
    level: 3,
    tag: 'Cost · Painting',
    question: 'A square wall has side 4 m. Find the cost of painting it at ₹50 per m².',
    shape: { type: 'square', top: '4 m', side: '₹50/m²', fill: '#4F46E5' },
    hint: 'Find the area of the wall first, then multiply by ₹50.',
    steps: [
      { label: 'Given', text: 'side = 4 m, rate = ₹50/m²' },
      { label: 'Formula', text: 'Area = s × s' },
      { label: 'Find Area', text: 'Area = 4 × 4 = 16 m²' },
      { label: 'Calculate Cost', text: 'Cost = 16 × 50 = 800' },
      { label: 'Final Answer', text: 'Total cost = ₹800' }
    ],
    distractors: [{ text: 'Area = 4 × 4 = 16 m', why: 'Unit trap! Area is in m².' }]
  },
  {
    id: 'l3_three_rounds',
    level: 3,
    tag: 'Multi-Step · Wire',
    question: 'A rectangular farm is 20 m by 10 m. How much wire is needed for 3 rounds of fencing?',
    shape: { type: 'rect', top: '20 m', side: '10 m', fill: '#E11D48' },
    hint: 'Find 1 round (perimeter), then multiply by 3.',
    steps: [
      { label: 'Given', text: 'l = 20 m, b = 10 m, rounds = 3' },
      { label: 'Formula', text: 'P = 2 × (l + b)' },
      { label: '1 Round Length', text: 'P = 2 × (20 + 10) = 60 m' },
      { label: '3 Rounds Wire', text: 'Total = 60 × 3 = 180' },
      { label: 'Final Answer', text: 'Wire needed = 180 m' }
    ],
    distractors: [{ text: 'Wire needed = 60 m', why: 'That is only 1 round, not 3.' }]
  },
  {
    id: 'l3_tiles_count',
    level: 3,
    tag: 'Multi-Step · Tiles',
    question: 'A floor is 8 m by 6 m. How many 1 m × 1 m square tiles are needed to cover it?',
    shape: { type: 'rect', top: '8 m', side: '6 m', fill: '#0284C7' },
    hint: 'Divide floor area by area of 1 tile.',
    steps: [
      { label: 'Given', text: 'Floor = 8 m × 6 m, tile = 1 m²' },
      { label: 'Floor Area', text: 'Area = 8 × 6 = 48 m²' },
      { label: 'Number of Tiles', text: '48 ÷ 1 = 48' },
      { label: 'Final Answer', text: '48 tiles needed' }
    ],
    distractors: [{ text: 'P = 2 × (8 + 6) = 28 tiles', why: 'Use area, not perimeter, to count tiles.' }]
  },
  {
    id: 'l3_sq_fence_cost',
    level: 3,
    tag: 'Cost · Fencing',
    question: 'A square lawn has side 25 m. Find the cost of fencing it at ₹20 per metre.',
    shape: { type: 'square', top: '25 m', side: '₹20/m', fill: '#9333EA' },
    hint: 'Fencing uses perimeter: 4 × side × rate.',
    steps: [
      { label: 'Given', text: 's = 25 m, rate = ₹20/m' },
      { label: 'Formula', text: 'P = 4 × s' },
      { label: 'Find Perimeter', text: 'P = 4 × 25 = 100 m' },
      { label: 'Calculate Cost', text: 'Cost = 100 × 20 = 2000' },
      { label: 'Final Answer', text: 'Total cost = ₹2000' }
    ],
    distractors: [{ text: 'Area = 25 × 25 = 625 m²', why: 'Fencing goes around the boundary (perimeter).' }]
  },
  {
    id: 'l3_carpet_left',
    level: 3,
    tag: 'Multi-Step · Area',
    question: 'A floor is 10 m by 8 m. A square carpet of side 5 m is placed on it. Find the uncovered area.',
    shape: { type: 'rect', top: '10 m', side: '8 m', fill: '#059669' },
    hint: 'Uncovered area = Floor area − Carpet area.',
    steps: [
      { label: 'Floor Area', text: '10 × 8 = 80 m²' },
      { label: 'Carpet Area', text: '5 × 5 = 25 m²' },
      { label: 'Subtract', text: '80 − 25 = 55' },
      { label: 'Final Answer', text: 'Uncovered area = 55 m²' }
    ],
    distractors: [{ text: '80 + 25 = 105 m²', why: 'Subtract the carpet area from the floor area.' }]
  }
]
};
