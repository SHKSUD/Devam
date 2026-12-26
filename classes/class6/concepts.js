/**
 * Class VI — key concepts, chapter by chapter.
 *
 * Shape:  concepts[SUBJECT_ID][chapterNumber] = [ concept, ... ]
 * concept = {
 *   id:       unique within the class (e.g. 'm1-sequences')
 *   section:  textbook section number, so the student can find it in the PDF
 *   title:    name of the idea
 *   idea:     the big idea in one sentence
 *   explain:  2–3 sentences in simple words
 *   example:  a worked example
 *   check:    [{ q, options, correct (index), why }]  — getting all right marks the concept mastered
 * }
 * Written from the NCERT Ganita Prakash (2026–27 reprint) chapters in ALL_CHAPTERS/.
 * Add other subjects the same way, e.g. SCIENCE: { 1: [...] }.
 */
(function () {
  const concepts = {
    MATH: {
      1: [
        {
          id: 'm1-sequences', section: '1.2', title: 'Number sequences',
          idea: 'A sequence is a list of numbers that follows a rule.',
          explain: 'Counting numbers, odd numbers, even numbers, square numbers (1, 4, 9, 16…), cube numbers (1, 8, 27, 64…) and triangular numbers (1, 3, 6, 10…) are famous sequences. Once you find the rule, you can predict the next term.',
          example: 'Virahānka numbers: 1, 2, 3, 5, 8, 13, … — each term is the sum of the two before it, so the next is 8 + 13 = 21.',
          check: [
            { q: 'What comes next: 1, 3, 6, 10, 15, …?', options: ['18', '20', '21', '25'], correct: 2, why: 'Triangular numbers grow by 2, 3, 4, 5, … so next we add 6: 15 + 6 = 21.' },
            { q: 'What comes next: 1, 2, 4, 8, 16, …?', options: ['24', '32', '20', '30'], correct: 1, why: 'Each term doubles (powers of 2): 16 × 2 = 32.' }
          ]
        },
        {
          id: 'm1-visualise', section: '1.3', title: 'Seeing sequences as pictures',
          idea: 'Drawing a sequence with dots or shapes shows why it has its name.',
          explain: 'Square numbers make dot squares (1, 2×2, 3×3…). Triangular numbers make dot triangles. Cube numbers make stacks of small cubes. The picture explains the pattern.',
          example: '16 dots can be arranged as a 4 × 4 square, so 16 is a square number.',
          check: [
            { q: 'Which number can be drawn as a perfect dot square?', options: ['12', '18', '25', '30'], correct: 2, why: '25 = 5 × 5, so it makes a 5-by-5 dot square.' }
          ]
        },
        {
          id: 'm1-relations', section: '1.4', title: 'Links between sequences',
          idea: 'Different sequences are connected — adding one kind can give another.',
          explain: 'Adding consecutive odd numbers starting from 1 always gives a square number. Adding two consecutive triangular numbers also gives a square number. Pictures help prove why.',
          example: '1 + 3 + 5 + 7 = 16 = 4 × 4. Four odd numbers give the 4th square number.',
          check: [
            { q: '1 + 3 + 5 + 7 + 9 + 11 = ?', options: ['30', '36', '42', '49'], correct: 1, why: 'Six odd numbers from 1 add up to 6 × 6 = 36.' },
            { q: 'Adding the triangular numbers 6 and 10 gives…', options: ['a cube number', 'a square number (16)', 'an odd number', 'a triangular number'], correct: 1, why: '6 + 10 = 16 = 4 × 4, a square number.' }
          ]
        },
        {
          id: 'm1-shapes', section: '1.5–1.6', title: 'Patterns in shapes',
          idea: 'Shape sequences hide number sequences inside them.',
          explain: 'Regular polygons have 3, 4, 5, 6… sides (counting numbers). In complete graphs, where every pair of dots is joined, the number of lines is 0, 1, 3, 6, 10… (triangular numbers). In the Koch snowflake each step multiplies the number of sides by 4.',
          example: '5 dots, each joined to every other dot, need 10 lines — the 4th triangular number.',
          check: [
            { q: 'Koch snowflake: 3 sides, then 12, then 48. What comes next?', options: ['96', '144', '192', '60'], correct: 2, why: 'Each step multiplies the sides by 4: 48 × 4 = 192.' }
          ]
        }
      ],
      2: [
        {
          id: 'm2-point-line', section: '2.1–2.4', title: 'Point, line segment, line and ray',
          idea: 'Geometry starts with points; joining them gives segments, lines and rays.',
          explain: 'A point shows an exact location. A line segment joins two points and has two endpoints — it is the shortest path between them. A line goes on forever in both directions. A ray starts at one point and goes on forever in one direction.',
          example: 'A torch beam is like a ray: it starts at the torch and keeps going.',
          check: [
            { q: 'Which has exactly one endpoint?', options: ['Line', 'Line segment', 'Ray', 'Point'], correct: 2, why: 'A ray starts at one endpoint and extends without end in one direction.' }
          ]
        },
        {
          id: 'm2-angle', section: '2.5–2.7', title: 'What an angle is',
          idea: 'An angle is formed by two rays from one point, and measures the amount of turn.',
          explain: 'The common starting point is the vertex and the two rays are the arms. The size of an angle is how much one arm turns to reach the other — not how long the arms are drawn.',
          example: 'Opening a door from closed to half-open makes a bigger angle than opening it a little.',
          check: [
            { q: 'If you draw the arms of an angle longer, the angle…', options: ['gets bigger', 'gets smaller', 'stays the same', 'becomes 90°'], correct: 2, why: 'The angle measures turn between the arms, not their length.' }
          ]
        },
        {
          id: 'm2-measure', section: '2.8–2.10', title: 'Measuring angles in degrees',
          idea: 'A full turn is 360°; we measure angles with a protractor.',
          explain: 'A half turn (straight angle) is 180° and a quarter turn (right angle) is 90°. Place the protractor centre on the vertex, line up one arm with 0°, and read where the other arm crosses the scale.',
          example: 'The hands of a clock at 3 o\'clock make a right angle: 90°.',
          check: [
            { q: 'How many degrees in a straight angle?', options: ['90°', '180°', '270°', '360°'], correct: 1, why: 'A straight angle is half a full turn: 360° ÷ 2 = 180°.' }
          ]
        },
        {
          id: 'm2-types', section: '2.11', title: 'Types of angles',
          idea: 'Angles are named by their size compared with 90° and 180°.',
          explain: 'Acute: less than 90°. Right: exactly 90°. Obtuse: between 90° and 180°. Straight: exactly 180°. Reflex: more than 180° but less than 360°.',
          example: '120° is obtuse; 45° is acute; 200° is reflex.',
          check: [
            { q: 'An angle of 135° is…', options: ['acute', 'right', 'obtuse', 'reflex'], correct: 2, why: '135° is more than 90° and less than 180°, so it is obtuse.' }
          ]
        }
      ],
      3: [
        {
          id: 'm3-supercells', section: '3.1–3.2', title: 'Numbers tell us things — supercells',
          idea: 'Comparing a number with its neighbours lets us find patterns and solve puzzles.',
          explain: 'In a grid, a cell is a "supercell" if its number is larger than all its neighbouring cells (left, right, above, below). Puzzles ask you to arrange or find such cells by reasoning, not guessing.',
          example: 'In the row 200 | 577 | 626 | 345, the cell 626 is a supercell because it is bigger than 577 and 345.',
          check: [
            { q: 'In the row 4,120 | 7,800 | 3,560, which is a supercell?', options: ['4,120', '7,800', '3,560', 'none'], correct: 1, why: '7,800 is larger than both its neighbours.' }
          ]
        },
        {
          id: 'm3-digits', section: '3.4–3.6', title: 'Playing with digits: palindromes and Kaprekar',
          idea: 'Simple digit rules can create surprising patterns.',
          explain: 'A palindrome reads the same forwards and backwards (like 121). Reversing a number and adding often leads to a palindrome. Kaprekar\'s routine: take a 4-digit number (not all digits the same), subtract the smallest number from the largest you can make with its digits, and repeat — you always reach 6174.',
          example: '3524 → 5432 − 2345 = 3087 → 8730 − 0378 = 8352 → 8532 − 2358 = 6174.',
          check: [
            { q: 'Which number is a palindrome?', options: ['1231', '4554', '1020', '1201'], correct: 1, why: '4554 reads the same in both directions.' },
            { q: 'Kaprekar\'s routine on 4-digit numbers always ends at…', options: ['1089', '6174', '9999', '0'], correct: 1, why: '6174 is Kaprekar\'s constant: 7641 − 1467 = 6174 again.' }
          ]
        },
        {
          id: 'm3-collatz', section: '3.10', title: 'The Collatz conjecture',
          idea: 'Some number problems are easy to state but nobody has solved them yet.',
          explain: 'Start with any whole number. If it is even, halve it. If it is odd, multiply by 3 and add 1. Repeat. Every number anyone has tried reaches 1, but no one has proved it always happens.',
          example: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.',
          check: [
            { q: 'Collatz: what comes after 7?', options: ['14', '22', '21', '3'], correct: 1, why: '7 is odd, so 3 × 7 + 1 = 22.' }
          ]
        },
        {
          id: 'm3-estimate', section: '3.8, 3.11', title: 'Mental maths and estimation',
          idea: 'Breaking numbers into friendly parts makes calculation and estimating quick.',
          explain: 'Split numbers by place value or round them to nearby friendly numbers. Estimation gives a sensible "about" answer, which helps check whether an exact answer makes sense.',
          example: '398 + 245: think 400 + 245 = 645, then subtract 2 → 643.',
          check: [
            { q: 'Best quick estimate of 49 × 21?', options: ['about 100', 'about 1,000', 'about 10,000', 'about 70'], correct: 1, why: '49 ≈ 50 and 21 ≈ 20; 50 × 20 = 1,000.' }
          ]
        },
        {
          id: 'm3-games', section: '3.12', title: 'Games and winning strategies',
          idea: 'Spotting the number pattern behind a game lets you plan a guaranteed win.',
          explain: 'In the game where players take turns adding 1 or 2 and whoever reaches 21 wins, the safe numbers to say are multiples of 3 (3, 6, 9, … 18, 21). Whatever your opponent adds, you can always reach the next multiple of 3.',
          example: 'If your friend says 10, you add 2 and say 12 — a multiple of 3.',
          check: [
            { q: 'In the reach-21 game, your friend says 14. What should you say?', options: ['15', '16', '17', '18'], correct: 0, why: 'Say 15, a multiple of 3. Then you can keep landing on 18 and 21.' }
          ]
        }
      ],
      4: [
        {
          id: 'm4-organise', section: '4.1', title: 'Collecting and organising data',
          idea: 'Raw data becomes useful once it is sorted and counted.',
          explain: 'We record observations, then organise them in a table. Tally marks (groups of five: four lines with a fifth crossing them) make counting easy. The count of each item is its frequency.',
          example: 'Favourite fruits: mango ||||  || means mango was chosen 7 times.',
          check: [
            { q: 'Tally marks |||| |||| ||| stand for…', options: ['3', '10', '13', '15'], correct: 2, why: 'Two groups of 5 plus 3 = 13.' }
          ]
        },
        {
          id: 'm4-pictograph', section: '4.2', title: 'Pictographs',
          idea: 'A pictograph shows data with pictures, using a key to say what one picture means.',
          explain: 'Always read the key first. If one picture stands for several items, half a picture stands for half that many.',
          example: 'Key: one book symbol = 10 books. 3½ symbols = 35 books.',
          check: [
            { q: 'Key: 1 symbol = 5 students. A row shows 4 symbols. How many students?', options: ['4', '9', '20', '45'], correct: 2, why: '4 × 5 = 20 students.' }
          ]
        },
        {
          id: 'm4-bargraph', section: '4.3–4.5', title: 'Reading and drawing bar graphs',
          idea: 'Bar graphs compare quantities using bars of equal width whose heights show values.',
          explain: 'Choose a sensible scale (e.g. 1 unit = 10 people), keep equal gaps between bars and label both axes. A clear, neat graph is easier to read — presentation matters too.',
          example: 'With scale 1 cm = 20 students, a bar 3 cm high means 60 students.',
          check: [
            { q: 'Scale: 1 unit = 50 km. A bar is 4 units long. It shows…', options: ['54 km', '200 km', '150 km', '450 km'], correct: 1, why: '4 × 50 = 200 km.' }
          ]
        }
      ],
      5: [
        {
          id: 'm5-common', section: '5.1', title: 'Common multiples and common factors',
          idea: 'A common multiple is in both times-tables; a common factor divides both numbers.',
          explain: 'In the Idli-Vada game, multiples of 3 say "idli", multiples of 5 say "vada", and common multiples of 3 and 5 (15, 30, 45…) say "idli-vada". Common factors of 12 and 18 are 1, 2, 3 and 6.',
          example: 'The smallest common multiple of 4 and 6 is 12.',
          check: [
            { q: 'In the Idli-Vada game (3 and 5), the first "idli-vada" is at…', options: ['8', '10', '15', '30'], correct: 2, why: '15 is the first number that is a multiple of both 3 and 5.' }
          ]
        },
        {
          id: 'm5-primes', section: '5.2', title: 'Prime and composite numbers',
          idea: 'A prime number has exactly two factors: 1 and itself.',
          explain: 'Numbers with more than two factors are composite. 1 has only one factor, so it is neither prime nor composite. The Sieve of Eratosthenes finds primes by crossing out multiples of 2, 3, 5, 7…',
          example: 'Primes below 20: 2, 3, 5, 7, 11, 13, 17, 19. 2 is the only even prime.',
          check: [
            { q: 'Which is a prime number?', options: ['21', '27', '29', '33'], correct: 2, why: '29 has only the factors 1 and 29. The others are 3×7, 3×9 and 3×11.' },
            { q: 'The number 1 is…', options: ['prime', 'composite', 'neither prime nor composite', 'both'], correct: 2, why: '1 has only one factor, so it fits neither definition.' }
          ]
        },
        {
          id: 'm5-coprime', section: '5.3', title: 'Co-prime numbers',
          idea: 'Two numbers are co-prime if their only common factor is 1.',
          explain: 'Co-prime numbers do not have to be prime themselves. 8 and 15 are both composite, but they share no factor other than 1, so they are co-prime.',
          example: '8 = 2×2×2 and 15 = 3×5 have no common prime factor → co-prime.',
          check: [
            { q: 'Which pair is co-prime?', options: ['12 and 18', '9 and 16', '10 and 15', '14 and 21'], correct: 1, why: '9 = 3×3 and 16 = 2×2×2×2 share no factor other than 1.' }
          ]
        },
        {
          id: 'm5-factorise', section: '5.4', title: 'Prime factorisation',
          idea: 'Every number greater than 1 can be written as a product of primes in exactly one way.',
          explain: 'Keep breaking the number into factors until all of them are prime (a factor tree helps). The order may change, but the primes are always the same.',
          example: '60 = 2 × 2 × 3 × 5.',
          check: [
            { q: 'Prime factorisation of 36 is…', options: ['4 × 9', '2 × 2 × 3 × 3', '6 × 6', '2 × 18'], correct: 1, why: 'Only 2 × 2 × 3 × 3 uses primes alone.' }
          ]
        },
        {
          id: 'm5-divisibility', section: '5.5', title: 'Divisibility tests',
          idea: 'You can check divisibility from the last digits without dividing.',
          explain: 'By 2: last digit even. By 5: last digit 0 or 5. By 10: last digit 0. By 4: the number formed by the last two digits is divisible by 4. By 8: the number formed by the last three digits is divisible by 8.',
          example: '7,316: last two digits 16 is divisible by 4, so 7,316 is divisible by 4.',
          check: [
            { q: 'Which number is divisible by 8?', options: ['5,124', '3,512', '2,340', '7,006'], correct: 1, why: 'Last three digits 512 = 8 × 64.' }
          ]
        }
      ],
      6: [
        {
          id: 'm6-perimeter', section: '6.1', title: 'Perimeter',
          idea: 'Perimeter is the total length of the boundary of a closed shape.',
          explain: 'Add up all the sides. For a rectangle: 2 × (length + breadth). For a square: 4 × side. For a regular shape, multiply one side by the number of sides.',
          example: 'Rectangle 8 m by 5 m: perimeter = 2 × (8 + 5) = 26 m.',
          check: [
            { q: 'Perimeter of a square with side 7 cm?', options: ['14 cm', '28 cm', '49 cm', '21 cm'], correct: 1, why: '4 × 7 = 28 cm.' }
          ]
        },
        {
          id: 'm6-area', section: '6.2', title: 'Area',
          idea: 'Area is the amount of surface a shape covers, counted in square units.',
          explain: 'Rectangle: length × breadth. Square: side × side. Area is in square units (cm², m²). Shapes with the same area can have different perimeters, and the other way round.',
          example: 'A 6 cm × 4 cm rectangle has area 24 cm² and perimeter 20 cm.',
          check: [
            { q: 'A 4 × 4 square and a 2 × 8 rectangle have…', options: ['same area, same perimeter', 'same area, different perimeters', 'different areas, same perimeter', 'nothing in common'], correct: 1, why: 'Both have area 16, but the perimeters are 16 and 20.' }
          ]
        },
        {
          id: 'm6-triangle', section: '6.3', title: 'Area of a triangle',
          idea: 'A triangle drawn across a rectangle\'s diagonal covers exactly half the rectangle.',
          explain: 'Cutting a rectangle along a diagonal gives two equal right triangles, so each has half the rectangle\'s area. This idea helps find the area of other triangles too.',
          example: 'Rectangle 10 cm × 6 cm has area 60 cm², so each triangle made by its diagonal is 30 cm².',
          check: [
            { q: 'A rectangle 8 cm × 5 cm is cut along a diagonal. Area of one triangle?', options: ['40 cm²', '20 cm²', '13 cm²', '26 cm²'], correct: 1, why: '8 × 5 = 40, and half of 40 is 20 cm².' }
          ]
        }
      ],
      7: [
        {
          id: 'm7-units', section: '7.1–7.2', title: 'Fractional units and equal shares',
          idea: 'A fraction like ¼ means one of 4 equal parts of a whole.',
          explain: 'The parts must be equal. 1/n is a fractional unit. ¾ means three ¼-units. The more equal parts the whole is cut into, the smaller each part.',
          example: 'Sharing 1 roti equally among 4 children gives each ¼ roti.',
          check: [
            { q: 'Which is larger: ⅓ or ⅕ of the same roti?', options: ['⅓', '⅕', 'they are equal', 'cannot tell'], correct: 0, why: 'Cutting into 3 parts gives bigger pieces than cutting into 5.' }
          ]
        },
        {
          id: 'm7-numberline', section: '7.3–7.5', title: 'Fractions on the number line and mixed fractions',
          idea: 'Fractions are numbers with their own place on the number line.',
          explain: 'To mark ⅗, split the gap from 0 to 1 into 5 equal parts and count 3. A fraction bigger than 1 can be written as a mixed fraction: 7/4 = 1¾ (one whole and three quarters).',
          example: '11/3 = 3⅔ because 11 = 3 × 3 + 2.',
          check: [
            { q: '9/4 as a mixed fraction is…', options: ['2¼', '1¾', '2¾', '4½'], correct: 0, why: '9 = 2 × 4 + 1, so 9/4 = 2¼.' }
          ]
        },
        {
          id: 'm7-equivalent', section: '7.6', title: 'Equivalent fractions',
          idea: 'Different-looking fractions can be the same amount.',
          explain: 'Multiplying (or dividing) the top and bottom by the same number gives an equivalent fraction. A fraction is in lowest terms when the top and bottom have no common factor except 1.',
          example: '½ = 2/4 = 3/6 = 4/8. And 12/18 in lowest terms is ⅔.',
          check: [
            { q: 'Which is equal to ⅗?', options: ['6/15', '9/15', '3/10', '5/3'], correct: 1, why: 'Multiply top and bottom by 3: ⅗ = 9/15.' }
          ]
        },
        {
          id: 'm7-compare-add', section: '7.7–7.8', title: 'Comparing, adding and subtracting fractions',
          idea: 'Make the denominators the same first, then compare, add or subtract the numerators.',
          explain: 'With the same denominator, just work with the numerators. With different denominators, change both fractions to equivalent ones with a common denominator first.',
          example: '½ + ⅓ = 3/6 + 2/6 = 5/6.',
          check: [
            { q: '¾ − ⅝ = ?', options: ['⅛', '2/8', '1/4', '⅜'], correct: 0, why: '¾ = 6/8, and 6/8 − 5/8 = ⅛.' },
            { q: 'Which is greater: ⅔ or ¾?', options: ['⅔', '¾', 'equal', 'cannot tell'], correct: 1, why: '⅔ = 8/12 and ¾ = 9/12, so ¾ is greater.' }
          ]
        }
      ],
      8: [
        {
          id: 'm8-circle', section: '8.1', title: 'Circles and the compass',
          idea: 'Every point on a circle is the same distance from its centre — the radius.',
          explain: 'A compass keeps this distance fixed: put the point on the centre and turn. Arcs (parts of circles) are used to build many designs and constructions.',
          example: 'A compass opened to 3 cm draws a circle of radius 3 cm.',
          check: [
            { q: 'All points of a circle are at the same distance from…', options: ['any point on it', 'its centre', 'its edge', 'the compass pencil'], correct: 1, why: 'That fixed distance from the centre is the radius.' }
          ]
        },
        {
          id: 'm8-rect', section: '8.2–8.3', title: 'Constructing squares and rectangles',
          idea: 'A rectangle has four right angles and equal opposite sides; a square also has all sides equal.',
          explain: 'Draw a rough sketch first to plan. Use a ruler for lengths and a protractor or set square for the 90° corners. A rectangle can be built from its two side lengths, or from one side and a diagonal.',
          example: 'For a 6 cm × 4 cm rectangle: draw 6 cm, make 90° at both ends, mark 4 cm up, join the tops.',
          check: [
            { q: 'Which is true for every rectangle?', options: ['all sides equal', 'all angles 90°', 'diagonals are perpendicular', 'only two right angles'], correct: 1, why: 'Every angle of a rectangle is a right angle.' }
          ]
        },
        {
          id: 'm8-diagonals', section: '8.4–8.5', title: 'Diagonals of rectangles and squares',
          idea: 'A rectangle\'s diagonals are equal and cut each other in half.',
          explain: 'In a square, the diagonals are also equal and bisect each other — and they cross at right angles. So the meeting point of the diagonals is the centre of the shape.',
          example: 'In a rectangle ABCD, AC = BD and they meet at their midpoints.',
          check: [
            { q: 'In which shape do the diagonals always cross at 90°?', options: ['every rectangle', 'a square', 'every triangle', 'none'], correct: 1, why: 'Square diagonals are perpendicular; in a non-square rectangle they are not.' }
          ]
        },
        {
          id: 'm8-equidistant', section: '8.6', title: 'Points equidistant from two points',
          idea: 'Points that are the same distance from A and B lie on one straight line between them.',
          explain: 'Draw arcs of the same radius from A and from B; where the arcs cross are points equally far from both. Joining such points gives the line that cuts AB in half at a right angle.',
          example: 'Arcs of 5 cm from A and B (AB = 6 cm) cross at two points; the line through them meets AB at its midpoint.',
          check: [
            { q: 'Two arcs of equal radius are drawn from A and B. Their crossing point is…', options: ['closer to A', 'closer to B', 'equally far from A and B', 'on AB'], correct: 2, why: 'It is one radius away from each, so the distances are equal.' }
          ]
        }
      ],
      9: [
        {
          id: 'm9-line', section: '9.1', title: 'Line of symmetry',
          idea: 'A line of symmetry folds a figure into two halves that match exactly.',
          explain: 'A figure can have no line of symmetry, one, or many. A square has 4, a rectangle (not a square) has 2, an equilateral triangle has 3, and a circle has infinitely many.',
          example: 'The letter A has one vertical line of symmetry.',
          check: [
            { q: 'How many lines of symmetry does a square have?', options: ['1', '2', '4', '8'], correct: 2, why: '2 through the midpoints of opposite sides + 2 along the diagonals = 4.' },
            { q: 'How many lines of symmetry does a non-square rectangle have?', options: ['0', '2', '4', '1'], correct: 1, why: 'Only the two lines through the midpoints of opposite sides; diagonals do not fold it evenly.' }
          ]
        },
        {
          id: 'm9-rotation', section: '9.2', title: 'Rotational symmetry',
          idea: 'A figure has rotational symmetry if it looks the same after turning by less than a full turn.',
          explain: 'The smallest such turn is the angle of symmetry. The number of times it looks the same during one full turn (360°) is the order of rotational symmetry.',
          example: 'A square looks the same after turning 90°, 180°, 270° and 360° — order 4, angle 90°.',
          check: [
            { q: 'Smallest angle of symmetry of an equilateral triangle?', options: ['60°', '90°', '120°', '180°'], correct: 2, why: '360° ÷ 3 = 120°.' }
          ]
        }
      ],
      10: [
        {
          id: 'm10-negative', section: '10.1', title: 'Numbers below zero',
          idea: 'Negative numbers describe amounts below zero — floors below ground, temperatures below 0°C, money owed.',
          explain: 'In Bela\'s building, the ground floor is 0, floors above are +1, +2, … and basement floors are −1, −2, …. Negative numbers sit to the left of 0 on the number line.',
          example: 'Going from floor +2 down 5 floors takes you to floor −3.',
          check: [
            { q: 'You are on floor −1 and go up 4 floors. Where are you?', options: ['−5', '+3', '+4', '−3'], correct: 1, why: '−1 + 4 = +3.' }
          ]
        },
        {
          id: 'm10-integers', section: '10.1, 10.3', title: 'Integers and ordering',
          idea: 'Integers are …, −3, −2, −1, 0, 1, 2, 3, …; numbers further right on the number line are greater.',
          explain: 'Positive integers are 1, 2, 3, …; negative integers are −1, −2, −3, …; 0 is neither. So −2 is greater than −7, because −2 is to the right of −7.',
          example: '−8 < −3 < 0 < 2 < 5.',
          check: [
            { q: 'Which is the greatest?', options: ['−10', '−2', '−5', '−20'], correct: 1, why: '−2 is closest to zero, so it is furthest right.' }
          ]
        },
        {
          id: 'm10-tokens', section: '10.2', title: 'Token model: adding and subtracting integers',
          idea: 'A positive token and a negative token cancel to make zero (a zero pair).',
          explain: 'Each number has an additive inverse that adds to make 0: the inverse of 7 is −7. Subtracting a number is the same as adding its inverse, so 5 − (−3) = 5 + 3 = 8.',
          example: '(+4) + (−6): 4 zero pairs cancel, leaving 2 negative tokens → −2.',
          check: [
            { q: '(−3) + (+7) = ?', options: ['−10', '+4', '−4', '+10'], correct: 1, why: '3 zero pairs cancel, leaving 4 positive tokens.' },
            { q: '6 − (−2) = ?', options: ['4', '8', '−8', '−4'], correct: 1, why: 'Subtracting −2 is adding +2: 6 + 2 = 8.' }
          ]
        }
      ]
    },

    SCIENCE: {
      // Chapters 1–12 are loaded from classes/class6/concepts-science.js
      13: [
        {
          id: 's13-light', section: '13.1–13.4', title: 'Rectilinear propagation of light and shadows',
          idea: 'Light travels in a straight line; when an opaque object blocks it, a dark shadow forms.',
          explain: 'Transparent materials let light pass clearly; translucent let some through; opaque block it completely. A pinhole camera forms an upside-down (inverted) image because light rays from top and bottom travel in straight lines through the tiny hole.',
          example: 'Looking through a bent rubber tube at a candle flame hides the flame because light cannot bend around the corner.',
          check: [
            { q: 'The image formed by a pinhole camera is…', options: ['erect and black-and-white', 'inverted (upside down) and coloured', 'bigger than the object always', 'a dark shadow'], correct: 1, why: 'Straight-line rays cross at the pinhole, flipping the coloured image upside down.' }
          ]
        }
      ]
    },

    SSC: {
      1: [
        {
          id: 'ssc1-grid', section: '1.1–1.3', title: 'Latitudes, longitudes and locating places',
          idea: 'Crossing lines of latitude (N/S) and longitude (E/W) form a grid to pinpoint any spot on Earth.',
          explain: 'The Equator (0° latitude) splits Earth into Northern and Southern hemispheres. The Prime Meridian (0° longitude at Greenwich) splits it into Eastern and Western hemispheres. Every 15° of longitude equals 1 hour of time difference.',
          example: 'Indian Standard Time (IST) uses 82°30\' E longitude, which is 5 hours 30 minutes ahead of GMT.',
          check: [
            { q: 'How much time difference corresponds to 15° of longitude?', options: ['15 minutes', '30 minutes', '1 hour', '4 hours'], correct: 2, why: '360° in 24 hours means 15° per hour (4 minutes per degree).' }
          ]
        }
      ],
      2: [
        {
          id: 'ssc2-oceans', section: '2.1–2.3', title: 'Continents and oceans of the world',
          idea: 'Earth\'s surface is about 71% water (5 oceans) and 29% land (7 continents).',
          explain: 'From largest to smallest continent: Asia, Africa, North America, South America, Antarctica, Europe, Australia. The five oceans (Pacific, Atlantic, Indian, Southern, Arctic) are all connected into one global ocean.',
          example: 'The Indian Ocean is the only ocean named after a country (India).',
          check: [
            { q: 'Which is the largest continent and largest ocean?', options: ['Africa & Atlantic', 'Asia & Pacific', 'Asia & Indian', 'Europe & Arctic'], correct: 1, why: 'Asia is the largest landmass and the Pacific is the largest and deepest ocean.' }
          ]
        }
      ],
      4: [
        {
          id: 'ssc4-timeline', section: '4.1–4.3', title: 'Reading historical timelines (BCE and CE)',
          idea: 'Years in BCE count backwards towards 1, and years in CE count forwards from 1.',
          explain: 'There is no "Year 0". To find how many years passed between a BCE date and a CE date, add the two numbers and subtract 1. Archaeologists, inscriptions (epigraphy), coins (numismatics) and manuscripts are key sources of history.',
          example: 'From 500 BCE to 2000 CE is 500 + 2000 − 1 = 2,499 years.',
          check: [
            { q: 'Which happened earlier in history?', options: ['300 BCE', '150 BCE', '100 CE', '500 CE'], correct: 0, why: 'In BCE, larger numbers are further back in time.' },
            { q: 'What is the study of ancient inscriptions carved on stone or metal called?', options: ['Numismatics', 'Epigraphy', 'Cartography', 'Botany'], correct: 1, why: 'Epigraphy studies inscriptions, while numismatics studies coins.' }
          ]
        }
      ],
      5: [
        {
          id: 'ssc5-bharat', section: '5.1–5.3', title: 'India, That is Bharat — Names & Heritage',
          idea: 'Our country has been known as Bhāratavarṣha, Jambudvīpa, Sapta Sindhava, and India across ancient texts.',
          explain: 'The Rig Veda refers to the northwest region as Sapta Sindhava (land of seven rivers). The Mahābhārata and Purāṇas use Bhāratavarṣha and Jambudvīpa, while ancient Greeks and Persians derived "India" and "Hindustan" from the river Sindhu (Indus).',
          example: 'Article 1 of the Indian Constitution states: "India, that is Bharat, shall be a Union of States."',
          check: [
            { q: 'Which ancient river gave rise to the names "Hind", "Hindustan", and "India"?', options: ['Ganga', 'Sindhu (Indus)', 'Kaveri', 'Narmada'], correct: 1, why: 'Ancient Persians pronounced Sindhu as Hindhu, and Greeks called it Indos / India.' },
            { q: 'What does "Sapta Sindhava" in the Rig Veda mean?', options: ['Seven mountains', 'Land of the seven rivers', 'Seven oceans', 'Seven cities'], correct: 1, why: 'Sapta means seven and Sindhava refers to the Indus and its tributaries.' }
          ]
        }
      ],
      6: [
        {
          id: 'ssc6-harappa', section: '6.1–6.4', title: 'Harappan (Indus-Sarasvati) urban planning',
          idea: 'India\'s first cities had planned streets, covered brick drains, water reservoirs and wide trade networks.',
          explain: 'Cities like Harappa, Mohenjo-daro, Dholavira, Lothal and Rakhigarhi featured an upper Citadel and lower town, standardized baked bricks, household bathrooms connected to street drains, and dockyards for maritime trade with Mesopotamia.',
          example: 'Dholavira in Gujarat had giant rock-cut water reservoirs to harvest rainwater.',
          check: [
            { q: 'Which Harappan site in Gujarat is famous for its tidal dockyard?', options: ['Kalibangan', 'Lothal', 'Banawali', 'Ropar'], correct: 1, why: 'Lothal had a huge brick basin used as a dockyard for trade ships.' },
            { q: 'Which Harappan city in Rann of Kutch is renowned for its advanced rock-cut rainwater reservoirs?', options: ['Dholavira', 'Mohenjo-daro', 'Harappa', 'Alamgirpur'], correct: 0, why: 'Dholavira engineered interconnected stone reservoirs to store monsoon water.' }
          ]
        }
      ],
      3: [
        {
          id: 'ssc3-landforms', section: '3.1–3.3', title: 'Mountains, Plateaus and Plains',
          idea: 'Earth’s major landforms—mountains, plateaus and plains—shape human settlements, farming and livelihoods.',
          explain: 'Mountains are steep landforms with snow-capped peaks (Himalayas); plateaus are elevated flat-topped tablelands rich in minerals (Deccan Plateau); plains are flat, fertile river-deposited lands ideal for agriculture (Ganga Plain).',
          example: 'Terrace farming is practiced on mountain slopes, while mining is common in mineral-rich plateaus like Chota Nagpur.',
          check: [
            { q: 'Which landform is most suitable for large-scale crop cultivation and dense settlements due to fertile alluvial soil?', options: ['Mountain peaks', 'River Plains', 'Steep gorges', 'Volcanic craters'], correct: 1, why: 'River plains have flat terrain and fertile alluvial soil deposited by rivers.' },
            { q: 'Why are plateaus often called "storehouses of minerals"?', options: ['They are always underwater', 'They contain rich deposits of iron, coal, and manganese', 'They have no rocks', 'They receive zero rainfall'], correct: 1, why: 'Ancient plateau rocks (like the Chota Nagpur & Deccan plateaus) hold abundant mineral ores.' },
            { q: 'Which farming method is specially adapted for steep mountain slopes?', options: ['Terrace farming', 'Deep-sea fishing', 'Canal dredging', 'Desert oasis farming'], correct: 0, why: 'Steps or terraces are cut into mountain slopes to slow water runoff and grow crops.' }
          ]
        }
      ],
      7: [
        {
          id: 'ssc7-roots', section: '7.1–7.4', title: 'Vedas, Upanishads, Buddhism and Jainism',
          idea: 'India’s ancient cultural roots grew from Vedic hymns, Upanishadic inquiry, and the teachings of the Buddha and Mahāvīra.',
          explain: 'The Rig Veda is the oldest Vedic text; Upanishads explore the nature of consciousness (Brahman and Ātman). Siddhārtha Gautama (Buddha) taught the Four Noble Truths and ahimsā; Vardhamāna Mahāvīra (24th Tīrthaṅkara) emphasized ahimsā, anekāntavāda and aparigraha.',
          example: 'The Sarnath Lion Capital of Ashoka is India’s national emblem, symbolizing dharma and peace.',
          check: [
            { q: 'Which is the oldest of the four Vedas?', options: ['Sāma Veda', 'Yajur Veda', 'Rig Veda', 'Atharva Veda'], correct: 2, why: 'The Rig Veda is the oldest Vedic text, composed in early Sanskrit.' },
            { q: 'Who was the 24th Tīrthaṅkara of Jainism who taught non-violence (ahimsā) and non-possession (aparigraha)?', options: ['Gautama Buddha', 'Vardhamāna Mahāvīra', 'Emperor Ashoka', 'Chanakya'], correct: 1, why: 'Vardhamāna Mahāvīra revitalized Jain teachings as the 24th Tīrthaṅkara.' },
            { q: 'Where did Gautama Buddha deliver his first sermon after attaining enlightenment?', options: ['Bodh Gaya', 'Sarnath', 'Lumbini', 'Nalanda'], correct: 1, why: 'He delivered his first sermon (Dharmachakrapravartana) at Sarnath near Varanasi.' }
          ]
        }
      ],
      8: [
        {
          id: 'ssc8-unity', section: '8.1–8.3', title: 'Unity in Diversity — Food, Textiles & Epics',
          idea: 'India’s vast diversity of food, dress, festivals, and epics is woven together by shared cultural threads.',
          explain: 'Staple grains like rice, wheat, millets, and spices such as turmeric and ginger unite Indian kitchens. The sari is draped in dozens of regional styles, and epics like the Rāmāyaṇa and Mahābhārata are retold across hundreds of Indian languages and folk traditions.',
          example: 'Harvest festivals like Makar Sankranti, Pongal, Lohri, and Magh Bihu celebrate the same seasonal transition across India.',
          check: [
            { q: 'Which harvest festivals across India celebrate the Sun’s northward journey in mid-January?', options: ['Diwali and Holi', 'Pongal, Makar Sankranti, Lohri, and Magh Bihu', 'Onam and Christmas', 'Eid and Baisakhi'], correct: 1, why: 'Different regions celebrate the January harvest under local names with shared joy.' }
          ]
        }
      ],
      9: [
        {
          id: 'ssc9-family', section: '9.1–9.3', title: 'Family and Community — Cooperation & Dharma',
          idea: 'Families (joint and nuclear) and local communities support each other through shared responsibilities and cooperation.',
          explain: 'A joint family includes grandparents, parents, uncles, aunts, and cousins living together, while a nuclear family consists of parents and children. Communities collaborate for water conservation, festivals, and crisis relief (such as Resident Welfare Associations and village Halma traditions).',
          example: 'The Bhil community’s "Halma" tradition brings villagers together to plant trees and harvest rainwater.',
          check: [
            { q: 'What is the traditional Bhil community practice of coming together to help one another and conserve water called?', options: ['Halma', 'Sarpanch', 'Panchayat', 'Guild'], correct: 0, why: 'Halma is a voluntary community service tradition rooted in mutual care.' }
          ]
        }
      ],
      10: [
        {
          id: 'ssc10-democracy', section: '10.1–10.3', title: 'Three organs of government and grassroots democracy',
          idea: 'Rules keep society fair; power is shared between the Legislature, Executive and Judiciary across three tiers.',
          explain: 'The Legislature makes laws, the Executive implements them, and the Judiciary settles disputes and protects laws. India has Union (central), State and Local (Panchayati Raj / Municipal) levels of government.',
          example: 'In a village Gram Sabha, adult residents directly discuss and decide local priorities.',
          check: [
            { q: 'Which organ of government is responsible for making laws?', options: ['Judiciary', 'Executive', 'Legislature', 'Police'], correct: 2, why: 'The Legislature (Parliament / State Assembly) debates and passes laws.' },
            { q: 'Which organ of government interprets laws and ensures justice when disputes arise?', options: ['Legislature', 'Executive', 'Judiciary', 'Municipality'], correct: 2, why: 'The Judiciary (Supreme Court, High Courts, District Courts) protects rights and settles disputes.' },
            { q: 'What does "separation of powers" among the three organs prevent?', options: ['Elections', 'Misuse of unchecked power by any single organ', 'Making laws', 'Collecting taxes'], correct: 1, why: 'Checks and balances keep each organ accountable to the Constitution.' }
          ]
        }
      ],
      11: [
        {
          id: 'ssc11-rural', section: '11.1–11.3', title: 'Panchayati Raj — Three-Tier Rural Local Government',
          idea: 'Rural India governs itself through a three-tier Panchayati Raj system: Gram Panchayat, Panchayat Samiti, and Zila Parishad.',
          explain: 'At the village level, all adult voters form the Gram Sabha, which elects the Gram Panchayat headed by the Sarpanch. At the block level sits the Panchayat Samiti, and at the district level sits the Zila Parishad. One-third of seats are reserved for women, and Child-Friendly Panchayats include Bal Sabhas.',
          example: 'Hiware Bazar in Maharashtra transformed from drought-prone to prosperous through Gram Sabha watershed management.',
          check: [
            { q: 'What are the three tiers of the Panchayati Raj system from village to district?', options: ['Gram Panchayat → Panchayat Samiti → Zila Parishad', 'Ward → Municipal Council → High Court', 'Village → State → Parliament', 'Gram Sabha → Police → Governor'], correct: 0, why: 'Village (Gram Panchayat), Block (Panchayat Samiti), and District (Zila Parishad).' },
            { q: 'Who is the elected head of a village Gram Panchayat?', options: ['Mayor', 'Sarpanch (Pradhan)', 'District Collector', 'Chief Minister'], correct: 1, why: 'The Sarpanch leads the Gram Panchayat and chairs meetings.' },
            { q: 'What minimum fraction of seats in Panchayati Raj institutions is reserved for women?', options: ['One-tenth', 'One-third', 'One-fifth', 'None'], correct: 1, why: 'At least one-third (33%) of seats are reserved for women to ensure inclusive governance.' }
          ]
        }
      ],
      12: [
        {
          id: 'ssc12-urban', section: '12.1–12.3', title: 'Urban Local Bodies & Citizen Participation',
          idea: 'Cities and towns are governed locally through Wards, Nagar Panchayats, Municipal Councils and Municipal Corporations.',
          explain: 'Towns transitioning from rural to urban have a Nagar Panchayat; medium cities (1–10 lakh population) have a Municipal Council (Nagar Palika); large cities (>10 lakh) have a Municipal Corporation (Mahanagar Nigam). Citizens elect Ward Councillors and fund services via property & water taxes.',
          example: 'Indore has consistently topped Swachh Survekshan thanks to active citizen waste segregation and Municipal Corporation coordination.',
          check: [
            { q: 'Which urban local body governs a small town transitioning from rural to urban?', options: ['Municipal Corporation', 'Nagar Panchayat', 'Gram Sabha', 'High Court'], correct: 1, why: 'A Nagar Panchayat serves smaller towns in transition from rural to urban areas.' },
            { q: 'For administrative and election purposes, a city is divided into smaller units called:', options: ['States', 'Wards', 'Continents', 'Zones only'], correct: 1, why: 'Each city is divided into Wards, and residents elect a Ward Councillor.' },
            { q: 'Which of these is a primary source of revenue for Urban Local Bodies?', options: ['Property tax and water charges', 'International tariffs', 'Income tax', 'Passport fees'], correct: 0, why: 'Municipalities collect property tax, water charges, and local trade license fees.' }
          ]
        }
      ],
      13: [
        {
          id: 'ssc13-work', section: '13.1–13.3', title: 'The Value of Work — Economic & Non-Economic Activities',
          idea: 'Economic activities earn money or livelihood, while non-economic activities create care, love, and community well-being without payment.',
          explain: 'A doctor treating patients in a clinic or a carpenter selling furniture performs economic activities. Parents cooking for family, volunteers serving langar at a gurdwara, or students planting trees in a cleanliness drive perform non-economic activities that hold immense social value.',
          example: 'Payment in kind (like giving grain or meals for work) is also an economic compensation.',
          check: [
            { q: 'Which of the following is a non-economic activity?', options: ['A shopkeeper selling groceries', 'A mother teaching her child at home out of love', 'A software engineer earning a salary', 'A farmer selling wheat in the mandi'], correct: 1, why: 'Non-economic activities are done out of care, gratitude, or service rather than for money.' }
          ]
        }
      ],
      14: [
        {
          id: 'ssc14-sectors', section: '14.1–14.4', title: 'Primary, Secondary & Tertiary Economic Sectors',
          idea: 'Economic activities fall into three interdependent sectors: Primary (nature), Secondary (manufacturing), and Tertiary (services).',
          explain: 'Primary sector extracts natural resources (farming, fishing, mining, dairy). Secondary sector processes raw materials into finished goods (textile mills, dairy factories turning milk into butter, construction). Tertiary sector provides services (transport, banking, retail shops, healthcare, education).',
          example: 'AMUL Dairy Cooperative links Primary (village farmers milking cows), Secondary (pasteurizing & making butter/cheese), and Tertiary (cold-chain trucks & retail stores).',
          check: [
            { q: 'Which economic sector includes agriculture, forestry, fishing, and mining?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Digital sector'], correct: 0, why: 'Primary activities directly depend on and extract natural resources.' },
            { q: 'Turning cotton yarn into cloth in a textile mill belongs to which sector?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Non-economic sector'], correct: 1, why: 'Manufacturing and processing raw materials into goods is the Secondary sector.' },
            { q: 'Transporting AMUL milk in refrigerated trucks and selling it in retail shops is part of which sector?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Mining sector'], correct: 2, why: 'Transport, distribution, banking, and retail are service (Tertiary) activities.' }
          ]
        }
      ],
      15: [
        {
          id: 'ssc15-glossary', section: 'Glossary', title: 'Key Social Science Terms — Quick Glossary',
          idea: 'Core vocabulary connects geography (latitude, plateau), history (BCE/CE, archaeology), civics (democracy, Gram Sabha), and economics (sectors).',
          explain: 'Latitude and longitude locate any place on Earth. BCE counts years before the Common Era (descending), while CE counts forward. Archaeology studies physical remains like pottery and seals. Gram Sabha includes all adult voters of a village participating in grassroots democracy.',
          example: 'A plateau is an elevated flat-topped landform, whereas a plain is flat lowland fertile for farming.',
          check: [
            { q: 'What does "archaeology" primarily study?', options: ['Weather forecasts', 'Physical remains of the past like tools, buildings, and seals', 'Modern mobile networks', 'Ocean currents only'], correct: 1, why: 'Archaeologists excavate and analyze material evidence left by earlier societies.' },
            { q: 'Who are the members of a Gram Sabha?', options: ['Only the Sarpanch', 'All adult citizens registered as voters in the village', 'Only school students', 'District judges'], correct: 1, why: 'Every adult voter in the village is part of the Gram Sabha.' }
          ]
        }
      ],
      16: [
        {
          id: 'ssc16-preamble', section: 'Preamble', title: 'Preamble of the Constitution of India',
          idea: 'The Preamble is the soul and introduction of the Constitution, declaring India a Sovereign, Socialist, Secular, Democratic Republic.',
          explain: 'It promises Justice (social, economic, political), Liberty (of thought, expression, belief, faith, and worship), Equality (of status and opportunity), and Fraternity (brotherhood assuring individual dignity and national unity).',
          example: '"We, the People of India..." shows that ultimate power rests with the citizens of India.',
          check: [
            { q: 'What does "Secular" in the Indian Preamble mean?', options: ['The state has one official religion', 'The state respects all religions equally with no official religion', 'No festivals are allowed', 'Only one language is spoken'], correct: 1, why: 'Secularism means equal respect and freedom of religion for every citizen.' },
            { q: 'Which ideal in the Preamble promotes brotherhood and unity among citizens?', options: ['Fraternity', 'Monarchy', 'Taxation', 'Isolation'], correct: 0, why: 'Fraternity stands for the spirit of brotherhood, dignity, and national unity.' }
          ]
        }
      ]
    },

    ENGLISH: {
      1: [
        {
          id: 'e1-dew', section: 'Unit 1 · Theme', title: 'A Bottle of Dew — Hard work over magic',
          idea: 'True wealth comes from patient effort and perseverance, not magical shortcuts.',
          explain: 'Rama Natha searches for a magic potion to turn things into gold. The sage Mahipati makes him plant and tend banana trees for six years to collect dew. Meanwhile, his wife Madhumati sells the bananas — showing that his own honest labour created the gold coins.',
          example: 'Theme: Wisdom lies in realizing that diligence is the real "magic potion".',
          check: [
            { q: 'How did Rama Natha actually earn the stack of gold coins?', options: ['The sage\'s spell turned copper to gold', 'By six years of hard work growing bananas that Madhumati sold', 'He found buried treasure', 'He bought a magic bottle'], correct: 1, why: 'The sage tricked him into working hard on his plantation for six years.' },
            { q: 'Who sold the bananas in the market while Rama Natha collected morning dew?', options: ['Sage Mahipati', 'His wife Madhumati', 'A village merchant', 'The king'], correct: 1, why: 'Madhumati harvested and sold the bananas, saving the gold coins.' }
          ]
        },
        {
          id: 'e1-characters', section: 'Unit 1 · Characters', title: 'Character Traits — Rama Natha, Madhumati & Mahipati',
          idea: 'Authors reveal character through actions: foolish shortcuts vs. practical wisdom.',
          explain: 'At the start, Rama Natha is idle and superstitious, neglecting his rich land. Madhumati is practical, patient, and supportive — she turns his labour into real income. Sage Mahipati is a wise mentor who teaches by experience rather than lecturing.',
          example: 'Contrasting pairs: lazy → hardworking; dreamy → practical; greedy → wise.',
          check: [
            { q: 'How much dew did Sage Mahipati ask Rama Natha to collect?', options: ['One glass', 'Five litres from banana leaves planted by himself', 'A pond full of rainwater', 'Ten drops of honey'], correct: 1, why: 'The sage told him to collect five litres of morning dew from banana plants he grew himself.' },
            { q: 'Which word best describes Madhumati’s role in the story?', options: ['Careless', 'Practical and resourceful', 'Angry', 'Superstitious'], correct: 1, why: 'She turned the harvest into gold coins while Rama Natha stayed focused on dew.' }
          ]
        },
        {
          id: 'e1-vocab', section: 'Unit 1 · Grammar', title: 'Abstract Nouns, Antonyms & Sentence Types',
          idea: 'Stories build vocabulary through word-families (honest → honesty) and four sentence purposes.',
          explain: 'Abstract nouns name feelings or qualities (honesty, wisdom, patience). Sentences are Declarative (statements), Interrogative (questions), Imperative (commands/requests), or Exclamatory (strong emotion).',
          example: 'Imperative: "Please tend your plantation." | Exclamatory: "What a stack of gold!"',
          check: [
            { q: 'What is the abstract noun form of the adjective "patient"?', options: ['Patiently', 'Patience', 'Patients', 'Impatient'], correct: 1, why: '"Patience" names the quality of waiting calmly.' },
            { q: 'Identify the sentence type: "Where did the gold coins come from?"', options: ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'], correct: 1, why: 'A sentence asking a question ends with "?" and is Interrogative.' }
          ]
        }
      ],
      2: [
        {
          id: 'e2-raven', section: 'Unit 1 Poem · Moral', title: 'The Raven and the Fox — Beware of flattery',
          idea: 'Pride and belief in hollow praise make us careless and cost us what we have.',
          explain: 'Reynard the Fox praises the Raven\'s feathers and begs to hear his "sweet voice". Swelling with pride, the Raven opens his beak to sing, drops his morsel of food, and the Fox laughs and takes it.',
          example: 'Moral: "Ignore sweet words that make you glow; pride comes before a fall."',
          check: [
            { q: 'What lesson does the Fox teach the Raven at the end?', options: ['Always sing loudly', 'Ignore sweet words that make you glow with pride', 'Never sit on trees', 'Share food with foxes'], correct: 1, why: 'Flattery is often a trap used by the cunning.' },
            { q: 'Why did the Raven drop the morsel from his beak?', options: ['He sneezed', 'He opened his beak to sing after being flattered by the Fox', 'The branch broke', 'He wanted to share it'], correct: 1, why: 'Pride made him forget he was holding the food in his beak.' }
          ]
        },
        {
          id: 'e2-devices', section: 'Unit 1 Poem · Craft', title: 'Poetic Devices — Alliteration, Rhyme & Tone',
          idea: 'Poets use sound patterns to make fables memorable and playful.',
          explain: 'Jean de La Fontaine uses alliteration (repeated starting consonant sounds), neat end-rhyme couplets, and ironic praise to contrast the Fox’s smooth words with the Raven’s harsh croak.',
          example: 'Look at end words in a stanza: if lines 1–2 rhyme and lines 3–4 rhyme, the scheme is AABB.',
          check: [
            { q: 'Which poetic device repeats the same initial consonant sound in nearby words?', options: ['Simile', 'Alliteration', 'Metaphor', 'Rhyme scheme'], correct: 1, why: 'Alliteration repeats starting sounds like "sweet song" or "feathers fine".' },
            { q: 'What does the word "morsel" mean in the poem?', options: ['A tall branch', 'A small piece or bite of food', 'A shiny coin', 'A loud song'], correct: 1, why: 'A morsel is a small bite of food held in the Raven’s beak.' }
          ]
        },
        {
          id: 'e2-sva', section: 'Unit 1 · Grammar', title: 'Subject-Verb Agreement in Action',
          idea: 'The verb must always match the number (singular/plural) of its subject.',
          explain: 'Singular subjects take singular verbs (The raven sings). Plural subjects take plural verbs (The birds sing). With "neither...nor" or "either...or", match the verb to the nearer subject.',
          example: '"Neither the fox nor the crows are hungry." (nearer subject: crows → are)',
          check: [
            { q: 'Choose the correct Subject-Verb Agreement: "Neither the fox nor the crows ___ hungry now."', options: ['is', 'are', 'was', 'has'], correct: 1, why: 'With "neither...nor", the verb agrees with the nearer plural subject ("crows" → "are").' },
            { q: 'Choose the correct verb: "Each of the birds ___ a bright feather."', options: ['have', 'has', 'are', 'were'], correct: 1, why: '"Each" is always singular, so it takes "has".' }
          ]
        }
      ],
      3: [
        {
          id: 'e3-rama', section: 'Unit 1 · Plot', title: 'Rama to the Rescue — Quick Wit in Danger',
          idea: 'Quick wit and calm presence of mind can outsmart danger without panic.',
          explain: 'A husband and wife notice a thief breaking into their house and cleverly pretend to debate naming their future son "Rama" loudly — calling out to the village kotwal (watchman) Rama, who rushes in and catches the thief.',
          example: 'Strategy: They solved the problem with intelligence instead of shouting "Thief!" and scaring him off.',
          check: [
            { q: 'How did the couple in "Rama to the Rescue" alert the village watchman?', options: ['They rang a temple bell', 'They loudly called out "Rama!" while pretending to choose a baby name', 'They sent a letter', 'They lit a fire'], correct: 1, why: 'The watchman’s name was Rama, so their loud conversation summoned him immediately.' },
            { q: 'What was Rama’s job in the village?', options: ['A blacksmith', 'The village kotwal (watchman)', 'A farmer', 'A teacher'], correct: 1, why: 'Rama was the alert village watchman who guarded homes at night.' }
          ]
        },
        {
          id: 'e3-neem', section: 'Unit 3 · Link', title: 'Neem Baba & What a Bird Thought — Perspective',
          idea: 'Observing nature teaches both traditional wisdom and how our view of the world grows.',
          explain: 'In "Neem Baba" (Unit 3), every part of the neem tree — leaves, bark, twigs, and oil — offers medicinal and eco-friendly benefits. In "What a Bird Thought", the little bird’s idea of the world expands from a pale-blue shell to a nest, to green leaves, to the vast sky.',
          example: 'Growth of perspective: shell → nest → leaves → open sky.',
          check: [
            { q: 'In "Neem Baba" (Unit 3), why is the neem tree called a "magic tree"?', options: ['It grows gold coins', 'Its leaves, bark, twigs, and oil have natural medicinal and insect-repelling properties', 'It walks at night', 'It only grows in snow'], correct: 1, why: 'Neem is widely used in traditional Indian medicine, farming, and hygiene.' },
            { q: 'In "What a Bird Thought", what did the bird first think the world was made of?', options: ['Green leaves', 'A pale blue shell', 'A wide ocean', 'Gold clouds'], correct: 1, why: 'When still inside its egg, the bird thought the whole world was a pale blue shell.' }
          ]
        },
        {
          id: 'e3-speech', section: 'Unit 1 · Grammar', title: 'Direct & Indirect Speech Basics',
          idea: 'Reporting someone’s words shifts pronouns and tenses back when the reporting verb is past.',
          explain: 'Direct speech keeps exact words inside quotation marks. Indirect (reported) speech removes quotes, adds "that", and shifts simple present → simple past and "now/today" → "then/that day".',
          example: 'She said, "I am happy." → She said that she was happy.',
          check: [
            { q: 'Convert to Indirect Speech: He said, "I play chess."', options: ['He said that he plays chess.', 'He said that he played chess.', 'He says that I played chess.', 'He asked if he played chess.'], correct: 1, why: 'Simple present ("play") shifts to simple past ("played") after a past reporting verb ("said").' },
            { q: 'In Indirect Speech, the word "tomorrow" usually changes to:', options: ['yesterday', 'the next day', 'today', 'right now'], correct: 1, why: 'Time expressions shift forward relative to the past reporting moment.' }
          ]
        }
      ],
      4: [
        {
          id: 'e4-friends', section: 'Unit 4 · Story', title: 'Change of Heart — Sportsmanship & Fairness',
          idea: 'True joy in games comes from playing fairly and respecting teammates — win or lose.',
          explain: 'Prabhat hates losing so much that he only plays games he knows he will win and even cheats at badminton. Watching Surya play cheerfully and fairly in every match teaches Prabhat that enjoying the game matters far more than keeping score.',
          example: 'Value: Winning by cheating brings emptiness; playing honestly brings lasting joy.',
          check: [
            { q: 'What caused Prabhat’s "change of heart" in Unit 4?', options: ['Winning a trophy', 'Seeing Surya enjoy playing fairly even when losing', 'Stopping all sports', 'Buying a new racket'], correct: 1, why: 'Surya’s cheerful sportsmanship showed Prabhat that joy matters more than winning.' },
            { q: 'Why did Prabhat previously avoid losing?', options: ['He disliked exercise', 'He couldn’t accept defeat and only wanted to win', 'He had no friends', 'He lived far away'], correct: 1, why: 'At first, Prabhat tied his happiness strictly to winning scores.' }
          ]
        },
        {
          id: 'e4-winner', section: 'Unit 4 · Poem & Wellness', title: 'The Winner & Yoga — A Way of Life',
          idea: 'Active outdoor play and mindful yoga keep both the body and mind strong.',
          explain: 'In Georgia Heard’s poem "The Winner", children race barefoot across green grass at dusk until "Night wins!" and calls them indoors. "Yoga — A Way of Life" introduces asanas, pranayama, and balance as India’s timeless gift for physical health and mental calm.',
          example: 'Personification in "The Winner": "Night wins!" treats darkness like a player winning the game.',
          check: [
            { q: 'In "The Winner" (Unit 4), what happens at dusk when the game ends?', options: ['The sun rises', 'Night wins and the children must go home', 'It starts snowing', 'The ball disappears'], correct: 1, why: 'In the poem, "Night wins!" as evening darkness brings play to a close.' },
            { q: 'Which aspect of health does yoga strengthen?', options: ['Only eyesight', 'Both physical flexibility and mental calm/focus', 'Only running speed', 'Only handwriting'], correct: 1, why: 'Yoga blends breathing, posture, and mindfulness to nurture body and mind.' }
          ]
        },
        {
          id: 'e4-voice', section: 'Unit 4 · Grammar', title: 'Active & Passive Voice',
          idea: 'Active voice highlights the doer; passive voice highlights the receiver of the action.',
          explain: 'To turn Active into Passive: make the object the new subject, add the matching "be" verb (is/are/was/were), use the V3 past participle, and add "by + doer" if needed.',
          example: 'Active: "Gajaraj ate the food." → Passive: "The food was eaten by Gajaraj."',
          check: [
            { q: 'Identify the Passive Voice sentence:', options: ['The dog chased the ball.', 'The ball was chased by the dog.', 'She writes a diary entry.', 'They played yoga together.'], correct: 1, why: 'In passive voice, the object becomes the subject ("was chased by...").' },
            { q: 'In "Buntee waited patiently outside the stable", which word is an adverb?', options: ['Buntee', 'waited', 'patiently', 'stable'], correct: 2, why: '"Patiently" describes how Buntee waited, making it an adverb of manner.' }
          ]
        }
      ],
      5: [
        {
          id: 'e5-bharat', section: 'Unit 5 · Culture', title: 'Hamara Bharat — Incredible India!',
          idea: 'India’s strength lies in its unity in diversity — hundreds of crafts, festivals, and traditions.',
          explain: 'Children from across India share their states’ proud heritage: Aipan folk art (Uttarakhand), Dhokra metal craft (Odisha), Coconut shell craft (Kerala), and Kondapalli toys (Andhra Pradesh) — showing how creativity connects our nation.',
          example: 'Theme: "Ek Bharat, Shreshtha Bharat" — different regions, one shared pride.',
          check: [
            { q: 'What is "Hamara Bharat — Incredible India!" mainly celebrating?', options: ['Only modern cities', 'India’s diverse regional arts, crafts, and cultural heritage', 'Only cricket tournaments', 'Foreign travel'], correct: 1, why: 'Students present unique folk arts and traditional crafts from different Indian states.' },
            { q: 'Which famous folk art from Uttarakhand uses white rice-paste patterns on red clay?', options: ['Aipan', 'Warli', 'Madhubani', 'Pattachitra'], correct: 0, why: 'Aipan is Uttarakhand’s traditional geometric folk art.' }
          ]
        },
        {
          id: 'e5-ila', section: 'Unit 5 · Inspiration', title: 'Ila Sachani — Embroidering Dreams with Her Feet',
          idea: 'Determination and family support can turn any challenge into a masterpiece.',
          explain: 'Born in Gujarat without usable hands, Ila Sachani refused to give up. Encouraged by her mother and grandmother, she learned to thread needles and create intricate Kathiawar embroidery using her feet — earning national recognition and inspiring millions.',
          example: 'Life lesson: "Where there is a will, there is a way."',
          check: [
            { q: 'Which traditional embroidery style did Ila Sachani master using her feet?', options: ['Chikankari', 'Kathiawar embroidery', 'Banarasi silk', 'Phulkari'], correct: 1, why: 'From Gujarat, Ila mastered intricate Kathiawar embroidery with her feet.' },
            { q: 'Who encouraged and trained Ila Sachani to stitch with her feet?', options: ['Her mother and grandmother', 'A foreign tourist', 'A factory boss', 'Her school bus driver'], correct: 0, why: 'Her family stood by her and patiently taught her how to thread and sew.' }
          ]
        },
        {
          id: 'e5-prayer', section: 'Unit 5 · Grammar', title: 'Prepositions, Conjunctions & Interjections',
          idea: 'Small linking words glue ideas together and show exact time, place, or emotion.',
          explain: 'Prepositions show relation (in, on, at, under, beside). Conjunctions join words or clauses (and, but, because, although, yet). Interjections express sudden feelings (Bravo!, Alas!, Hurrah!).',
          example: '"She practiced yoga daily because she wanted better focus."',
          check: [
            { q: 'Choose the correct conjunction: "She practiced yoga daily ___ she wanted better focus."', options: ['but', 'because', 'or', 'unless'], correct: 1, why: '"Because" introduces the reason why she practiced daily.' },
            { q: 'Which word is an interjection in "Bravo! You won the race."?', options: ['You', 'won', 'Bravo!', 'race'], correct: 2, why: '"Bravo!" expresses sudden praise/emotion.' }
          ]
        }
      ],
      6: [
        {
          id: 'e6-chair', section: 'Unit 5 · Poem', title: 'The Kites — Freedom, Imagination & Imagery',
          idea: 'Vivid imagery lets readers feel the thrill of flying high above the rooftops.',
          explain: 'In Daphne Lister’s poem "The Kites", colourful kites soar like birds on the wind. The poet wishes to ride the paper kite up into the sky, looking down at parks, rooftops, and tiny people below.',
          example: 'Simile: "Up in the air, see the kites fly like coloured birds."',
          check: [
            { q: 'In "The Kites", what are the colourful kites compared to?', options: ['Heavy stones', 'Coloured birds floating in the wind', 'Speeding trains', 'Falling leaves'], correct: 1, why: 'The poet compares soaring kites to brightly coloured birds in the sky.' },
            { q: 'What figure of speech compares two things using "like" or "as"?', options: ['Simile', 'Alliteration', 'Onomatopoeia', 'Hyperbole'], correct: 0, why: 'Similes use "like" or "as" to make vivid comparisons.' }
          ]
        },
        {
          id: 'e6-clauses', section: 'Unit 5 · Grammar', title: 'Phrases vs. Clauses (Main & Subordinate)',
          idea: 'A clause has a subject and a finite verb; a phrase does not.',
          explain: 'An independent (main) clause makes complete sense alone ("the kites soar high"). A dependent (subordinate) clause starts with words like when, because, if, or although and needs a main clause to finish the thought.',
          example: '"When the wind blows" (dependent clause) + "the kites soar high" (main clause).',
          check: [
            { q: 'Which preposition correctly completes: "Yoga keeps our mind ___ peace."?', options: ['at', 'into', 'over', 'between'], correct: 0, why: 'The standard idiomatic prepositional phrase is "at peace".' },
            { q: 'Which of these is a dependent (subordinate) clause?', options: ['under the blue sky', 'because she practised hard', 'bright yellow kite', 'ran quickly home'], correct: 1, why: 'It has a subject ("she") + verb ("practised") and starts with "because", so it cannot stand alone.' }
          ]
        },
        {
          id: 'e6-writing', section: 'Unit 5 · Writing', title: 'Diary Entry, Notice & Paragraph Structure',
          idea: 'Clear structure earns full format marks in every school exam writing task.',
          explain: 'A Diary Entry starts with Date, Day, Time, and "Dear Diary," in first person. A School Notice sits inside a box with School Name, NOTICE, Date, Heading, Body (What/When/Where), and Name/Post. A strong Paragraph has a Topic Sentence, supporting details, and a conclusion.',
          example: 'Keep notices crisp (40–50 words) and diaries reflective and personal.',
          check: [
            { q: 'Which of these MUST appear at the top of a Diary Entry?', options: ['Box border and "NOTICE"', 'Date, Day, Time, and "Dear Diary,"', 'Receiver’s PIN code', 'Signature of the Principal'], correct: 1, why: 'A diary entry records a personal memory anchored with Date, Day, Time, and salutation.' },
            { q: 'What is the ideal word limit for a crisp school Notice in Class VI exams?', options: ['5–10 words', '40–50 words', '400–500 words', '1000 words'], correct: 1, why: 'Notices should be concise and factual — typically 40–50 words.' }
          ]
        }
      ]
    },

    HINDI: {
      1: [
        {
          id: 'h1-matribhumi', section: 'पाठ 1', title: 'मातृभूमि (सोहनलाल द्विवेदी) — देशभक्ति और प्रकृति',
          idea: 'कविता में भारत की प्राकृतिक सुंदरता, नदियों, पर्वतों और महापुरुषों की भूमि के प्रति गौरव का भाव है।',
          explain: 'हिमालय भारत के मुकुट के समान है और हिंद महासागर इसके चरण पखारता है। गंगा-यमुना की त्रिवेणी, अमराइयों में कोयल की कूक और गौतम बुद्ध, राम-कृष्ण की जन्मभूमि के रूप में मातृभूमि का वंदन किया गया है।',
          example: 'भावार्थ: "वह जन्मभूमि मेरी, वह मातृभूमि मेरी" — अपनी मिट्टी के प्रति अनन्य प्रेम।',
          check: [
            { q: 'कविता में भारत के चरण कौन पखारता है?', options: ['हिमालय', 'हिंद महासागर (सिंधु)', 'झरने', 'बादल'], correct: 1, why: 'दक्षिण में स्थित सिंधु (हिंद महासागर) भारत के चरणों को धोता है।' },
            { q: '"मातृभूमि" कविता के रचयिता कौन हैं?', options: ['सोहनलाल द्विवेदी', 'कबीरदास', 'प्रेमचंद', 'रहीम'], correct: 0, why: 'सोहनलाल द्विवेदी ने "मातृभूमि" देशभक्ति कविता लिखी है।' }
          ]
        }
      ],
      2: [
        {
          id: 'h2-gol', section: 'पाठ 2', title: 'गोल (मेजर ध्यानचंद) — खेल भावना और लगन',
          idea: 'मेजर ध्यानचंद का संस्मरण सिखाता है कि खेल में सच्ची जीत अनुशासन, टीम-भावना और संयम से मिलती है।',
          explain: 'हॉकी के जादूगर मेजर ध्यानचंद ने बताया कि विपक्षी खिलाड़ी के आक्रामक व्यवहार का उत्तर गुस्से से नहीं, बल्कि और बेहतर खेलकर गोल दागने से देना चाहिए।',
          example: 'मेजर ध्यानचंद के जन्मदिवस 29 अगस्त को भारत में "राष्ट्रीय खेल दिवस" मनाया जाता है।',
          check: [
            { q: '"गोल" संस्मरण किस महान भारतीय खिलाड़ी से जुड़ा है?', options: ['सचिन तेंदुलकर', 'मेजर ध्यानचंद', 'मिल्खा सिंह', 'विश्वनाथन आनंद'], correct: 1, why: 'मेजर ध्यानचंद को "हॉकी का जादूगर" कहा जाता है।' },
            { q: 'मेजर ध्यानचंद का जन्मदिवस भारत में किस रूप में मनाया जाता है?', options: ['शिक्षक दिवस', 'राष्ट्रीय खेल दिवस', 'बाल दिवस', 'विज्ञान दिवस'], correct: 1, why: '29 अगस्त को राष्ट्रीय खेल दिवस के रूप में मनाया जाता है।' }
          ]
        }
      ],
      3: [
        {
          id: 'h3-pahli-boond', section: 'पाठ 3', title: 'पहली बूँद (गोपालकृष्ण कौल) — वर्षा का आगमन',
          idea: 'ग्रीष्म की तपन के बाद धरती पर गिरने वाली पहली वर्षा की बूँद नवजीवन, हरियाली और आनंद का संचार करती है।',
          explain: 'सूखी धरती के अधरों पर पहली बूँद अमृत के समान गिरती है; अंकुर फूट पड़ते हैं और मोर-पपीहे प्रसन्न हो उठते हैं।',
          example: 'पर्यायवाची: "मेघ" के पर्यायवाची बादल, जलद, घन हैं।',
          check: [
            { q: '"पहली बूँद" कविता में वर्षा की पहली बूँद धरती के लिए किसके समान है?', options: ['अमृत के समान', 'धूल के समान', 'आग के समान', 'पत्थर के समान'], correct: 0, why: 'तपती धरती को तृप्त करने वाली पहली बूँद नवजीवन देने वाले अमृत के समान है।' }
          ]
        }
      ],
      4: [
        {
          id: 'h4-haar-ki-jeet', section: 'पाठ 4', title: 'हार की जीत (सुदर्शन) — करुणा से हृदय परिवर्तन',
          idea: 'बाबा भारती की निस्वार्थ करुणा ने डाकू खड़गसिंह का हृदय बदल दिया — यही हार में भी सच्ची जीत है।',
          explain: 'खड़गसिंह अपाहिज बनकर बाबा भारती का प्रिय घोड़ा "सुलतान" छल से ले जाता है। बाबा भारती केवल इतना कहते हैं कि इस घटना को किसी से न बताना, वरना लोग दीन-दुखियों पर विश्वास करना छोड़ देंगे। यह सुनकर खड़गसिंह सुलतान को लौटा देता है।',
          example: 'संदेश: प्रेम और नैतिकता कठोर से कठोर हृदय को भी पिघला सकती है।',
          check: [
            { q: '"हार की जीत" कहानी में बाबा भारती के प्रिय घोड़े का क्या नाम था?', options: ['चेतक', 'सुलतान', 'बादल', 'पवन'], correct: 1, why: 'बाबा भारती अपने सुंदर और बलवान घोड़े "सुलतान" से बहुत स्नेह करते थे।' },
            { q: 'डाकू खड़गसिंह ने अंत में सुलतान को बाबा भारती के अस्तबल में क्यों लौटा दिया?', options: ['पुलिस के डर से', 'बाबा भारती के ऊँचे विचारों और करुणा से प्रभावित होकर', 'घोड़ा बीमार था', 'पैसे खत्म हो गए थे'], correct: 1, why: 'बाबा भारती की दीन-दुखियों के प्रति चिंता ने खड़गसिंह का हृदय परिवर्तन कर दिया।' }
          ]
        }
      ],
      5: [
        {
          id: 'h5-rahim', section: 'पाठ 5', title: 'रहीम के दोहे — नीति, विनम्रता और सच्ची मित्रता',
          idea: 'रहीमदास जी के दोहे सिखाते हैं कि सच्चा मित्र विपत्ति में परखा जाता है और हर छोटी-बड़ी वस्तु का अपना महत्व होता है।',
          explain: '"रहिमन देखि बड़ेन को, लघु न दीजिये डारि — जहाँ काम आवै सुई, कहा करै तरवारि" बताता है कि सुई का काम तलवार नहीं कर सकती।',
          example: 'दोहा: "तरुवर फल नहिं खात है, सरवर पियहि न पान" — सज्जन परोपकार के लिए संपत्ति संचित करते हैं।',
          check: [
            { q: 'रहीम के अनुसार जहाँ सुई काम आती है, वहाँ क्या काम नहीं आ सकती?', options: ['धागा', 'तलवार', 'कागज़', 'कलम'], correct: 1, why: 'हर छोटी वस्तु की अपनी अनूठी उपयोगिता होती है।' },
            { q: 'रहीम के दोहे के अनुसार सच्चे मित्र की पहचान कब होती है?', options: ['सुख के समय', 'विपत्ति (संकट) के समय', 'मेले में', 'उत्सव में'], correct: 1, why: '"विपति कसौटी जे कसे, तेई साँचे मीत" — संकट में साथ देने वाला ही सच्चा मित्र है।' }
          ]
        }
      ],
      6: [
        {
          id: 'h6-meri-maa', section: 'पाठ 6', title: 'मेरी माँ (रामप्रसाद बिस्मिल) — मातृभक्ति और स्वतंत्रता संग्राम',
          idea: 'क्रांतिकारी रामप्रसाद बिस्मिल ने अपनी आत्मकथा में अपनी माता के त्याग, साहस और संस्कारों को अपनी सबसे बड़ी शक्ति बताया है।',
          explain: 'बिस्मिल जी लिखते हैं कि उनकी माँ ने उन्हें शिक्षित करने और देशसेवा के मार्ग पर अडिग रहने का अटूट साहस दिया।',
          example: 'संदेश: माँ के संस्कार व्यक्ति के चरित्र की आधारशिला होते हैं।',
          check: [
            { q: '"मेरी माँ" पाठ के लेखक कौन हैं?', options: ['रामप्रसाद बिस्मिल', 'प्रेमचंद', 'महादेवी वर्मा', 'सुदर्शन'], correct: 0, why: 'महान क्रांतिकारी रामप्रसाद बिस्मिल ने जेल में अपनी आत्मकथा का यह अंश लिखा था।' }
          ]
        }
      ],
      7: [
        {
          id: 'h7-boond-samudra', section: 'पाठ 7', title: 'बूँद और समुद्र — जलचक्र और एकता का संदेश',
          idea: 'छोटी-छोटी बूँदों के मिलने से ही विशाल समुद्र बनता है, और जलचक्र से प्रकृति का संतुलन चलता है।',
          explain: 'सूर्य की गर्मी से समुद्र का जल भाप बनकर बादल बनता है और वर्षा के रूप में फिर धरती पर लौट आता है।',
          example: 'एकता में बल है — एक-एक बूँद मिलकर सागर बनाती है।',
          check: [
            { q: 'विशाल समुद्र का निर्माण कैसे होता है?', options: ['असंख्य छोटी-छोटी जल की बूँदों के मिलने से', 'केवल रेत से', 'पत्थरों से', 'हवा से'], correct: 0, why: 'बूँद-बूँद के मिलने से ही विशाल सागर बनता है।' }
          ]
        }
      ],
      8: [
        {
          id: 'h8-idgah', section: 'पाठ 8 (PA-2)', title: 'ईदगाह (प्रेमचंद) — त्याग और संवेदनशीलता',
          idea: 'ईदगाह कहानी बालक हामिद के निस्वार्थ प्रेम, विवेक और अपनी दादी अमीना के प्रति संवेदनशीलता को दर्शाती है।',
          explain: 'मेले में सभी बच्चे मिठाइयाँ और खिलौने खरीदते हैं, लेकिन हामिद अपने तीन पैसों से लोहे का चिमटा खरीदता है ताकि रोटी सेंकते समय उसकी दादी के हाथ न जलें।',
          example: 'मुहावरा: "दिल कचोटना" — मन में गहरी पीड़ा होना।',
          check: [
            { q: 'हामिद ने मेले में अपनी दादी अमीना के लिए क्या खरीदा?', options: ['मिट्टी का सिपाही', 'लोहे का चिमटा', 'जलेबी', 'काँच की चूड़ियाँ'], correct: 1, why: 'हामिद ने सोचा कि चिमटे से रोटी उतारते समय दादी की उँगलियाँ नहीं जलेंगी।' },
            { q: 'प्रेमचंद की कहानी "ईदगाह" में हामिद के पास कुल कितने पैसे थे?', options: ['दो पैसे', 'तीन पैसे', 'पाँच पैसे', 'दस पैसे'], correct: 1, why: 'हामिद के पास केवल तीन पैसे थे, जिनसे उसने चिमटा खरीदा।' }
          ]
        }
      ],
      9: [
        {
          id: 'h9-saye', section: 'पाठ 9 (PA-2)', title: 'साए — प्रकृति और जीवन का सहारा',
          idea: 'साए कविता/पाठ में वृक्षों की छाया, प्रकृति के संरक्षण और आपसी सहयोग के महत्व को समझाया गया है।',
          explain: 'पेड़ स्वयं धूप सहकर दूसरों को शीतल छाया देते हैं; उसी प्रकार मनुष्य को भी परोपकारी बनना चाहिए।',
          example: 'विलोम शब्द: "छाया" का विलोम "धूप" होता है।',
          check: [
            { q: '"साए" शब्द का क्या अर्थ है?', options: ['छाया / आश्रय', 'क्रोध', 'पर्वत', 'नदी'], correct: 0, why: '"साया" (बहुवचन "साए") का अर्थ छाया या आश्रय होता है।' }
          ]
        }
      ],
      10: [
        {
          id: 'h10-kabir', section: 'पाठ 10 (PA-2)', title: 'कबीर के दोहे — मीठी वाणी और समय का महत्व',
          idea: 'कबीरदास जी ने अपने दोहों में अहंकार त्यागने, मधुर बोलने और आज का काम आज ही करने की सीख दी है।',
          explain: '"ऐसी बानी बोलिए, मन का आपा खोय" में मधुर वाणी का महत्व है, और "काल्ह करै सो आज कर" में समय के सदुपयोग का संदेश है।',
          example: 'दोहा: "बुरा जो देखन मैं चला, बुरा न मिलिया कोय" — पहले अपने भीतर झाँकना चाहिए।',
          check: [
            { q: 'कबीर के अनुसार हमें कैसी वाणी बोलनी चाहिए?', options: ['अहंकार भरी', 'मधुर और शीतल वाणी', 'कठोर वाणी', 'बहुत तेज़ आवाज़ में'], correct: 1, why: 'मीठी वाणी बोलने से स्वयं को भी शीतलता मिलती है और सुनने वाले को भी सुख होता है।' },
            { q: '"काल्ह करै सो आज कर, आज करै सो अब" — इस दोहे में किसका महत्व बताया गया है?', options: ['धन का', 'समय के सदुपयोग का', 'क्रोध का', 'आलस्य का'], correct: 1, why: 'कबीर समय की कद्र करने और कार्य न टालने की प्रेरणा देते हैं।' }
          ]
        }
      ],
      11: [
        {
          id: 'h11-prakriti', section: 'पाठ 11 (Annual)', title: 'प्रकृति की सीख (सोहनलाल द्विवेदी)',
          idea: 'प्रकृति का हर तत्व—पर्वत, सागर, पृथ्वी, नभ और तरंग—मनुष्य को ऊँचा उठने, धैर्य रखने और विशाल हृदय बनने की प्रेरणा देता है।',
          explain: 'पर्वत कहता है शीश उठाकर ऊँचे बनो, सागर कहता है मन में गहराई लाओ, पृथ्वी कहती है धैर्य न छोड़ो, और नभ कहता है सारा संसार ढक लो।',
          example: 'पर्वत → ऊँचाई; सागर → गहराई; पृथ्वी → धैर्य; नभ → विस्तार।',
          check: [
            { q: '"प्रकृति की सीख" कविता में "धैर्य न छोड़ने" की सीख कौन देता है?', options: ['पर्वत', 'पृथ्वी', 'नभ', 'तरंग'], correct: 1, why: 'पृथ्वी कहती है — "धैर्य न छोड़ो, कितना ही हो सिर पर भार।"' },
            { q: 'पर्वत हमें क्या बनने की प्रेरणा देता है?', options: ['शीश उठाकर ऊँचे बनने की', 'डरकर छिपने की', 'आलस्य करने की', 'क्रोध करने की'], correct: 0, why: '"पर्वत कहता शीश उठाकर, तुम भी ऊँचे बन जाओ।"' }
          ]
        }
      ],
      12: [
        {
          id: 'h12-neelu', section: 'पाठ 12 (Annual)', title: 'नीलू (महादेवी वर्मा) — पशु-प्रेम और स्वामीभक्ति',
          idea: 'महादेवी वर्मा का रेखाचित्र "नीलू" एक स्वाभिमानी, संवेदनशील और कर्तव्यनिष्ठ कुत्ते की मर्मस्पर्शी कहानी है।',
          explain: 'नीलू की माँ लूसी की मृत्यु के बाद लेखिका ने उसका पालन-पोषण किया। नीलू सभी पालतू जीवों (खरगोश, पक्षियों) की रक्षा करता था और कभी किसी से डरता नहीं था।',
          example: 'संदेश: मूक प्राणियों में भी गहरा स्नेह, विवेक और कर्तव्यबोध होता है।',
          check: [
            { q: '"नीलू" रेखाचित्र की लेखिका कौन हैं?', options: ['महादेवी वर्मा', 'सुभद्रा कुमारी चौहान', 'मन्नू भंडारी', 'मीराबाई'], correct: 0, why: 'महादेवी वर्मा ने अपने पालतू जीवों पर अनेक प्रसिद्ध रेखाचित्र लिखे हैं।' },
            { q: 'नीलू की माँ का नाम क्या था?', options: ['लूसी', 'गौरा', 'गिल्लू', 'सोना'], correct: 0, why: 'अल्सेशियन कुतिया लूसी नीलू की माँ थी।' }
          ]
        }
      ],
      13: [
        {
          id: 'h13-patra-diary', section: 'पाठ 13 (Annual)', title: 'पत्र और डायरी — लेखन कला',
          idea: 'पत्र संवाद का सशक्त माध्यम है (औपचारिक और अनौपचारिक), जबकि डायरी अपने दैनिक अनुभवों और भावनाओं को ईमानदारी से लिखने की विधा है।',
          explain: 'औपचारिक पत्र प्रधानाचार्य या अधिकारियों को लिखे जाते हैं और अनौपचारिक पत्र मित्रों व परिवार को। डायरी लेखन में तिथि, दिन, समय और प्रथम पुरुष ("मैंने...") का प्रयोग होता है।',
          example: 'प्रधानाचार्य को अवकाश के लिए लिखा गया पत्र "औपचारिक पत्र" होता है।',
          check: [
            { q: 'अपने मित्र को जन्मदिन की बधाई देने के लिए लिखा गया पत्र किस प्रकार का पत्र है?', options: ['औपचारिक पत्र', 'अनौपचारिक पत्र', 'व्यापारिक पत्र', 'सरकारी आदेश'], correct: 1, why: 'परिवार और मित्रों को लिखे जाने वाले व्यक्तिगत पत्र "अनौपचारिक पत्र" कहलाते हैं।' },
            { q: 'डायरी लेखन की शुरुआत में क्या लिखना आवश्यक होता है?', options: ['तिथि, दिन और समय', 'केवल हस्ताक्षर', 'कहानी का शीर्षक', 'नक्शा'], correct: 0, why: 'डायरी में प्रतिदिन की तिथि, दिन और समय दर्ज किया जाता है।' }
          ]
        }
      ],
      14: [
        {
          id: 'h14-vyakaran', section: 'व्याकरण (PA-2)', title: 'विशेषण, क्रिया, काल और मुहावरे',
          idea: 'संज्ञा या सर्वनाम की विशेषता बताने वाले शब्द विशेषण कहलाते हैं और कार्य के होने का बोध कराने वाले शब्द क्रिया कहलाते हैं।',
          explain: 'काल के तीन भेद हैं: भूतकाल (बीता समय), वर्तमान काल (चल रहा समय) और भविष्यत् काल (आने वाला समय)।',
          example: '"ईमानदार बालक ने सच बोला" — यहाँ "ईमानदार" विशेषण है और "बोला" भूतकाल की क्रिया है।',
          check: [
            { q: '"मीठा आम" में "मीठा" शब्द व्याकरण की दृष्टि से क्या है?', options: ['संज्ञा', 'सर्वनाम', 'विशेषण', 'क्रिया'], correct: 2, why: '"मीठा" शब्द आम (संज्ञा) की विशेषता बता रहा है, इसलिए यह विशेषण है।' },
            { q: '"कल हम विद्यालय जाएंगे" — यह वाक्य किस काल का है?', options: ['भूतकाल', 'वर्तमान काल', 'भविष्यत् काल', 'इनमें से कोई नहीं'], correct: 2, why: '"जाएंगे" आने वाले समय (भविष्यत् काल) का बोध कराता है।' }
          ]
        }
      ]
    },

    SANSKRIT: {
      1: [
        {
          id: 'san1-basics', section: 'पाठ 1–3', title: 'लिङ्ग, वचन और पुरुष (Sanskrit Sentence Foundations)',
          idea: 'संस्कृत में तीन लिङ्ग (पुंलिङ्ग, स्त्रीलिङ्ग, नपुंसकलिङ्ग), तीन वचन (एकवचन, द्विवचन, बहुवचन) और तीन पुरुष होते हैं।',
          explain: 'कर्ता जिस पुरुष और वचन का होता है, क्रिया भी उसी पुरुष और वचन की लगती है। जैसे — बालकः पठति (एकवचन), बालकौ पठतः (द्विवचन), बालकाः पठन्ति (बहुवचन)।',
          example: 'सः गच्छति (वह जाता है), तौ गच्छतः (वे दोनों जाते हैं), ते गच्छन्ति (वे सब जाते हैं)।',
          check: [
            { q: '"बालकाः" के साथ कौन-सी क्रिया सही है?', options: ['पठति', 'पठतः', 'पठन्ति', 'पठसि'], correct: 2, why: '"बालकाः" प्रथम पुरुष बहुवचन है, इसलिए "पठन्ति" आएगा।' }
          ]
        }
      ],
      2: [
        {
          id: 'san2-sarvanama', section: 'पाठ 2', title: 'एषः / एषा / एतत् — समीपवर्ती सर्वनाम',
          idea: 'पास की वस्तु या व्यक्ति के लिए पुंलिङ्ग में एषः, स्त्रीलिङ्ग में एषा और नपुंसकलिङ्ग में एतत् प्रयोग होता है।',
          explain: 'पुंलिङ्ग: एषः छात्रः (यह छात्र)। स्त्रीलिङ्ग: एषा छात्रा (यह छात्रा)। नपुंसकलिङ्ग: एतत् पुष्पम् (यह फूल)।',
          example: 'एतत् किम् अस्ति? एतत् पुस्तकम् अस्ति।',
          check: [
            { q: 'स्त्रीलिङ्ग एकवचन में "यह बालिका" का सही संस्कृत अनुवाद क्या है?', options: ['एषः बालिका', 'एषा बालिका', 'एतत् बालिका', 'सः बालिका'], correct: 1, why: 'स्त्रीलिङ्ग एकवचन के लिए "एषा" प्रयोग होता है।' }
          ]
        }
      ],
      3: [
        {
          id: 'san3-prashna', section: 'पाठ 3', title: 'प्रश्ननिर्माणम् — कः, का, किम्',
          idea: 'संस्कृत में प्रश्न बनाने के लिए पुंलिङ्ग में कः, स्त्रीलिङ्ग में का और नपुंसकलिङ्ग में किम् का प्रयोग किया जाता है।',
          explain: 'सः कः अस्ति? (वह कौन है?), सा का अस्ति? (वह कौन है?), तत् किम् अस्ति? (वह क्या है?)।',
          example: 'छात्रः पठति → कः पठति?',
          check: [
            { q: 'नपुंसकलिङ्ग एकवचन के लिए प्रश्नवाचक शब्द कौन-सा है?', options: ['कः', 'का', 'किम्', 'के'], correct: 2, why: '"तत् किम् अस्ति?" — नपुंसकलिङ्ग एकवचन में "किम्" प्रयुक्त होता है।' }
          ]
        }
      ],
      4: [
        {
          id: 'san4-vachana', section: 'पाठ 4', title: 'अहम्, आवाम्, वयम् (उत्तम पुरुष सर्वनाम)',
          idea: 'उत्तम पुरुष में "मैं" = अहम्, "हम दोनों" = आवाम्, और "हम सब" = वयम् होता है।',
          explain: 'क्रिया रूप: अहम् पठामि, आवाम् पठावः, वयम् पठामः।',
          example: 'वयम् विद्यालयं गच्छामः। (हम सब विद्यालय जाते हैं।)',
          check: [
            { q: '"वयम्" (हम सब) के साथ "लिख्" धातु का सही रूप क्या होगा?', options: ['लिखामि', 'लिखावः', 'लिखामः', 'लिखन्ति'], correct: 2, why: '"वयम्" उत्तम पुरुष बहुवचन है, इसलिए "लिखामः" आएगा।' }
          ]
        }
      ],
      5: [
        {
          id: 'san5-madhyama', section: 'पाठ 5', title: 'त्वम्, युवाम्, यूयम् (मध्यम पुरुष सर्वनाम)',
          idea: 'मध्यम पुरुष में "तुम" = त्वम्, "तुम दोनों" = युवाम्, और "तुम सब" = यूयम् होता है।',
          explain: 'क्रिया रूप: त्वम् लिखसि, युवाम् लिखथः, यूयम् लिखथ।',
          example: 'त्वम् कुत्र गच्छसि? (तुम कहाँ जा रहे हो?)',
          check: [
            { q: '"युवाम्" (तुम दोनों) के साथ कौन-सी क्रिया शुद्ध है?', options: ['गच्छसि', 'गच्छथः', 'गच्छथ', 'गच्छतः'], correct: 1, why: 'मध्यम पुरुष द्विवचन में "-थः" प्रत्यय लगता है ("गच्छथः")।' }
          ]
        }
      ],
      6: [
        {
          id: 'san6-karaka-1', section: 'पाठ 6', title: 'कर्ता, कर्म और करण कारक (प्रथमा–तृतीया विभक्ति)',
          idea: 'कर्ता में प्रथमा, कर्म में द्वितीया और साधन (करण) में तृतीया विभक्ति लगती है।',
          explain: 'बालकः कलमेन पत्रं लिखति — यहाँ "बालकः" कर्ता (प्रथमा), "पत्रम्" कर्म (द्वितीया) और "कलमेन" करण (तृतीया) है।',
          example: 'सः हस्तेन खादति। (वह हाथ से खाता है।)',
          check: [
            { q: '"बालकः कलमेन लिखति" में "कलमेन" किस कारक/विभक्ति का उदाहरण है?', options: ['कर्ता (प्रथमा)', 'कर्म (द्वितीया)', 'करण (तृतीया)', 'अपादान (पञ्चमी)'], correct: 2, why: 'लिखने का साधन कलम है, अतः तृतीया विभक्ति (करण कारक) लगी है।' }
          ]
        }
      ],
      7: [
        {
          id: 'san7-karaka-2', section: 'पाठ 7', title: 'सम्प्रदान, अपादान और अधिकरण कारक (चतुर्थी–सप्तमी)',
          idea: 'देने के योग में चतुर्थी, अलग होने में पञ्चमी, सम्बन्ध में षष्ठी और स्थान (में/पर) के लिए सप्तमी विभक्ति लगती है।',
          explain: 'वृक्षात् पत्राणि पतन्ति (पञ्चमी — अलग होना); वने सिंहाः वसन्ति (सप्तमी — स्थान)।',
          example: 'नद्याम् जलं अस्ति। (नदी में जल है।)',
          check: [
            { q: '"वृक्षात् पत्रं पतति" में "वृक्षात्" में कौन-सी विभक्ति है?', options: ['तृतीया', 'चतुर्थी', 'पञ्चमी (अपादान)', 'सप्तमी'], correct: 2, why: 'पत्ता वृक्ष से अलग हो रहा है, इसलिए अपादान कारक (पञ्चमी विभक्ति) है।' }
          ]
        }
      ],
      8: [
        {
          id: 'san8-avyaya', section: 'पाठ 8 (PA-2)', title: 'अव्ययपदानि और सदाचारः',
          idea: 'जो शब्द तीनों लिङ्गों, सभी विभक्तियों और वचनों में एक समान रहते हैं (बदलते नहीं), उन्हें अव्यय कहते हैं।',
          explain: 'प्रमुख अव्यय शब्द: अत्र (यहाँ), तत्र (वहाँ), कुत्र (कहाँ), सर्वत्र (सब जगह), अधुना (अब), श्वः (आने वाला कल), ह्यः (बीता हुआ कल)।',
          example: 'ईश्वरः सर्वत्र अस्ति। (ईश्वर सब जगह है।)',
          check: [
            { q: 'संस्कृत में "यहाँ" के लिए कौन-सा अव्यय प्रयोग होता है?', options: ['तत्र', 'अत्र', 'कुत्र', 'सर्वत्र'], correct: 1, why: '"अत्र" का अर्थ यहाँ, "तत्र" का वहाँ और "कुत्र" का कहाँ होता है।' },
            { q: 'निम्नलिखित में से कौन-सा शब्द "अव्यय" है?', options: ['बालकः', 'लता', 'सर्वत्र', 'फलम्'], correct: 2, why: '"सर्वत्र" का रूप कभी नहीं बदलता, अतः यह अव्यय है।' }
          ]
        }
      ],
      9: [
        {
          id: 'san9-shabdroop', section: 'पाठ 9 (PA-2)', title: 'शब्दरूपाणि — बालक, लता और फल',
          idea: 'संस्कृत में संज्ञा शब्दों के रूप विभक्तियों (प्रथमा से सप्तमी) और वचनों के अनुसार चलते हैं।',
          explain: 'अकारान्त पुंलिङ्ग "बालक" (बालकः, बालकौ, बालकाः), आकारान्त स्त्रीलिङ्ग "लता" (लता, लते, लताः), और नपुंसकलिङ्ग "फल" (फलम्, फले, फलानि)।',
          example: 'वृक्षात् फलानि पतन्ति। (पेड़ से फल गिरते हैं — पञ्चमी विभक्ति "वृक्षात्")।',
          check: [
            { q: '"फलम्" शब्द का बहुवचन रूप क्या होगा?', options: ['फले', 'फलानि', 'फलाः', 'फलस्य'], correct: 1, why: 'नपुंसकलिङ्ग प्रथमा विभक्ति में फलम् — फले — फलानि होता है।' },
            { q: '"बालकस्य" में कौन-सी विभक्ति है?', options: ['प्रथमा', 'तृतीया', 'षष्ठी', 'सप्तमी'], correct: 2, why: 'षष्ठी एकवचन में "बालकस्य" (बालक का) रूप बनता है।' }
          ]
        }
      ],
      10: [
        {
          id: 'san10-dhaturoop', section: 'पाठ 10 (PA-2)', title: 'धातुरूपाणि — लट् एवं लृट् लकारः',
          idea: 'वर्तमान काल के लिए लट् लकार (पठति) तथा भविष्यत् काल के लिए लृट् लकार (पठिष्यति) का प्रयोग होता है।',
          explain: 'लट् लकार: पठति, पठतः, पठन्ति; मध्यम पुरुष: पठसि, पठथः, पठथ; उत्तम पुरुष: पठामि, पठावः, पठामः। लृट् लकार में गम् धातु का रूप "गमिष्यति" बनता है।',
          example: 'अहम् पुस्तकं पठामि। (मैं पुस्तक पढ़ता हूँ।) / अहम् ग्रामं गमिष्यामि। (मैं गाँव जाऊँगा।)',
          check: [
            { q: '"त्वम्" (तुम) के साथ "पठ्" धातु लट् लकार में कौन-सा रूप सही है?', options: ['पठति', 'पठसि', 'पठामि', 'पठन्ति'], correct: 1, why: '"त्वम्" मध्यम पुरुष एकवचन है, इसलिए "पठसि" लगता है।' },
            { q: '"गम्" धातु का लृट् लकार (भविष्यत् काल) प्रथम पुरुष एकवचन रूप क्या है?', options: ['गच्छति', 'अगच्छत्', 'गमिष्यति', 'गच्छतु'], correct: 2, why: 'भविष्यत् काल में गम् का रूप गमिष्यति, गमिष्यतः, गमिष्यन्ति चलता है।' }
          ]
        }
      ],
      11: [
        {
          id: 'san11-sankhya', section: 'पाठ 11 (PA-2)', title: 'संस्कृत संख्या (1–20) और सूक्तयः',
          idea: 'संस्कृत में 1 से 4 तक संख्याओं के रूप लिङ्ग के अनुसार बदलते हैं, जबकि 5 से आगे सभी लिङ्गों में समान रहते हैं।',
          explain: 'पुंलिङ्ग: एकः, द्वौ, त्रयः, चत्वारः। स्त्रीलिङ्ग: एका, द्वे, तिस्रः, चतस्रः। 5 = पञ्च, 6 = षट्, 7 = सप्त, 8 = अष्ट, 9 = नव, 10 = दश।',
          example: 'सप्ताहे सप्त दिवसाः भवन्ति। (सप्ताह में सात दिन होते हैं।)',
          check: [
            { q: 'संस्कृत में "दस" (10) को क्या कहते हैं?', options: ['नव', 'दश', 'एकादश', 'विंशतिः'], correct: 1, why: '9 = नव, 10 = दश, 11 = एकादश, 20 = विंशतिः।' }
          ]
        }
      ],
      12: [
        {
          id: 'san12-lang', section: 'पाठ 12 (Annual)', title: 'लङ् लकारः (भूतकाल — Past Tense)',
          idea: 'बीते हुए समय (भूतकाल) को बताने के लिए धातु से पहले "अ" लगाकर लङ् लकार का प्रयोग करते हैं।',
          explain: 'पठ् (लङ् लकार): अपठत्, अपठताम्, अपठन्। जैसे — छात्रः पाठम् अपठत् (छात्र ने पाठ पढ़ा)।',
          example: 'सः ह्यः विद्यालयम् अगच्छत्। (वह कल विद्यालय गया।)',
          check: [
            { q: '"पठ्" धातु का लङ् लकार (भूतकाल) प्रथम पुरुष एकवचन रूप क्या है?', options: ['पठति', 'पठिष्यति', 'अपठत्', 'पठतु'], correct: 2, why: 'लङ् लकार में धातु से पूर्व "अ" जुड़ता है — अपठत्।' }
          ]
        }
      ],
      13: [
        {
          id: 'san13-lot', section: 'पाठ 13 (Annual)', title: 'लोट् लकारः (आज्ञार्थक — Imperative)',
          idea: 'आज्ञा, अनुरोध या आशीर्वाद देने के लिए लोट् लकार का प्रयोग होता है।',
          explain: 'पठ् (लोट् लकार): पठतु, पठताम्, पठन्तु; मध्यम पुरुष: पठ, पठतम्, पठत। जैसे — सत्यं वद, धर्मं चर।',
          example: 'सर्वे भवन्तु सुखिनः। (सभी सुखी हों — "भवन्तु" लोट् लकार बहुवचन है)।',
          check: [
            { q: '"सत्यं वद" (सत्य बोलो) में "वद" किस लकार का रूप है?', options: ['लट् लकारः', 'लृट् लकारः', 'लोट् लकारः (आज्ञार्थक)', 'लङ् लकारः'], correct: 2, why: 'आज्ञा या उपदेश के लिए लोट् लकार मध्यम पुरुष एकवचन ("वद") का प्रयोग होता है।' }
          ]
        }
      ],
      14: [
        {
          id: 'san14-subhashitani', section: 'पाठ 14 (Annual)', title: 'सुभाषितानि — विद्या और परिश्रम का महत्व',
          idea: 'सुभाषित (सुंदर वचन) हमें विद्या, विनम्रता, उद्यम (परिश्रम) और मैत्री की प्रेरणा देते हैं।',
          explain: '"उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः" — कार्य परिश्रम से सिद्ध होते हैं, केवल मन में सोचने से नहीं। "विद्या ददाति विनयम्" — विद्या विनम्रता देती है।',
          example: 'सुप्तस्य सिंहस्य मुखे मृगाः न प्रविशन्ति।',
          check: [
            { q: '"उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः" — कार्य किससे सिद्ध होते हैं?', options: ['केवल सोचने से', 'उद्यम (परिश्रम) से', 'सोने से', 'क्रोध से'], correct: 1, why: 'परिश्रम (उद्यम) से ही लक्ष्य प्राप्त होते हैं।' }
          ]
        }
      ],
      15: [
        {
          id: 'san15-samaya', section: 'पाठ 15 (Annual)', title: 'समय-लेखनम् (संस्कृत में समय बताना)',
          idea: 'संस्कृत में पूरे घंटे को "वादनम्", सवा को "सपाद", साढ़े को "सार्ध" और पौने को "पादोन" कहते हैं।',
          explain: '5:00 = पञ्चवादनम्; 5:15 = सपाद-पञ्चवादनम्; 5:30 = सार्ध-पञ्चवादनम्; 5:45 = पादोन-षड्वादनम्।',
          example: 'अहम् प्रातः षड्वादने उत्तिष्ठामि। (मैं सुबह 6 बजे उठता हूँ।)',
          check: [
            { q: 'संस्कृत में "7:30" (साढ़े सात बजे) को क्या लिखेंगे?', options: ['सपाद-सप्तवादनम्', 'सार्ध-सप्तवादनम्', 'पादोन-सप्तवादनम्', 'अष्टवादनम्'], correct: 1, why: '"सार्ध" का अर्थ आधा (30 मिनट) अधिक होता है — सार्ध-सप्तवादनम्।' }
          ]
        }
      ],
      16: [
        {
          id: 'san16-pratyaya', section: 'पाठ 16 (Annual)', title: 'क्त्वा एवं तुमुन् प्रत्यय परिचयः',
          idea: '"करके" अर्थ में क्त्वा प्रत्यय (पठित्वा) और "के लिए" अर्थ में तुमुन् प्रत्यय (पठितुम्) जुड़ता है।',
          explain: 'पठ् + क्त्वा = पठित्वा (पढ़कर); गम् + क्त्वा = गत्वा (जाकर); पठ् + तुमुन् = पठितुम् (पढ़ने के लिए)।',
          example: 'सः भोजनं खादित्वा विद्यालयं गच्छति। (वह भोजन खाकर विद्यालय जाता है।)',
          check: [
            { q: '"पठ् + क्त्वा" से कौन-सा शब्द बनता है?', options: ['पठितुम्', 'पठित्वा', 'पठति', 'अपठत्'], correct: 1, why: 'क्त्वा प्रत्यय जुड़ने पर "पठित्वा" (पढ़कर) बनता है।' }
          ]
        }
      ],
      17: [
        {
          id: 'san17-varnaparichaya', section: 'पाठ 17 (Annual)', title: 'विलोमपदानि, पर्यायपदानि एवं वाक्य-रचना',
          idea: 'शब्दकोश और विलोम/पर्याय शब्दों के अभ्यास से शुद्ध संस्कृत वाक्य-रचना सरल हो जाती है।',
          explain: 'विलोम: सुखम् × दुःखम्, मित्रम् × शत्रुः, दिवसः × रात्रिः, सत्यम् × असत्यम्। पर्याय: जलम् = वारि/नीरम्, सूर्यः = रविः/भानुः।',
          example: 'सत्यमेव जयते। (सत्य की ही विजय होती है।)',
          check: [
            { q: 'संस्कृत में "मित्रम्" शब्द का सही विलोम पद क्या है?', options: ['सखा', 'शत्रुः', 'बन्धुः', 'गुरुः'], correct: 1, why: '"मित्रम्" का विपरीतार्थक पद "शत्रुः" (दुश्मन) होता है।' }
          ]
        }
      ]
    },
    FRENCH: {
      1: [
        {
          id: 'frn1-basics', section: 'Unit 1', title: 'French Greetings, Pronouns & Verb "Être"',
          idea: 'Basic French conversations start with polite greetings (Bonjour, Merci), subject pronouns (Je, Tu, Il/Elle), and the essential verb "être" (to be).',
          explain: 'Use "tu" with friends and "vous" for elders or teachers. Conjugation of être: je suis (I am), tu es (you are), il/elle est (he/she is), nous sommes (we are), vous êtes (you are), ils/elles sont (they are).',
          example: 'Bonjour ! Je suis élève. Comment ça va ? — Ça va bien, merci !',
          check: [
            { q: 'Which French pronoun is used politely for a teacher or elder?', options: ['Tu', 'Vous', 'Il', 'Je'], correct: 1, why: '"Vous" is both plural "you" and the polite singular form.' },
            { q: 'Complete: "Je ____ élève." (I am a student.)', options: ['es', 'est', 'suis', 'sont'], correct: 2, why: 'With "je", the verb être takes the form "suis".' }
          ]
        }
      ]
    }
  };

  registerClassData('6', { concepts });
})();
