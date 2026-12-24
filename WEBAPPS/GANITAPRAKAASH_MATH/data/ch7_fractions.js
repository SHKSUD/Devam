window.STEP_SOLVER_DATA = window.STEP_SOLVER_DATA || {};
window.STEP_SOLVER_DATA['7'] = {
  chapterNum: 7,
  title: 'Step-by-Step Math Solver · Ch 7 Fractions',
  subtitle: 'Visual fraction bars, equivalent fractions, compare, add & subtract — exact minimum steps.',
  problems: [
    // LEVEL 1: STARTER (10 Questions)
    {
      id: 'c7_l1_1', level: 1, tag: 'Fraction · Identify',
      question: 'A chocolate bar has 8 equal pieces. You eat 3 pieces. What fraction did you eat?',
      shape: { type: 'fraction_bar', num: 3, den: 8, label: '3 out of 8' },
      hint: 'Fraction = (Parts taken) ÷ (Total equal parts).',
      steps: [
        { label: 'Given', text: 'Taken = 3, Total equal parts = 8' },
        { label: 'Formula', text: 'Fraction = Numerator / Denominator' },
        { label: 'Final Answer', text: '3/8' }
      ],
      distractors: [{ text: '8/3', why: 'Total equal parts go on the bottom (denominator).' }]
    },
    {
      id: 'c7_l1_2', level: 1, tag: 'Fraction · Simplify',
      question: 'Simplify the fraction 4/8 to its lowest form.',
      shape: { type: 'fraction_bar', num: 4, den: 8, label: '4/8 = ?' },
      hint: 'Divide both numerator and denominator by their HCF (4).',
      steps: [
        { label: 'Given', text: '4/8' },
        { label: 'Find HCF', text: 'HCF of 4 and 8 = 4' },
        { label: 'Divide Both', text: '(4 ÷ 4) / (8 ÷ 4) = 1/2' },
        { label: 'Final Answer', text: '1/2' }
      ],
      distractors: [{ text: '2/4', why: '2/4 can still be divided by 2. Lowest form is 1/2.' }]
    },
    {
      id: 'c7_l1_3', level: 1, tag: 'Like Fractions · Add',
      question: 'Add the like fractions: 2/7 + 3/7.',
      shape: { type: 'fraction_bar', num: 2, den: 7, num2: 3, den2: 7, op: '+' },
      hint: 'Denominators are equal, so just add the numerators!',
      steps: [
        { label: 'Given', text: '2/7 + 3/7 (same denominator 7)' },
        { label: 'Add Numerators', text: '(2 + 3) / 7' },
        { label: 'Final Answer', text: '5/7' }
      ],
      distractors: [{ text: '5/14', why: 'Never add the denominators of like fractions!' }]
    },
    {
      id: 'c7_l1_4', level: 1, tag: 'Like Fractions · Subtract',
      question: 'Subtract: 6/9 − 2/9.',
      shape: { type: 'fraction_bar', num: 6, den: 9, num2: 2, den2: 9, op: '−' },
      hint: 'Keep the denominator 9 and subtract the numerators.',
      steps: [
        { label: 'Given', text: '6/9 − 2/9 (same denominator 9)' },
        { label: 'Subtract Numerators', text: '(6 − 2) / 9' },
        { label: 'Final Answer', text: '4/9' }
      ],
      distractors: [{ text: '4/0', why: 'Do not subtract denominators!' }]
    },
    {
      id: 'c7_l1_5', level: 1, tag: 'Equivalent · Fraction',
      question: 'Find the missing number: 1/3 = ?/9.',
      shape: { type: 'fraction_bar', num: 1, den: 3, num2: 3, den2: 9, op: '=' },
      hint: '3 × 3 = 9, so multiply the numerator by 3 as well.',
      steps: [
        { label: 'Given', text: '1/3 = ?/9' },
        { label: 'Scale Factor', text: '9 ÷ 3 = 3' },
        { label: 'Multiply Top', text: '1 × 3 = 3' },
        { label: 'Final Answer', text: '3/9 (missing number is 3)' }
      ],
      distractors: [{ text: '1 + 6 = 7/9', why: 'Multiply top and bottom, do not add!' }]
    },
    {
      id: 'c7_l1_6', level: 1, tag: 'Compare · Like',
      question: 'Which is greater: 5/8 or 3/8?',
      shape: { type: 'fraction_bar', num: 5, den: 8, num2: 3, den2: 8, op: 'vs' },
      hint: 'Same denominator: bigger numerator means bigger fraction.',
      steps: [
        { label: 'Given', text: 'Compare 5/8 and 3/8' },
        { label: 'Compare Tops', text: '5 > 3 (same denominator 8)' },
        { label: 'Final Answer', text: '5/8 > 3/8' }
      ],
      distractors: [{ text: '3/8 > 5/8', why: '5 parts out of 8 is more than 3 parts out of 8.' }]
    },
    {
      id: 'c7_l1_7', level: 1, tag: 'Fraction · Simplify',
      question: 'Reduce 6/10 to its simplest form.',
      shape: { type: 'fraction_bar', num: 6, den: 10, label: '6/10 = ?' },
      hint: 'Both 6 and 10 are even — divide by 2.',
      steps: [
        { label: 'Given', text: '6/10' },
        { label: 'Find HCF', text: 'HCF(6, 10) = 2' },
        { label: 'Divide Both', text: '(6 ÷ 2) / (10 ÷ 2) = 3/5' },
        { label: 'Final Answer', text: '3/5' }
      ],
      distractors: [{ text: '4/8', why: 'Subtracting 2 from top and bottom changes the fraction.' }]
    },
    {
      id: 'c7_l1_8', level: 1, tag: 'Like Fractions · Add',
      question: 'Add: 1/6 + 2/6 and simplify.',
      shape: { type: 'fraction_bar', num: 1, den: 6, num2: 2, den2: 6, op: '+' },
      hint: 'Add tops first (3/6), then reduce to lowest form.',
      steps: [
        { label: 'Given', text: '1/6 + 2/6' },
        { label: 'Add Numerators', text: '(1 + 2) / 6 = 3/6' },
        { label: 'Simplify', text: '3/6 = 1/2' },
        { label: 'Final Answer', text: '1/2' }
      ],
      distractors: [{ text: '3/12', why: 'Never add the denominators!' }]
    },
    {
      id: 'c7_l1_9', level: 1, tag: 'Fraction · Whole',
      question: 'What is 1 whole minus 3/5?',
      shape: { type: 'fraction_bar', num: 5, den: 5, num2: 3, den2: 5, op: '−' },
      hint: 'Write 1 whole as 5/5 first.',
      steps: [
        { label: 'Given', text: '1 − 3/5' },
        { label: 'Rewrite 1', text: '1 = 5/5' },
        { label: 'Subtract', text: '5/5 − 3/5 = 2/5' },
        { label: 'Final Answer', text: '2/5' }
      ],
      distractors: [{ text: '2/1', why: 'The denominator stays 5.' }]
    },
    {
      id: 'c7_l1_10', level: 1, tag: 'Equivalent · Fraction',
      question: 'Write an equivalent fraction of 2/5 with denominator 10.',
      shape: { type: 'fraction_bar', num: 2, den: 5, num2: 4, den2: 10, op: '=' },
      hint: 'Multiply both numerator and denominator by 2.',
      steps: [
        { label: 'Given', text: '2/5 = ?/10' },
        { label: 'Scale Factor', text: '10 ÷ 5 = 2' },
        { label: 'Multiply Both', text: '(2 × 2) / (5 × 2) = 4/10' },
        { label: 'Final Answer', text: '4/10' }
      ],
      distractors: [{ text: '7/10', why: 'Multiply top and bottom by 2, do not add 5.' }]
    },

    // LEVEL 2: BUILDER (10 Questions)
    {
      id: 'c7_l2_1', level: 2, tag: 'Unlike · Add',
      question: 'Add: 1/2 + 1/4.',
      shape: { type: 'fraction_bar', num: 1, den: 2, num2: 1, den2: 4, op: '+' },
      hint: 'Convert 1/2 to 2/4 so both denominators match.',
      steps: [
        { label: 'LCM', text: 'LCM of 2 and 4 = 4' },
        { label: 'Convert', text: '1/2 = 2/4' },
        { label: 'Add', text: '2/4 + 1/4 = 3/4' },
        { label: 'Final Answer', text: '3/4' }
      ],
      distractors: [{ text: '2/6', why: 'You must find a common denominator first.' }]
    },
    {
      id: 'c7_l2_2', level: 2, tag: 'Unlike · Subtract',
      question: 'Subtract: 3/4 − 1/2.',
      shape: { type: 'fraction_bar', num: 3, den: 4, num2: 1, den2: 2, op: '−' },
      hint: 'Rewrite 1/2 as 2/4 before subtracting.',
      steps: [
        { label: 'LCM', text: 'LCM of 4 and 2 = 4' },
        { label: 'Convert', text: '1/2 = 2/4' },
        { label: 'Subtract', text: '3/4 − 2/4 = 1/4' },
        { label: 'Final Answer', text: '1/4' }
      ],
      distractors: [{ text: '2/2', why: 'Do not subtract denominators.' }]
    },
    {
      id: 'c7_l2_3', level: 2, tag: 'Compare · Unlike',
      question: 'Which is greater: 2/3 or 3/6?',
      shape: { type: 'fraction_bar', num: 2, den: 3, num2: 3, den2: 6, op: 'vs' },
      hint: 'Convert 2/3 to denominator 6 (4/6).',
      steps: [
        { label: 'LCM', text: 'LCM(3, 6) = 6' },
        { label: 'Convert', text: '2/3 = 4/6' },
        { label: 'Compare', text: '4/6 > 3/6' },
        { label: 'Final Answer', text: '2/3 is greater' }
      ],
      distractors: [{ text: '3/6 > 2/3', why: '2/3 equals 4/6, which is bigger than 3/6.' }]
    },
    {
      id: 'c7_l2_4', level: 2, tag: 'Improper → Mixed',
      question: 'Convert the improper fraction 7/3 into a mixed fraction.',
      shape: { type: 'fraction_bar', num: 7, den: 3, label: '7 ÷ 3' },
      hint: 'Divide 7 by 3: quotient is the whole part, remainder is the top.',
      steps: [
        { label: 'Given', text: '7/3' },
        { label: 'Divide', text: '7 ÷ 3 = 2 remainder 1' },
        { label: 'Write Mixed', text: 'Quotient (Remainder / Divisor)' },
        { label: 'Final Answer', text: '2 1/3' }
      ],
      distractors: [{ text: '1 2/3', why: 'Quotient (2) goes in front as the whole number.' }]
    },
    {
      id: 'c7_l2_5', level: 2, tag: 'Mixed → Improper',
      question: 'Convert the mixed fraction 2 3/5 into an improper fraction.',
      shape: { type: 'fraction_bar', num: 13, den: 5, label: '2 × 5 + 3' },
      hint: 'Numerator = (Whole × Denominator) + Numerator.',
      steps: [
        { label: 'Given', text: '2 3/5' },
        { label: 'Formula', text: '(2 × 5 + 3) / 5' },
        { label: 'Compute', text: '(10 + 3) / 5 = 13/5' },
        { label: 'Final Answer', text: '13/5' }
      ],
      distractors: [{ text: '10/5', why: 'Remember to add the numerator 3.' }]
    },
    {
      id: 'c7_l2_6', level: 2, tag: 'Unlike · Add',
      question: 'Add: 1/3 + 1/6.',
      shape: { type: 'fraction_bar', num: 1, den: 3, num2: 1, den2: 6, op: '+' },
      hint: '1/3 = 2/6. Now add 2/6 + 1/6 and simplify.',
      steps: [
        { label: 'LCM', text: 'LCM(3, 6) = 6' },
        { label: 'Convert', text: '1/3 = 2/6' },
        { label: 'Add & Simplify', text: '2/6 + 1/6 = 3/6 = 1/2' },
        { label: 'Final Answer', text: '1/2' }
      ],
      distractors: [{ text: '2/9', why: 'Find LCM first, never add denominators.' }]
    },
    {
      id: 'c7_l2_7', level: 2, tag: 'Fraction of Number',
      question: 'Find 1/4 of 20 apples.',
      shape: { type: 'fraction_bar', num: 1, den: 4, label: '20 ÷ 4' },
      hint: 'Divide 20 into 4 equal groups.',
      steps: [
        { label: 'Given', text: '1/4 of 20' },
        { label: 'Replace "of"', text: '(1/4) × 20 = 20 ÷ 4' },
        { label: 'Final Answer', text: '5 apples' }
      ],
      distractors: [{ text: '80 apples', why: '1/4 means divide by 4, not multiply.' }]
    },
    {
      id: 'c7_l2_8', level: 2, tag: 'Fraction of Number',
      question: 'Find 2/3 of 18 metres.',
      shape: { type: 'fraction_bar', num: 2, den: 3, label: '2/3 of 18' },
      hint: 'First find 1/3 of 18, then multiply by 2.',
      steps: [
        { label: 'Given', text: '2/3 of 18 m' },
        { label: 'Find 1 Part', text: '18 ÷ 3 = 6 m' },
        { label: 'Take 2 Parts', text: '6 × 2 = 12' },
        { label: 'Final Answer', text: '12 m' }
      ],
      distractors: [{ text: '6 m', why: '6 m is only 1/3. Multiply by 2 for 2/3.' }]
    },
    {
      id: 'c7_l2_9', level: 2, tag: 'Unlike · Subtract',
      question: 'Subtract: 5/6 − 1/3.',
      shape: { type: 'fraction_bar', num: 5, den: 6, num2: 1, den2: 3, op: '−' },
      hint: 'Convert 1/3 to 2/6 first.',
      steps: [
        { label: 'LCM', text: 'LCM(6, 3) = 6' },
        { label: 'Convert', text: '1/3 = 2/6' },
        { label: 'Subtract & Simplify', text: '5/6 − 2/6 = 3/6 = 1/2' },
        { label: 'Final Answer', text: '1/2' }
      ],
      distractors: [{ text: '4/3', why: 'Do not subtract denominators.' }]
    },
    {
      id: 'c7_l2_10', level: 2, tag: 'Simplify · Big',
      question: 'Simplify 12/18 to its lowest terms.',
      shape: { type: 'fraction_bar', num: 12, den: 18, label: 'HCF = 6' },
      hint: 'Divide both by 6 (their HCF).',
      steps: [
        { label: 'Given', text: '12/18' },
        { label: 'Find HCF', text: 'HCF(12, 18) = 6' },
        { label: 'Divide Both', text: '(12 ÷ 6) / (18 ÷ 6) = 2/3' },
        { label: 'Final Answer', text: '2/3' }
      ],
      distractors: [{ text: '6/9', why: '6/9 can still be divided by 3. Lowest form is 2/3.' }]
    },

    // LEVEL 3: BOSS (10 Questions)
    {
      id: 'c7_l3_1', level: 3, tag: 'Unlike · LCM',
      question: 'Add: 1/3 + 1/4.',
      shape: { type: 'fraction_bar', num: 1, den: 3, num2: 1, den2: 4, op: '+' },
      hint: 'LCM of 3 and 4 is 12. Convert both fractions first!',
      steps: [
        { label: 'LCM', text: 'LCM(3, 4) = 12' },
        { label: 'Convert', text: '1/3 = 4/12,  1/4 = 3/12' },
        { label: 'Add', text: '4/12 + 3/12 = 7/12' },
        { label: 'Final Answer', text: '7/12' }
      ],
      distractors: [{ text: '2/7', why: 'Never add tops and bottoms directly!' }]
    },
    {
      id: 'c7_l3_2', level: 3, tag: 'Unlike · LCM',
      question: 'Subtract: 3/4 − 2/5.',
      shape: { type: 'fraction_bar', num: 3, den: 4, num2: 2, den2: 5, op: '−' },
      hint: 'LCM of 4 and 5 is 20.',
      steps: [
        { label: 'LCM', text: 'LCM(4, 5) = 20' },
        { label: 'Convert', text: '3/4 = 15/20,  2/5 = 8/20' },
        { label: 'Subtract', text: '15/20 − 8/20 = 7/20' },
        { label: 'Final Answer', text: '7/20' }
      ],
      distractors: [{ text: '1/1', why: 'Convert to common denominator 20 first.' }]
    },
    {
      id: 'c7_l3_3', level: 3, tag: 'Word Problem · Pizza',
      question: 'Ria ate 1/3 of a pizza and Kabir ate 1/6 of it. How much pizza is LEFT?',
      shape: { type: 'fraction_bar', num: 1, den: 2, label: '1 − eaten' },
      hint: 'Add eaten parts first (1/3 + 1/6 = 1/2), then subtract from 1.',
      steps: [
        { label: 'Total Eaten', text: '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2' },
        { label: 'Subtract from 1', text: '1 − 1/2 = 1/2' },
        { label: 'Final Answer', text: '1/2 of the pizza is left' }
      ],
      distractors: [{ text: '2/9 left', why: 'Add using LCM 6 first.' }]
    },
    {
      id: 'c7_l3_4', level: 3, tag: 'Mixed · Add',
      question: 'Add the mixed fractions: 1 1/2 + 2 1/4.',
      shape: { type: 'fraction_bar', num: 3, den: 4, label: 'Whole + Part' },
      hint: 'Add wholes (1+2=3) and fractions (1/2+1/4=3/4).',
      steps: [
        { label: 'Add Wholes', text: '1 + 2 = 3' },
        { label: 'Add Fractions', text: '1/2 + 1/4 = 2/4 + 1/4 = 3/4' },
        { label: 'Combine', text: '3 + 3/4 = 3 3/4' },
        { label: 'Final Answer', text: '3 3/4' }
      ],
      distractors: [{ text: '3 2/6', why: 'Convert 1/2 to 2/4 before adding.' }]
    },
    {
      id: 'c7_l3_5', level: 3, tag: 'Word Problem · Ribbon',
      question: 'A ribbon is 2 1/2 m long. If you cut 3/4 m from it, how much is left?',
      shape: { type: 'fraction_bar', num: 7, den: 4, label: '10/4 − 3/4' },
      hint: 'Convert 2 1/2 to 5/2 = 10/4 first.',
      steps: [
        { label: 'Convert Mixed', text: '2 1/2 = 5/2 = 10/4 m' },
        { label: 'Subtract', text: '10/4 − 3/4 = 7/4 m' },
        { label: 'To Mixed', text: '7/4 = 1 3/4' },
        { label: 'Final Answer', text: '1 3/4 m left' }
      ],
      distractors: [{ text: '2 2/2 m', why: 'Convert to common denominator 4 before subtracting.' }]
    },
    {
      id: 'c7_l3_6', level: 3, tag: 'Word Problem · Distance',
      question: 'A boy walks 2/5 km to the shop and 1/2 km to school. Total distance walked?',
      shape: { type: 'fraction_bar', num: 9, den: 10, label: 'LCM = 10' },
      hint: 'LCM of 5 and 2 is 10.',
      steps: [
        { label: 'LCM', text: 'LCM(5, 2) = 10' },
        { label: 'Convert', text: '2/5 = 4/10,  1/2 = 5/10' },
        { label: 'Add', text: '4/10 + 5/10 = 9/10' },
        { label: 'Final Answer', text: '9/10 km' }
      ],
      distractors: [{ text: '3/7 km', why: 'Use LCM 10, do not add denominators.' }]
    },
    {
      id: 'c7_l3_7', level: 3, tag: 'Compare · LCM',
      question: 'Which is greater: 3/4 or 5/6?',
      shape: { type: 'fraction_bar', num: 3, den: 4, num2: 5, den2: 6, op: 'vs' },
      hint: 'LCM of 4 and 6 is 12.',
      steps: [
        { label: 'LCM', text: 'LCM(4, 6) = 12' },
        { label: 'Convert', text: '3/4 = 9/12,  5/6 = 10/12' },
        { label: 'Compare', text: '10/12 > 9/12' },
        { label: 'Final Answer', text: '5/6 is greater' }
      ],
      distractors: [{ text: '3/4 > 5/6', why: '9/12 is less than 10/12.' }]
    },
    {
      id: 'c7_l3_8', level: 3, tag: 'Fraction of Money',
      question: 'You have ₹120 and spend 3/5 of it. How much money is LEFT?',
      shape: { type: 'fraction_bar', num: 2, den: 5, label: '2/5 left' },
      hint: 'Spent = 3/5 of 120 = ₹72. Subtract from ₹120.',
      steps: [
        { label: 'Find Spent', text: '(3/5) × 120 = 3 × 24 = ₹72' },
        { label: 'Money Left', text: '120 − 72 = 48' },
        { label: 'Final Answer', text: '₹48 left' }
      ],
      distractors: [{ text: '₹72 left', why: '₹72 is what you SPENT, not what is left.' }]
    },
    {
      id: 'c7_l3_9', level: 3, tag: 'Mixed · Subtract',
      question: 'Subtract: 3 1/2 − 1 3/4.',
      shape: { type: 'fraction_bar', num: 7, den: 4, label: '14/4 − 7/4' },
      hint: 'Convert both to improper fractions with denominator 4.',
      steps: [
        { label: 'Improper', text: '3 1/2 = 7/2 = 14/4,  1 3/4 = 7/4' },
        { label: 'Subtract', text: '14/4 − 7/4 = 7/4' },
        { label: 'To Mixed', text: '7/4 = 1 3/4' },
        { label: 'Final Answer', text: '1 3/4' }
      ],
      distractors: [{ text: '2 2/2', why: 'Convert to denominator 4 first so you can subtract safely.' }]
    },
    {
      id: 'c7_l3_10', level: 3, tag: 'Word Problem · Book',
      question: 'A book has 100 pages. You read 1/4 on Day 1 and 2/5 on Day 2. How many pages are LEFT?',
      shape: { type: 'fraction_bar', num: 35, den: 100, label: '100 − 65' },
      hint: 'Day 1 = 25 pages, Day 2 = 40 pages.',
      steps: [
        { label: 'Day 1', text: '1/4 of 100 = 25 pages' },
        { label: 'Day 2', text: '2/5 of 100 = 40 pages' },
        { label: 'Total Read', text: '25 + 40 = 65 pages' },
        { label: 'Pages Left', text: '100 − 65 = 35' },
        { label: 'Final Answer', text: '35 pages left' }
      ],
      distractors: [{ text: '65 pages left', why: '65 is the total pages read, not left.' }]
    }
  ]
};
