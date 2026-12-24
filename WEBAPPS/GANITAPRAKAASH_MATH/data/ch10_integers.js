window.STEP_SOLVER_DATA = window.STEP_SOLVER_DATA || {};
window.STEP_SOLVER_DATA['10'] = {
  chapterNum: 10,
  title: 'Step-by-Step Math Solver · Ch 10 Integers',
  subtitle: 'The Other Side of Zero — live number-line jumps, signs, add & subtract with exact minimum steps.',
  problems: [
    // LEVEL 1: STARTER (10 Questions)
    {
      id: 'c10_l1_1', level: 1, tag: 'Integers · Add',
      question: 'Evaluate using a number line: 3 + 4.',
      shape: { type: 'number_line', start: 3, move: 4, min: 0, max: 10 },
      hint: 'Start at 3 and jump 4 steps to the RIGHT (+).',
      steps: [
        { label: 'Start', text: 'Start at +3 on the number line' },
        { label: 'Move', text: 'Jump 4 steps RIGHT (+4)' },
        { label: 'Final Answer', text: '+7' }
      ],
      distractors: [{ text: '−1', why: 'Adding a positive number moves RIGHT, not left.' }]
    },
    {
      id: 'c10_l1_2', level: 1, tag: 'Integers · Subtract',
      question: 'Evaluate: 5 − 8.',
      shape: { type: 'number_line', start: 5, move: -8, min: -5, max: 6 },
      hint: 'Start at 5 and jump 8 steps to the LEFT past 0.',
      steps: [
        { label: 'Start', text: 'Start at +5 on the number line' },
        { label: 'Move', text: 'Jump 8 steps LEFT (−8)' },
        { label: 'Final Answer', text: '−3' }
      ],
      distractors: [{ text: '+3', why: '8 is larger than 5, so the answer is negative (−3).' }]
    },
    {
      id: 'c10_l1_3', level: 1, tag: 'Integers · Compare',
      question: 'Which integer is greater: −2 or −5?',
      shape: { type: 'number_line', start: -5, move: 3, min: -6, max: 2 },
      hint: 'On a number line, the number further RIGHT is always greater.',
      steps: [
        { label: 'Position', text: '−2 is to the RIGHT of −5' },
        { label: 'Rule', text: 'Right side = Greater' },
        { label: 'Final Answer', text: '−2 > −5' }
      ],
      distractors: [{ text: '−5 > −2', why: 'Smaller negative numbers are further right, so −2 is greater.' }]
    },
    {
      id: 'c10_l1_4', level: 1, tag: 'Integers · Opposite',
      question: 'What is the additive inverse (opposite) of −7?',
      shape: { type: 'number_line', start: -7, move: 7, min: -8, max: 8 },
      hint: 'Add a number that brings −7 back to 0.',
      steps: [
        { label: 'Given', text: 'Number = −7' },
        { label: 'Rule', text: 'Flip the sign so sum = 0' },
        { label: 'Final Answer', text: '+7' }
      ],
      distractors: [{ text: '−7', why: 'Opposite of negative is positive.' }]
    },
    {
      id: 'c10_l1_5', level: 1, tag: 'Integers · Add',
      question: 'Evaluate: (−3) + 5.',
      shape: { type: 'number_line', start: -3, move: 5, min: -5, max: 5 },
      hint: 'Start at −3 and jump 5 steps RIGHT.',
      steps: [
        { label: 'Start', text: 'Start at −3' },
        { label: 'Move', text: 'Jump 5 steps RIGHT (+5)' },
        { label: 'Final Answer', text: '+2' }
      ],
      distractors: [{ text: '−8', why: 'Adding +5 moves right toward positive numbers.' }]
    },
    {
      id: 'c10_l1_6', level: 1, tag: 'Integers · Add',
      question: 'Evaluate: (−2) + (−4).',
      shape: { type: 'number_line', start: -2, move: -4, min: -8, max: 2 },
      hint: 'Adding a negative moves further LEFT.',
      steps: [
        { label: 'Start', text: 'Start at −2' },
        { label: 'Move', text: 'Jump 4 steps LEFT (−4)' },
        { label: 'Final Answer', text: '−6' }
      ],
      distractors: [{ text: '+6', why: 'Two negatives added together stay negative.' }]
    },
    {
      id: 'c10_l1_7', level: 1, tag: 'Integers · Zero',
      question: 'Evaluate: 0 − 6.',
      shape: { type: 'number_line', start: 0, move: -6, min: -7, max: 2 },
      hint: 'Move 6 steps LEFT from zero.',
      steps: [
        { label: 'Start', text: 'Start at 0' },
        { label: 'Move', text: 'Jump 6 steps LEFT' },
        { label: 'Final Answer', text: '−6' }
      ],
      distractors: [{ text: '+6', why: 'Subtracting 6 from 0 goes below zero to −6.' }]
    },
    {
      id: 'c10_l1_8', level: 1, tag: 'Integers · Compare',
      question: 'Which is smaller: 0 or −4?',
      shape: { type: 'number_line', start: 0, move: -4, min: -5, max: 2 },
      hint: 'Negative numbers are always to the LEFT of zero.',
      steps: [
        { label: 'Position', text: '−4 is to the LEFT of 0' },
        { label: 'Rule', text: 'Left side = Smaller' },
        { label: 'Final Answer', text: '−4 < 0' }
      ],
      distractors: [{ text: '0 < −4', why: 'Zero is greater than every negative integer.' }]
    },
    {
      id: 'c10_l1_9', level: 1, tag: 'Integers · Add',
      question: 'Evaluate: 6 + (−6).',
      shape: { type: 'number_line', start: 6, move: -6, min: -2, max: 7 },
      hint: 'A number plus its opposite always equals 0.',
      steps: [
        { label: 'Start', text: 'Start at +6' },
        { label: 'Move', text: 'Jump 6 steps LEFT (−6)' },
        { label: 'Final Answer', text: '0' }
      ],
      distractors: [{ text: '12', why: 'Opposite signs cancel out to 0.' }]
    },
    {
      id: 'c10_l1_10', level: 1, tag: 'Integers · Successor',
      question: 'What is the successor (number just after) of −4?',
      shape: { type: 'number_line', start: -4, move: 1, min: -6, max: 1 },
      hint: 'Successor means add +1 (move 1 step RIGHT).',
      steps: [
        { label: 'Given', text: 'Number = −4' },
        { label: 'Add 1', text: '−4 + 1' },
        { label: 'Final Answer', text: '−3' }
      ],
      distractors: [{ text: '−5', why: '−5 is the predecessor (1 step left).' }]
    },

    // LEVEL 2: BUILDER (10 Questions)
    {
      id: 'c10_l2_1', level: 2, tag: 'Integers · Subtract',
      question: 'Evaluate: 4 − (−3).',
      shape: { type: 'number_line', start: 4, move: 3, min: 0, max: 9 },
      hint: 'Subtracting a negative is the same as ADDING a positive: −(−) = +.',
      steps: [
        { label: 'Given', text: '4 − (−3)' },
        { label: 'Simplify Signs', text: '4 + 3' },
        { label: 'Final Answer', text: '+7' }
      ],
      distractors: [{ text: '+1', why: 'Double negative −(−3) becomes +3, not −3.' }]
    },
    {
      id: 'c10_l2_2', level: 2, tag: 'Integers · Subtract',
      question: 'Evaluate: (−5) − (−2).',
      shape: { type: 'number_line', start: -5, move: 2, min: -7, max: 1 },
      hint: 'Replace −(−2) with +2, then jump 2 steps right.',
      steps: [
        { label: 'Given', text: '(−5) − (−2)' },
        { label: 'Simplify Signs', text: '−5 + 2' },
        { label: 'Final Answer', text: '−3' }
      ],
      distractors: [{ text: '−7', why: '−(−2) turns into +2.' }]
    },
    {
      id: 'c10_l2_3', level: 2, tag: 'Integers · Subtract',
      question: 'Evaluate: (−2) − 4.',
      shape: { type: 'number_line', start: -2, move: -4, min: -8, max: 2 },
      hint: 'Start at −2 and move 4 steps LEFT.',
      steps: [
        { label: 'Start', text: 'Start at −2' },
        { label: 'Move', text: 'Jump 4 steps LEFT (−4)' },
        { label: 'Final Answer', text: '−6' }
      ],
      distractors: [{ text: '+2', why: 'Subtracting 4 moves left to −6.' }]
    },
    {
      id: 'c10_l2_4', level: 2, tag: 'Integers · Add',
      question: 'Evaluate: (−8) + 3.',
      shape: { type: 'number_line', start: -8, move: 3, min: -9, max: 0 },
      hint: 'Different signs: subtract numbers (8 − 3 = 5) and keep sign of bigger (8 → −).',
      steps: [
        { label: 'Given', text: '(−8) + 3' },
        { label: 'Move Right', text: 'Jump 3 steps RIGHT from −8' },
        { label: 'Final Answer', text: '−5' }
      ],
      distractors: [{ text: '−11', why: 'Adding +3 moves right, reducing the negative.' }]
    },
    {
      id: 'c10_l2_5', level: 2, tag: 'Integers · Subtract',
      question: 'Evaluate: (−3) − (−6).',
      shape: { type: 'number_line', start: -3, move: 6, min: -5, max: 5 },
      hint: '−(−6) becomes +6.',
      steps: [
        { label: 'Given', text: '(−3) − (−6)' },
        { label: 'Simplify Signs', text: '−3 + 6' },
        { label: 'Final Answer', text: '+3' }
      ],
      distractors: [{ text: '−9', why: 'Double negative becomes positive: +6.' }]
    },
    {
      id: 'c10_l2_6', level: 2, tag: 'Integers · Predecessor',
      question: 'What is the predecessor of −7?',
      shape: { type: 'number_line', start: -7, move: -1, min: -9, max: -2 },
      hint: 'Predecessor means subtract 1 (move 1 step LEFT).',
      steps: [
        { label: 'Given', text: 'Number = −7' },
        { label: 'Subtract 1', text: '−7 − 1' },
        { label: 'Final Answer', text: '−8' }
      ],
      distractors: [{ text: '−6', why: '−6 is the successor (1 step right).' }]
    },
    {
      id: 'c10_l2_7', level: 2, tag: 'Integers · Missing',
      question: 'Find the missing integer: (−4) + ? = 2.',
      shape: { type: 'number_line', start: -4, move: 6, min: -5, max: 4 },
      hint: 'Count how many steps RIGHT from −4 to reach +2.',
      steps: [
        { label: 'Given', text: '(−4) + ? = 2' },
        { label: 'Count Jump', text: '2 − (−4) = 2 + 4' },
        { label: 'Final Answer', text: '+6' }
      ],
      distractors: [{ text: '−2', why: '(−4) + (−2) = −6, not +2.' }]
    },
    {
      id: 'c10_l2_8', level: 2, tag: 'Integers · Chain',
      question: 'Evaluate: 5 + (−2) − 4.',
      shape: { type: 'number_line', start: 5, move: -6, min: -3, max: 6 },
      hint: 'Solve left to right: first 5 − 2 = 3, then 3 − 4.',
      steps: [
        { label: 'First Part', text: '5 + (−2) = 3' },
        { label: 'Second Part', text: '3 − 4' },
        { label: 'Final Answer', text: '−1' }
      ],
      distractors: [{ text: '+1', why: '3 − 4 goes 1 step below zero.' }]
    },
    {
      id: 'c10_l2_9', level: 2, tag: 'Integers · Missing',
      question: 'Find the missing integer: 3 − ? = 7.',
      shape: { type: 'number_line', start: 3, move: 4, min: 0, max: 8 },
      hint: 'To go from 3 UP to 7 by subtracting, subtract a negative!',
      steps: [
        { label: 'Given', text: '3 − ? = 7' },
        { label: 'Rewrite', text: '3 + 4 = 7 → 3 − (−4) = 7' },
        { label: 'Final Answer', text: '−4' }
      ],
      distractors: [{ text: '+4', why: '3 − 4 = −1, not 7.' }]
    },
    {
      id: 'c10_l2_10', level: 2, tag: 'Integers · Chain',
      question: 'Evaluate: (−3) + (−2) + 6.',
      shape: { type: 'number_line', start: -5, move: 6, min: -6, max: 3 },
      hint: 'Combine negatives first: (−3) + (−2) = −5.',
      steps: [
        { label: 'Combine Negatives', text: '(−3) + (−2) = −5' },
        { label: 'Add Positive', text: '−5 + 6' },
        { label: 'Final Answer', text: '+1' }
      ],
      distractors: [{ text: '−1', why: '−5 + 6 lands 1 step RIGHT of zero.' }]
    },

    // LEVEL 3: BOSS (10 Questions)
    {
      id: 'c10_l3_1', level: 3, tag: 'Word · Temperature',
      question: 'The temperature was −3°C in the morning and rose by 8°C by noon. What is the new temperature?',
      shape: { type: 'number_line', start: -3, move: 8, min: -5, max: 7 },
      hint: 'Rising means adding +8.',
      steps: [
        { label: 'Given', text: 'Morning = −3°C, Rise = +8°C' },
        { label: 'Expression', text: '−3 + 8' },
        { label: 'Final Answer', text: '+5°C' }
      ],
      distractors: [{ text: '−11°C', why: 'Rising temperature moves RIGHT (add +8).' }]
    },
    {
      id: 'c10_l3_2', level: 3, tag: 'Word · Elevator',
      question: 'An elevator is at Floor 2. It goes down 5 floors, then up 1 floor. Which floor is it on?',
      shape: { type: 'number_line', start: 2, move: -4, min: -4, max: 4 },
      hint: 'Down = subtract, Up = add.',
      steps: [
        { label: 'Go Down', text: '2 − 5 = −3' },
        { label: 'Go Up', text: '−3 + 1' },
        { label: 'Final Answer', text: 'Floor −2 (2nd basement)' }
      ],
      distractors: [{ text: 'Floor −4', why: 'Going UP 1 floor from −3 brings you to −2.' }]
    },
    {
      id: 'c10_l3_3', level: 3, tag: 'Word · Temperature',
      question: 'The temperature dropped from 4°C to −5°C. What was the total change in temperature?',
      shape: { type: 'number_line', start: 4, move: -9, min: -6, max: 5 },
      hint: 'Change = Final − Initial = (−5) − 4.',
      steps: [
        { label: 'Given', text: 'Start = 4°C, End = −5°C' },
        { label: 'Difference', text: '(−5) − 4 = −9' },
        { label: 'Final Answer', text: 'Dropped by 9°C (−9°C)' }
      ],
      distractors: [{ text: '−1°C', why: 'Count across zero: 4 down to 0 is 4, then 0 to −5 is 5 (total 9).' }]
    },
    {
      id: 'c10_l3_4', level: 3, tag: 'Word · Bank',
      question: 'Your balance is −₹50 (overdraft). You deposit ₹120. What is your new balance?',
      shape: { type: 'number_line', start: -5, move: 12, min: -6, max: 8 },
      hint: 'Deposit adds +120 to −50.',
      steps: [
        { label: 'Given', text: 'Start = −₹50, Deposit = +₹120' },
        { label: 'Compute', text: '−50 + 120 = 70' },
        { label: 'Final Answer', text: '+₹70' }
      ],
      distractors: [{ text: '₹170', why: '₹50 clears the overdraft first.' }]
    },
    {
      id: 'c10_l3_5', level: 3, tag: 'Integers · Chain',
      question: 'Evaluate: (−6) − (−4) + (−3).',
      shape: { type: 'number_line', start: -6, move: 1, min: -8, max: 0 },
      hint: 'Simplify signs first: −6 + 4 − 3.',
      steps: [
        { label: 'Simplify Signs', text: '−6 + 4 − 3' },
        { label: 'Left to Right', text: '(−6 + 4) = −2, then −2 − 3' },
        { label: 'Final Answer', text: '−5' }
      ],
      distractors: [{ text: '−13', why: '−(−4) becomes +4.' }]
    },
    {
      id: 'c10_l3_6', level: 3, tag: 'Word · Submarine',
      question: 'A submarine is at −20 m below sea level. It rises 7 m and then dives 5 m. What is its final depth?',
      shape: { type: 'number_line', start: -20, move: 2, min: -22, max: -10 },
      hint: 'Rising = +7, diving = −5.',
      steps: [
        { label: 'Rise', text: '−20 + 7 = −13 m' },
        { label: 'Dive', text: '−13 − 5 = −18' },
        { label: 'Final Answer', text: '−18 m (18 m below sea level)' }
      ],
      distractors: [{ text: '−32 m', why: 'Rising moves toward 0 (+7).' }]
    },
    {
      id: 'c10_l3_7', level: 3, tag: 'Integers · Subtract',
      question: 'Subtract (−5) from (−2).',
      shape: { type: 'number_line', start: -2, move: 5, min: -6, max: 5 },
      hint: '"Subtract A from B" means B − A = (−2) − (−5).',
      steps: [
        { label: 'Set Up', text: '(−2) − (−5)' },
        { label: 'Simplify Signs', text: '−2 + 5' },
        { label: 'Final Answer', text: '+3' }
      ],
      distractors: [{ text: '−3', why: 'Order matters: (−2) − (−5), not (−5) − (−2).' }]
    },
    {
      id: 'c10_l3_8', level: 3, tag: 'Integers · Chain',
      question: 'Evaluate: 10 − (−3) − 15.',
      shape: { type: 'number_line', start: 10, move: -12, min: -4, max: 14 },
      hint: '10 − (−3) = 13, then 13 − 15.',
      steps: [
        { label: 'Simplify Signs', text: '10 + 3 − 15' },
        { label: 'Add First', text: '13 − 15' },
        { label: 'Final Answer', text: '−2' }
      ],
      distractors: [{ text: '−8', why: '−(−3) becomes +3, so 10 + 3 = 13.' }]
    },
    {
      id: 'c10_l3_9', level: 3, tag: 'Word · Quiz Score',
      question: 'A quiz gives +5 for right and −2 for wrong. You get 2 right and 3 wrong. Total score?',
      shape: { type: 'number_line', start: 10, move: -6, min: 0, max: 12 },
      hint: 'Right = 2 × 5 = 10, Wrong = 3 × (−2) = −6.',
      steps: [
        { label: 'Right Answers', text: '2 × (+5) = +10' },
        { label: 'Wrong Answers', text: '3 × (−2) = −6' },
        { label: 'Total', text: '10 + (−6) = 4' },
        { label: 'Final Answer', text: '+4 points' }
      ],
      distractors: [{ text: '16 points', why: 'Wrong answers subtract points.' }]
    },
    {
      id: 'c10_l3_10', level: 3, tag: 'Integers · Difference',
      question: 'Find the distance between −4 and +5 on the number line.',
      shape: { type: 'number_line', start: -4, move: 9, min: -5, max: 6 },
      hint: 'Distance = Higher − Lower = 5 − (−4).',
      steps: [
        { label: 'Formula', text: 'Distance = 5 − (−4)' },
        { label: 'Simplify', text: '5 + 4 = 9' },
        { label: 'Final Answer', text: '9 units' }
      ],
      distractors: [{ text: '1 unit', why: 'Cross zero: 4 units to 0 plus 5 units to 5 = 9.' }]
    }
  ]
};
