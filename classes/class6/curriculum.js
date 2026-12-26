/**
 * Class VI — curriculum data (subjects, chapters, papers, webapps, exam dates).
 * Paths are relative to the app root.
 */
(function () {
  // Subjects & Chapter Database (NCERT Class VI 2026-2027)
  const subjects = [
    {
      id: 'MATH',
      name: 'Mathematics',
      book: 'Ganita Prakash',
      code: 'MATH-06',
      count: 10,
      folder: 'ALL_CHAPTERS/GANITAPRAKAASH_MATH',
      filePattern: (i) => `ALL_CHAPTERS/GANITAPRAKAASH_MATH/ch${i}.pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/Ganit_Prakash_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/MATH_VIA_SMP_GANITPRAKAASH.pdf',
      khanQuery: 'class 6 ncert mathematics',
      chapters: [
        'Patterns in Mathematics',
        'Lines and Angles',
        'Number Play',
        'Data Handling',
        'Prime Time',
        'Perimeter and Area',
        'Fractions',
        'Playing with Constructions',
        'Symmetry',
        'The Other Side of Zero (Integers)'
      ]
    },
    {
      id: 'SCIENCE',
      name: 'Science',
      book: 'Curiosity',
      code: 'SCI-06',
      count: 12,
      folder: 'ALL_CHAPTERS/CURIOSITY-SCIENCE',
      filePattern: (i) => `ALL_CHAPTERS/CURIOSITY-SCIENCE/ch${i}.pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/Science_Curiosity_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SCIENCE_VIA_SMP_CURIOSITY.pdf',
      khanQuery: 'class 6 science ncert',
      chapters: [
        'The Wonderful World of Science',
        'Diversity in the Living World',
        'Mindful Eating: Path to a Healthy Body',
        'Exploring Magnets',
        'Measurement of Length and Motion',
        'Materials Around Us',
        'Temperature and its Measurement',
        'A Journey through States of Water',
        'Methods of Separation in Everyday Life',
        'Living Creatures: Exploring Characteristics',
        "Nature's Treasures",
        'Beyond Earth'
      ]
    },
    {
      id: 'SSC',
      name: 'Social Science',
      book: 'Exploring Society: India and Beyond',
      code: 'SOC-06',
      count: 16,
      folder: 'ALL_CHAPTERS/SSC',
      filePattern: (i) => `ALL_CHAPTERS/SSC/ch${i}.pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/Social_Science_Exploring_India_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SOCIAL SCIENCE_VIA_SMP_.pdf',
      khanQuery: 'class 6 ncert social science geography history',
      chapters: [
        'Locating Places on the Earth',
        'Oceans and Continents',
        'Landforms and Life',
        'Timeline and Sources of History',
        'India, That is Bharat',
        'The Beginnings of Indian Civilisation',
        "India's Cultural Roots",
        'Unity in Diversity',
        'Family and Community',
        'Grassroots Democracy - Part 1 (Governance)',
        'Grassroots Democracy - Part 2 (Rural Local Govt)',
        'Grassroots Democracy - Part 3 (Urban Local Govt)',
        'The Value of Work',
        'Economic Activities Around Us',
        'NCERT Glossary & Key Terms',
        'Constitution Preamble & Textbook Overview'
      ]
    },
    {
      id: 'ENGLISH',
      name: 'English',
      book: 'Poorvi',
      code: 'ENG-06',
      count: 6,
      folder: 'ALL_CHAPTERS/POORVI_ENGLISH',
      filePattern: (i) => `ALL_CHAPTERS/POORVI_ENGLISH/ch${i}.pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/English_Poorvi_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/English_VIA_SMP_POORVI.pdf',
      khanQuery: 'grade 6 english grammar and comprehension',
      chapters: [
        'A Bottle of Dew',
        'The Raven and the Fox',
        'Rama to the Rescue',
        'Unit 4: Sports & Wellness (Change of Heart, The Winner, Yoga)',
        'Unit 5: Culture & Tradition (Hamara Bharat, The Kites, Ila Sachani)',
        'Unit 5 & Grammar Practice (Voice, Adverbs, Conjunctions)'
      ],
      termSyllabi: {
        PA1: { label: 'PA-1', chapters: [1, 2, 3] },
        MIDTERM: { label: 'Mid-Term', chapters: [1, 2, 3, 4, 5, 6] },
        PA2: { label: 'PA-2', chapters: [4, 5, 6] },
        ANNUAL: { label: 'Annual', chapters: [1, 2, 3, 4, 5, 6] }
      }
    },
    {
      id: 'HINDI',
      name: 'Hindi',
      book: 'Malhaar',
      code: 'HIN-06',
      count: 14,
      folder: 'ALL_CHAPTERS/MALLHAR_HINDI',
      filePattern: (i) => `ALL_CHAPTERS/MALLHAR_HINDI/ch${i}.pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/Hindi_mallhar_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/Hindi_VIA_SMP_MALHAAR.pdf',
      khanQuery: 'class 6 hindi ncert vyakaran',
      chapters: [
        'मातृभूमि',
        'गोल',
        'पहली बूँद',
        'हार की जीत',
        'रहीम के दोहे',
        'मेरी माँ',
        'जलाते चलो',
        'सत्रिया और बिहू नृत्य',
        'मैया मैं नहिं माखन खायो',
        'परीक्षा',
        'चेतक की वीरता',
        'हिंद महासागर में छोटा-सा हिंदुस्तान',
        'पेड़ की बात',
        'अभ्यास और व्याकरण'
      ],
      termSyllabi: {
        PA1: { label: 'PA-1', chapters: [1, 2, 3] },
        MIDTERM: { label: 'Mid-Term', chapters: [1, 2, 3, 4, 5, 6, 7] },
        PA2: { label: 'PA-2', chapters: [8, 9, 10, 14] },
        ANNUAL: { label: 'Annual', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }
      }
    },
    {
      id: 'SANSKRIT',
      name: 'Sanskrit',
      book: 'Deepakam',
      code: 'SAN-06',
      count: 17,
      folder: 'ALL_CHAPTERS/DIPAKAM',
      filePattern: (i) => `ALL_CHAPTERS/DIPAKAM/CH_ (${i}).pdf`,
      syllabus: 'CURRICULUM/SYLLABUS/Sankrit_Dipakam_Syllabus.pdf',
      samplePaper: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SANSKRIT_VIA_SMP_.pdf',
      khanQuery: 'ncert sanskrit class 6 deepakam',
      chapters: [
        'पाठ 1: वर्णमाला (स्वर एवं व्यञ्जन)',
        'पाठ 2: एषः कः / एषा का',
        'पाठ 3: अहं च त्वं च',
        'पाठ 4: अहं प्रातः उत्तिष्ठामि',
        'पाठ 5: शूराः वयं धीराः वयम्',
        'पाठ 6: महान् चित्रकारः',
        'पाठ 7: अतिथिदेवो भव',
        'पाठ 8: अव्ययपदानि और सदाचारः',
        'पाठ 9: शब्दरूपाणि (बालक, लता, फल)',
        'पाठ 10: धातुरूपाणि (लट् एवं लृट् लकारः)',
        'पाठ 11: संस्कृत संख्या (1–20) और सूक्तयः',
        'पाठ 12: लङ् लकारः (भूतकाल)',
        'पाठ 13: लोट् लकारः (आज्ञार्थक)',
        'पाठ 14: सुभाषितानि (विद्या और परिश्रम)',
        'पाठ 15: समय-लेखनम्',
        'पाठ 16: क्त्वा एवं तुमुन् प्रत्यय',
        'पाठ 17: विलोम, पर्याय एवं वाक्य-रचना'
      ],
      termSyllabi: {
        PA1: { label: 'PA-1', chapters: [1, 2, 3, 4] },
        MIDTERM: { label: 'Mid-Term', chapters: [1, 2, 3, 4, 5, 6, 7] },
        PA2: { label: 'PA-2', chapters: [8, 9, 10, 11] },
        ANNUAL: { label: 'Annual', chapters: Array.from({ length: 17 }, (_, i) => i + 1) }
      }
    },
    {
      id: 'FRENCH',
      name: 'French',
      book: 'Language Curriculum',
      code: 'FRN-06',
      count: 1,
      folder: 'CURRICULUM/SYLLABUS',
      filePattern: () => 'CURRICULUM/SYLLABUS/French_Language_Syllabus.pdf',
      syllabus: 'CURRICULUM/SYLLABUS/French_Language_Syllabus.pdf',
      samplePaper: null,
      khanQuery: 'beginner french vocabulary for kids',
      chapters: ['Introduction to French Grammar & Vocabulary']
    }
  ];
  
  // Sample Papers Database
  const samplePapers = [
    {
      id: 'sp_math',
      title: 'Mathematics Mid-Term Examination Paper',
      subject: 'Mathematics',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/MATH_VIA_SMP_GANITPRAKAASH.pdf',
      description: 'Covers Patterns, Lines & Angles, and Data Handling with step-by-step problem sets.'
    },
    {
      id: 'sp_sci',
      title: 'Science Mid-Term Assessment Paper',
      subject: 'Science',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SCIENCE_VIA_SMP_CURIOSITY.pdf',
      description: 'Components of Food, Living World Diversity, and Magnetism evaluation paper.'
    },
    {
      id: 'sp_eng',
      title: 'English Grammar & Literature Sample Paper',
      subject: 'English',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/English_VIA_SMP_POORVI.pdf',
      description: 'Reading comprehension, poem analysis, nouns, adjectives, and composition.'
    },
    {
      id: 'sp_ssc',
      title: 'Social Science Evaluation Paper',
      subject: 'Social Science',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SOCIAL SCIENCE_VIA_SMP_.pdf',
      description: 'Earth geography, Continents & Oceans, and Historical timeline questions.'
    },
    {
      id: 'sp_hin',
      title: 'Hindi Vyakaran & Sahitya Assessment',
      subject: 'Hindi',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/Hindi_VIA_SMP_MALHAAR.pdf',
      description: 'Comprehensive evaluation on grammar, prose comprehension, and poetry.'
    },
    {
      id: 'sp_san',
      title: 'Sanskrit Language & Grammar Practice',
      subject: 'Sanskrit',
      term: 'Mid-Term',
      path: 'CURRICULUM/SAMPLE_PAPERS/MID_TERM/SANSKRIT_VIA_SMP_.pdf',
      description: 'Shloka recitation, shabd roop, dhatu roop, and Sanskrit sentence translation.'
    }
  ];
  
  // Interactive Webapps Database
  const webapps = [
    {
      id: 'math_patterns',
      cognitive: {"primary":"epistemic_curiosity","secondary":"divergent_creativity","mentalWorkout":"Spot hidden visual growth rules inside dot sequences."},
      subjectId: 'MATH',
      chapterNum: 1,
      title: 'Dot-Pattern & Sequence Visualizer',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/patterns_visualizer.html',
      description: 'Stack odd numbers into squares, build triangular numbers, and explore Virahānka sequences (Ch 1).',
      presets: { 'm1-sequences': 'odd_squares', 'm1-visualise': 'triangular', 'm1-relations': 'virahanka', 'm1-shapes': 'polygons' }
    },
    {
      id: 'math_angles',
      cognitive: {"primary":"logical_deduction","secondary":"scientific_rationality","mentalWorkout":"Predict angle types before rotating the protractor ray."},
      subjectId: 'MATH',
      chapterNum: 2,
      title: 'Lines & Angles Interactive Protractor Lab',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/lines_angles_lab.html',
      description: 'Drag a ray on a 360° protractor to master Acute, Right, Obtuse, Straight & Reflex angles (Ch 2).',
      presets: { 'm2-point-line': 'ray', 'm2-angle': 'acute', 'm2-measure': 'right', 'm2-types': 'obtuse' }
    },
    {
      id: 'math_numbers',
      cognitive: {"primary":"logical_deduction","secondary":"metacognition","mentalWorkout":"Debug number-sense traps using mental estimation."},
      subjectId: 'MATH',
      chapterNum: 3,
      title: '50-Question Master Number Play Challenge',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/mathquiz_numbers.html',
      description: 'Prime numbers, factors, divisibility tests, and integer rules.',
      presets: { 'm3-supercells': 'supercells', 'm3-digits': 'kaprekar', 'm3-collatz': 'collatz', 'm3-estimate': 'estimate', 'm3-games': 'games' }
    },
    {
      id: 'math_datahandling',
      cognitive: {"primary":"systems_thinking","secondary":"step_decomposition","mentalWorkout":"Turn raw tallies into visual patterns and comparisons."},
      subjectId: 'MATH',
      chapterNum: 4,
      title: 'Data Handling Interactive Sandbox',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/index_datahandling_ch04.html',
      description: 'Frequency tables, tally marks, bar charts, and data interpretation simulator.',
      presets: { 'm4-organise': 'tally', 'm4-pictograph': 'pictograph', 'm4-bargraph': 'bargraph' }
    },
    {
      id: 'math_primes',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Eliminate composites systematically and factor numbers into prime atoms."},
      subjectId: 'MATH',
      chapterNum: 5,
      title: 'Prime Sieve & Factor Tree Lab',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/prime_sieve_tree.html',
      description: 'Interactive Sieve of Eratosthenes (1–50) and live prime factorisation builder (Ch 5).',
      presets: { 'm5-common': 'common', 'm5-primes': 'sieve', 'm5-coprime': 'coprime', 'm5-factorise': 'tree', 'm5-divisibility': 'divisibility' }
    },
    {
      id: 'math_perimeter_area',
      cognitive: {"primary":"divergent_creativity","secondary":"systems_thinking","mentalWorkout":"Reshape equal-area tiles to discover how perimeter changes."},
      subjectId: 'MATH',
      chapterNum: 6,
      title: 'Perimeter & Area Grid Tile Builder',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/perimeter_area_grid.html',
      description: 'Paint unit squares to compare Area vs. glowing Perimeter boundaries (Ch 6).',
      presets: { 'm6-perimeter': 'perimeter', 'm6-area': 'area', 'm6-triangle': 'triangle' }
    },
    {
      id: 'math_ch6_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Follow the minimum steps and beat the jumbled-step traps."},
      subjectId: 'MATH',
      chapterNum: 6,
      title: 'Step-by-Step Solver · Ch 6 Perimeter & Area',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=6',
      description: '3-level Guided Step-by-Step solver + Jumble Steps Puzzle with unit/formula traps (Ch 6).',
      presets: {}
    },
    {
      id: 'math_fractions',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Align unlike denominators step-by-step using visual LCM slices."},
      subjectId: 'MATH',
      chapterNum: 7,
      title: 'Fractions Visual Slicer & LCM Lab',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/fractions_slicer.html',
      description: 'Interactive fraction bars, number line, and LCM common-denominator visualiser (Ch 7).',
      presets: { 'm7-units': 'unit', 'm7-numberline': 'numberline', 'm7-equivalent': 'equivalent', 'm7-compare-add': 'lcm' }
    },
    {
      id: 'math_ch7_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Follow minimum steps for fractions with live visual bars and beat trap steps."},
      subjectId: 'MATH',
      chapterNum: 7,
      title: 'Step-by-Step Solver · Ch 7 Fractions',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=7',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with live fraction bars (Ch 7).',
      presets: {}
    },
    {
      id: 'math_ch10_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Trace integer jumps on a live number line and dodge double-negative traps."},
      subjectId: 'MATH',
      chapterNum: 10,
      title: 'Step-by-Step Solver · Ch 10 Integers',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=10',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with live number-line jumps (Ch 10).',
      presets: {}
    },
    {
      id: 'math_ch1_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Spot growth rules step-by-step across sequences, squares & Virahanka numbers."},
      subjectId: 'MATH', chapterNum: 1, title: 'Step-by-Step Solver · Ch 1 Patterns in Mathematics',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=1',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle for number patterns (Ch 1).', presets: {}
    },
    {
      id: 'math_ch2_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Classify angles and solve missing-angle steps using 90°, 180°, and 360° rules."},
      subjectId: 'MATH', chapterNum: 2, title: 'Step-by-Step Solver · Ch 2 Lines & Angles',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=2',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with live angle sketches (Ch 2).', presets: {}
    },
    {
      id: 'math_ch3_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Practice palindromes, estimation, Collatz, and Kaprekar steps cleanly."},
      subjectId: 'MATH', chapterNum: 3, title: 'Step-by-Step Solver · Ch 3 Number Play',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=3',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle for Number Play (Ch 3).', presets: {}
    },
    {
      id: 'math_ch4_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Read tally marks, pictographs, bar graphs, range & averages step-by-step."},
      subjectId: 'MATH', chapterNum: 4, title: 'Step-by-Step Solver · Ch 4 Data Handling',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=4',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with live bar charts (Ch 4).', presets: {}
    },
    {
      id: 'math_ch5_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"logical_deduction","mentalWorkout":"Break numbers into prime factor trees and solve HCF/LCM step-by-step."},
      subjectId: 'MATH', chapterNum: 5, title: 'Step-by-Step Solver · Ch 5 Prime Time',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=5',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with prime factor trees (Ch 5).', presets: {}
    },
    {
      id: 'math_ch8_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"deep_focus","mentalWorkout":"Follow exact compass construction, radius, diameter & bisector steps."},
      subjectId: 'MATH', chapterNum: 8, title: 'Step-by-Step Solver · Ch 8 Playing with Constructions',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=8',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with circle & angle sketches (Ch 8).', presets: {}
    },
    {
      id: 'math_ch9_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"divergent_creativity","mentalWorkout":"Count lines of symmetry and rotational order step-by-step."},
      subjectId: 'MATH', chapterNum: 9, title: 'Step-by-Step Solver · Ch 9 Symmetry',
      subject: 'Mathematics', path: 'WEBAPPS/GANITAPRAKAASH_MATH/step_solver.html?ch=9',
      description: '30-Q Guided Whiteboard solver + Jumble Puzzle with live fold-line sketches (Ch 9).', presets: {}
    },
    {
      id: 'math_constructions',
      cognitive: {"primary":"step_decomposition","secondary":"deep_focus","mentalWorkout":"Execute exact geometric compass constructions in strict sequence."},
      subjectId: 'MATH',
      chapterNum: 8,
      title: 'Virtual Compass & Constructions Studio',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/constructions_compass.html',
      description: 'Step-by-step ruler & compass square construction with 90° corners and arcs (Ch 8).',
      presets: { 'm8-circle': 'circle', 'm8-rect': 'rectangle', 'm8-diagonals': 'diagonals', 'm8-equidistant': 'equidistant' }
    },
    {
      id: 'math_symmetry',
      cognitive: {"primary":"divergent_creativity","secondary":"epistemic_curiosity","mentalWorkout":"Predict mirror reflections across 1-line and 4-way axes."},
      subjectId: 'MATH',
      chapterNum: 9,
      title: 'Line Symmetry & Mirror Folding Studio',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/symmetry_mirror.html',
      description: 'Paint with live 1-line and 4-way mirror reflection across dashed axes of symmetry (Ch 9).',
      presets: { 'm9-line': 'single_line', 'm9-rotation': 'four_way' }
    },
    {
      id: 'math_integers',
      cognitive: {"primary":"logical_deduction","secondary":"metacognition","mentalWorkout":"Visualise negative jumps to eliminate sign-flip mistakes."},
      subjectId: 'MATH',
      chapterNum: 10,
      title: 'Integers Number-Line Elevator',
      subject: 'Mathematics',
      path: 'WEBAPPS/GANITAPRAKAASH_MATH/integers_elevator.html',
      description: 'Skyscraper & basement integer jump lab for positive/negative operations (Ch 10).',
      presets: { 'm10-negative': 'below_zero', 'm10-integers': 'compare', 'm10-tokens': 'add_sub' }
    },
    {
      id: 'sci_food_test',
      cognitive: {"primary":"scientific_rationality","secondary":"epistemic_curiosity","mentalWorkout":"Predict chemical color reactions before testing each food sample."},
      subjectId: 'SCIENCE',
      chapterNum: 3,
      title: 'Food Nutrient Test Bench',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/food_test_lab.html',
      description: 'Run Iodine (Starch), CuSO₄ + NaOH (Protein) & Paper Rub (Fat) tests on foods (Ch 3).',
      presets: { 's3-nutrients': 'starch', 's3-tests': 'protein', 's3-balanced': 'fat', 's3-millets': 'millet' }
    },
    {
      id: 'sci_magnets',
      cognitive: {"primary":"scientific_rationality","secondary":"logical_deduction","mentalWorkout":"Use repulsion — never attraction alone — as the sure test of magnetism."},
      subjectId: 'SCIENCE',
      chapterNum: 4,
      title: 'Magnetic Poles & Repulsion Test Lab',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/magnets_compass_lab.html',
      description: 'Flip bar magnets to test attract/repel laws and sort magnetic vs. non-magnetic materials (Ch 4).',
      presets: { 's4-materials': 'materials', 's4-poles': 'repulsion', 's4-compass': 'compass' }
    },
    {
      id: 'sci_thermometer',
      cognitive: {"primary":"systems_thinking","secondary":"scientific_rationality","mentalWorkout":"Compare Celsius, Fahrenheit, and Kelvin scales across physical limits."},
      subjectId: 'SCIENCE',
      chapterNum: 7,
      title: 'Thermometer & Temperature Scale Lab',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/thermometer_lab.html',
      description: 'Clinical vs. Lab thermometer ranges with live °C, °F, and Kelvin (SI) converter (Ch 7).',
      presets: { 's7-temp': 'scales', 's7-thermometers': 'clinical' }
    },
    {
      id: 'sci_separation',
      cognitive: {"primary":"step_decomposition","secondary":"scientific_rationality","mentalWorkout":"Sequence magnet, filtration, and evaporation in the only order that works."},
      subjectId: 'SCIENCE',
      chapterNum: 9,
      title: 'Separation Methods Virtual Bench',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/separation_lab.html',
      description: 'Use Magnet, Filtration & Evaporation in sequence to recover pure salt (Ch 9).',
      presets: { 's9-grains': 'grains', 's9-liquids': 'muddy_water', 's9-other': 'iron_salt_sand' }
    },
    {
      id: 'sci_living_world',
      cognitive: {"primary":"epistemic_curiosity","secondary":"systems_thinking","mentalWorkout":"Link leaf venation, roots, and habitat traits into living patterns."},
      subjectId: 'SCIENCE',
      chapterNum: 2,
      title: 'Diversity in the Living World Lab',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/living_world_lab.html',
      description: 'Match venation to roots and cotyledons, and adaptations to habitats (Ch 2).',
      presets: { 's2-biodiversity': 'ret', 's2-plants': 'par', 's2-animals': 'aquatic', 's2-habitat': 'desert' }
    },
    {
      id: 'sci_motion_measure',
      cognitive: {"primary":"metacognition","secondary":"scientific_rationality","mentalWorkout":"Catch parallax and zero-error measurement mistakes calmly."},
      subjectId: 'SCIENCE',
      chapterNum: 5,
      title: 'Measurement of Length & Motion Lab',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/motion_measurement_lab.html',
      description: 'Fix parallax and zero error, then classify linear, circular, oscillatory and periodic motion (Ch 5).',
      presets: { 's5-units': 'ruler', 's5-measure': 'zero', 's5-motion': 'oscillatory' }
    },
    {
      id: 'sci_living_creatures',
      cognitive: {"primary":"scientific_rationality","secondary":"systems_thinking","mentalWorkout":"Isolate one germination variable at a time (water, air, warmth)."},
      subjectId: 'SCIENCE',
      chapterNum: 10,
      title: 'Living Creatures & Germination Lab',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/living_creatures_lab.html',
      description: 'Toggle water, air and warmth for germination; sort living from non-living (Ch 10).',
      presets: { 's10-living': 'living', 's10-germination': 'germination', 's10-lifecycle': 'lifecycle' }
    },
    {
      id: 'sci_beyond_earth',
      cognitive: {"primary":"epistemic_curiosity","secondary":"divergent_creativity","mentalWorkout":"Compare planetary classes and navigate night skies via pointer stars."},
      subjectId: 'SCIENCE',
      chapterNum: 12,
      title: 'Beyond Earth: Planets & Sky Finder',
      subject: 'Science',
      path: 'WEBAPPS/CURIOSITY_SCIENCE/beyond_earth_lab.html',
      description: 'Compare rocky and gas planets; find the Pole Star from the Big Dipper (Ch 12).',
      presets: { 's12-stars': 'stars', 's12-solar': 'solar', 's12-universe': 'universe' }
    },
    {
      id: 'eng_ch1_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Build crisp 3-step English answers, vocabulary, and grammar for A Bottle of Dew on the whiteboard."},
      subjectId: 'ENGLISH',
      chapterNum: 1,
      title: 'Step-by-Step English Whiteboard · Ch 1 A Bottle of Dew',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=1',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Poorvi Ch 1.'
    },
    {
      id: 'eng_ch2_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Unpack flattery, fable morals, rhyme, and poetic devices in The Raven and the Fox step by step."},
      subjectId: 'ENGLISH',
      chapterNum: 2,
      title: 'Step-by-Step English Whiteboard · Ch 2 The Raven and the Fox',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=2',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Poorvi Ch 2.'
    },
    {
      id: 'eng_ch3_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Trace presence of mind, dialogue cues, and structured 3-step answers for Rama to the Rescue."},
      subjectId: 'ENGLISH',
      chapterNum: 3,
      title: 'Step-by-Step English Whiteboard · Ch 3 Rama to the Rescue',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=3',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Poorvi Ch 3.'
    },
    {
      id: 'eng_ch4_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Build clear answers on sportsmanship, imagery, Yoga wellness, and passive voice for Unit 4."},
      subjectId: 'ENGLISH',
      chapterNum: 4,
      title: 'Step-by-Step English Whiteboard · Unit 4 Sports & Wellness',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=4',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Poorvi Unit 4.'
    },
    {
      id: 'eng_ch5_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Structure heritage, simile, determination, and culture answers step by step for Unit 5."},
      subjectId: 'ENGLISH',
      chapterNum: 5,
      title: 'Step-by-Step English Whiteboard · Unit 5 Culture & Tradition',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=5',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Poorvi Unit 5.'
    },
    {
      id: 'eng_ch6_step_solver',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Master Active/Passive Voice, Adverbs, and Conjunctions with exact step-by-step transformations."},
      subjectId: 'ENGLISH',
      chapterNum: 6,
      title: 'Step-by-Step English Whiteboard · Ch 6 Grammar Practice',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/step_solver.html?ch=6',
      description: '30 graded whiteboard questions (L1–L3) + Jumble Steps Puzzle + Focus Mode for Grammar.'
    },
    {
      id: 'eng_voice',
      cognitive: {"primary":"step_decomposition","secondary":"metacognition","mentalWorkout":"Track Subject-Verb-Object swaps cleanly between Active and Passive Voice."},
      subjectId: 'ENGLISH',
      chapterNum: 4,
      title: 'Active ↔ Passive Voice Sentence Transformer',
      subject: 'English',
      path: 'WEBAPPS/POORVI_ENGLISH/voice_transformer.html',
      description: 'Flip Subject, Verb & Object blocks between Active and Passive Voice (PA-2 & Annual).',
      presets: { 'e4-friends': 'passive' }
    },
    {
      id: 'ssc_india_map',
      cognitive: {"primary":"deep_focus","secondary":"epistemic_curiosity","mentalWorkout":"Build spatial recall of Harappan sites, IST meridian, and coastlines."},
      subjectId: 'SSC',
      chapterNum: 6,
      title: 'Interactive India Map Skill Lab',
      subject: 'Social Science',
      path: 'WEBAPPS/SSC/india_map_lab.html',
      description: 'Pin Harappan sites (Dholavira, Lothal, Rakhigarhi), 82°30\' E IST & seas for the 3M Annual Map Skill.',
      presets: { 'ssc6-harappa': 'harappa' }
    },
    {
      id: 'ncert_sandbox',
      cognitive: {"primary":"metacognition","secondary":"deep_focus","mentalWorkout":"Self-test across chapters and review explanations calmly."},
      title: 'NCERT Interactive Multi-Subject Lab',
      subject: 'General',
      path: 'WEBAPPS/Sandboxes_Quiz_MS/ncert-learning-app/index.html',
      description: 'Interactive test module with chapter-level practice questions.'
    }
  ];
  
  // Official Bloom Public School Class VI Exam Datesheets (2026-2027)
  // Verified from bloompublicschool.org & CURRICULUM/EXAM_DATES/
  const datesheets = {
    PA1: {
      termKey: 'PA1',
      label: 'PA-1',
      shortLabel: 'PA-1 (Jul)',
      title: 'Periodic Assessment I (July 2026)',
      monthLabel: 'Jul 2026',
      maxMarks: 25,
      duration: '1 Hour',
      bloomUrl: 'https://www.bloompublicschool.org/periodic-assessment-i.html',
      localPath: null,
      exams: [
        { date: '2026-07-03', displayDate: '03/07/2026', day: 'Friday', subjectId: 'SANSKRIT', subjectName: 'Sanskrit', hasMockPaper: false },
        { date: '2026-07-06', displayDate: '06/07/2026', day: 'Monday', subjectId: 'SCIENCE', subjectName: 'Science', hasMockPaper: true },
        { date: '2026-07-07', displayDate: '07/07/2026', day: 'Tuesday', subjectId: 'ENGLISH', subjectName: 'English', hasMockPaper: true },
        { date: '2026-07-08', displayDate: '08/07/2026', day: 'Wednesday', subjectId: 'SSC', subjectName: 'Social Science', hasMockPaper: true },
        { date: '2026-07-09', displayDate: '09/07/2026', day: 'Thursday', subjectId: 'HINDI', subjectName: 'Hindi', hasMockPaper: false },
        { date: '2026-07-10', displayDate: '10/07/2026', day: 'Friday', subjectId: 'MATH', subjectName: 'Mathematics', hasMockPaper: true }
      ]
    },
    MIDTERM: {
      termKey: 'MIDTERM',
      label: 'Mid-Term',
      shortLabel: 'Mid-Term (Sep)',
      title: 'Mid-Term Examination (September 2026)',
      monthLabel: 'Sep 2026',
      maxMarks: 60,
      duration: '2 Hours 30 Minutes',
      bloomUrl: 'https://www.bloompublicschool.org/mid-term.html',
      localPath: null,
      exams: [
        { date: '2026-09-15', displayDate: '15/09/2026', day: 'Tuesday', subjectId: 'SSC', subjectName: 'Social Science', hasMockPaper: true },
        { date: '2026-09-18', displayDate: '18/09/2026', day: 'Friday', subjectId: 'SCIENCE', subjectName: 'Science', hasMockPaper: true },
        { date: '2026-09-22', displayDate: '22/09/2026', day: 'Tuesday', subjectId: 'HINDI', subjectName: 'Hindi', hasMockPaper: false },
        { date: '2026-09-25', displayDate: '25/09/2026', day: 'Friday', subjectId: 'SANSKRIT', subjectName: 'Sanskrit', hasMockPaper: false },
        { date: '2026-09-28', displayDate: '28/09/2026', day: 'Monday', subjectId: 'MATH', subjectName: 'Mathematics', hasMockPaper: true },
        { date: '2026-09-30', displayDate: '30/09/2026', day: 'Wednesday', subjectId: 'ENGLISH', subjectName: 'English', hasMockPaper: true }
      ]
    },
    PA2: {
      termKey: 'PA2',
      label: 'PA-2',
      shortLabel: 'PA-2 (Dec)',
      title: 'Periodic Assessment II (December 2026)',
      monthLabel: 'Dec 2026',
      maxMarks: 25,
      duration: '1 Hour',
      bloomUrl: 'https://www.bloompublicschool.org/periodic-assessment-ii.html',
      localPath: 'CURRICULUM/EXAM_DATES/periodic assessment ii.html',
      exams: [
        { date: '2026-12-07', displayDate: '07/12/2026', day: 'Monday', subjectId: 'SANSKRIT', subjectName: 'Sanskrit', hasMockPaper: false },
        { date: '2026-12-08', displayDate: '08/12/2026', day: 'Tuesday', subjectId: 'SCIENCE', subjectName: 'Science', hasMockPaper: true },
        { date: '2026-12-09', displayDate: '09/12/2026', day: 'Wednesday', subjectId: 'ENGLISH', subjectName: 'English', hasMockPaper: true },
        { date: '2026-12-10', displayDate: '10/12/2026', day: 'Thursday', subjectId: 'MATH', subjectName: 'Mathematics', hasMockPaper: true },
        { date: '2026-12-11', displayDate: '11/12/2026', day: 'Friday', subjectId: 'HINDI', subjectName: 'Hindi', hasMockPaper: false },
        { date: '2026-12-14', displayDate: '14/12/2026', day: 'Monday', subjectId: 'SSC', subjectName: 'Social Science', hasMockPaper: true }
      ]
    },
    ANNUAL: {
      termKey: 'ANNUAL',
      label: 'Annual Exam',
      shortLabel: 'Annual (Feb)',
      title: 'Annual Final Examination (February 2027)',
      monthLabel: 'Feb 2027',
      maxMarks: 60,
      duration: '2 Hours 30 Minutes',
      bloomUrl: 'https://www.bloompublicschool.org/annual.html',
      localPath: 'CURRICULUM/EXAM_DATES/annual.html',
      exams: [
        { date: '2027-02-15', displayDate: '15/02/2027', day: 'Monday', subjectId: 'MATH', subjectName: 'Mathematics', hasMockPaper: true },
        { date: '2027-02-17', displayDate: '17/02/2027', day: 'Wednesday', subjectId: 'SANSKRIT', subjectName: 'Sanskrit', hasMockPaper: false },
        { date: '2027-02-19', displayDate: '19/02/2027', day: 'Friday', subjectId: 'SCIENCE', subjectName: 'Science', hasMockPaper: true },
        { date: '2027-02-22', displayDate: '22/02/2027', day: 'Monday', subjectId: 'SSC', subjectName: 'Social Science', hasMockPaper: true },
        { date: '2027-02-25', displayDate: '25/02/2027', day: 'Thursday', subjectId: 'ENGLISH', subjectName: 'English', hasMockPaper: true },
        { date: '2027-02-27', displayDate: '27/02/2027', day: 'Saturday', subjectId: 'HINDI', subjectName: 'Hindi', hasMockPaper: false }
      ]
    }
  };

  // Exam Schedule Files (All 4 Bloom Public School 2026-2027 Terms)
  const examSchedule = [
    {
      termKey: 'PA1',
      title: 'Periodic Assessment I Datesheet (July 2026)',
      term: 'PA-1 · 25M',
      path: null,
      bloomUrl: 'https://www.bloompublicschool.org/periodic-assessment-i.html',
      description: 'Class VI schedule from 03/07/2026 to 10/07/2026 (Sanskrit, Science, English, Social Science, Hindi, Math).'
    },
    {
      termKey: 'MIDTERM',
      title: 'Mid-Term Examination Datesheet (September 2026)',
      term: 'Mid-Term · 60M',
      path: null,
      bloomUrl: 'https://www.bloompublicschool.org/mid-term.html',
      description: 'Class VI schedule from 15/09/2026 to 30/09/2026 (Social Science, Science, Hindi, Sanskrit, Math, English).'
    },
    {
      termKey: 'PA2',
      title: 'Periodic Assessment II Datesheet (December 2026)',
      term: 'PA-2 · 25M',
      path: 'CURRICULUM/EXAM_DATES/periodic assessment ii.html',
      bloomUrl: 'https://www.bloompublicschool.org/periodic-assessment-ii.html',
      description: 'Class VI schedule from 07/12/2026 to 14/12/2026 (Sanskrit, Science, English, Math, Hindi, Social Science).'
    },
    {
      termKey: 'ANNUAL',
      title: 'Annual Final Examination Datesheet (February 2027)',
      term: 'Annual · 60M',
      path: 'CURRICULUM/EXAM_DATES/annual.html',
      bloomUrl: 'https://www.bloompublicschool.org/annual.html',
      description: 'Class VI schedule from 15/02/2027 to 27/02/2027 (Math, Sanskrit, Science, Social Science, English, Hindi).'
    }
  ];

  registerClassData('6', { subjects, samplePapers, webapps, examSchedule, datesheets });
})();
