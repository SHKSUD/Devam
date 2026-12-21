/**
 * Class X (CBSE Board 2026–27) — Curriculum & Subjects Registry
 * Isolated cleanly under classId '10' via registerClassData('10', ...).
 */
(function () {
  const subjects = [
    {
      id: 'MATH',
      name: 'Mathematics (Standard)',
      book: 'NCERT Class X Mathematics (041)',
      code: 'MAT-10',
      count: 14,
      folder: 'CURRICULUM/SAMPLE_PAPERS/CLASS10_BOARD',
      filePattern: () => 'CURRICULUM/SAMPLE_PAPERS/CLASS10_BOARD/README.md',
      syllabus: 'https://cbseacademic.nic.in/SQP_CLASSX_2025.html',
      samplePaper: 'https://cbseacademic.nic.in/SQP_CLASSX_2025.html',
      khanQuery: 'class 10 cbse maths standard ncert',
      chapters: [
        'Real Numbers',
        'Polynomials',
        'Pair of Linear Equations in Two Variables',
        'Quadratic Equations',
        'Arithmetic Progressions',
        'Triangles',
        'Coordinate Geometry',
        'Introduction to Trigonometry',
        'Some Applications of Trigonometry',
        'Circles',
        'Areas Related to Circles',
        'Surface Areas and Volumes',
        'Statistics',
        'Probability'
      ],
      termSyllabi: {
        BOARD: { label: 'Board Final (80M)', chapters: Array.from({ length: 14 }, (_, i) => i + 1) }
      }
    },
    {
      id: 'SCIENCE',
      name: 'Science',
      book: 'NCERT Class X Science (086)',
      code: 'SCI-10',
      count: 13,
      folder: 'CURRICULUM/SAMPLE_PAPERS/CLASS10_BOARD',
      filePattern: () => 'CURRICULUM/SAMPLE_PAPERS/CLASS10_BOARD/README.md',
      syllabus: 'https://cbseacademic.nic.in/SQP_CLASSX_2025.html',
      samplePaper: 'https://cbseacademic.nic.in/SQP_CLASSX_2025.html',
      khanQuery: 'class 10 cbse science ncert',
      chapters: [
        'Chemical Reactions and Equations',
        'Acids, Bases and Salts',
        'Metals and Non-metals',
        'Carbon and its Compounds',
        'Life Processes',
        'Control and Coordination',
        'How do Organisms Reproduce?',
        'Heredity',
        'Light — Reflection and Refraction',
        'The Human Eye and the Colourful World',
        'Electricity',
        'Magnetic Effects of Electric Current',
        'Our Environment'
      ],
      termSyllabi: {
        BOARD: { label: 'Board Final (80M)', chapters: Array.from({ length: 13 }, (_, i) => i + 1) }
      }
    }
  ];

  registerClassData('10', {
    subjects,
    webapps: [],
    datesheets: {
      BOARD: {
        termKey: 'BOARD',
        label: 'Board Final',
        shortLabel: 'CBSE Board (80M)',
        title: 'CBSE Class X Board Examination (2026–27)',
        monthLabel: 'Feb–Mar 2027',
        maxMarks: 80,
        duration: '3 Hours',
        bloomUrl: 'https://cbseacademic.nic.in/SQP_CLASSX_2025.html',
        localPath: null,
        exams: [
          { date: '2027-02-20', displayDate: '20/02/2027', day: 'Saturday', subjectId: 'SCIENCE', subjectName: 'Science (086)', hasMockPaper: true },
          { date: '2027-03-10', displayDate: '10/03/2027', day: 'Wednesday', subjectId: 'MATH', subjectName: 'Mathematics Standard (041)', hasMockPaper: true }
        ]
      }
    },
    examSchedule: [],
    samplePapers: []
  });
})();
