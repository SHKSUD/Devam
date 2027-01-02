// ---------------------------------------------------------------------------
// VIEW 9: DYNAMIC SHUFFLED + PARAMETRIC CHAPTER QUIZ ENGINE
// ---------------------------------------------------------------------------
let activeQuiz = {
  subjectId: 'SCIENCE',
  chapterNum: null,
  questions: [],
  index: 0,
  score: 0
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleWithCorrect(options, correctIdx) {
  const tagged = options.map((text, idx) => ({ text, isRight: idx === correctIdx }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return {
    options: tagged.map(x => x.text),
    correct: tagged.findIndex(x => x.isRight)
  };
}

function getTermChapters(subjectId, termKey) {
  if (!termKey || typeof termKey !== 'string') return null;
  const tk = termKey.toUpperCase();
  const bp = (typeof EXAM_BLUEPRINTS !== 'undefined' && EXAM_BLUEPRINTS[subjectId]) || null;
  if (bp && bp.termSyllabi && bp.termSyllabi[tk] && Array.isArray(bp.termSyllabi[tk].chapters)) {
    return bp.termSyllabi[tk].chapters;
  }
  const sub = typeof SUBJECTS !== 'undefined' ? SUBJECTS.find(s => s.id === subjectId) : null;
  if (sub && sub.termSyllabi && sub.termSyllabi[tk] && Array.isArray(sub.termSyllabi[tk].chapters)) {
    return sub.termSyllabi[tk].chapters;
  }
  return null;
}

function matchChapterFilter(subjectId, chNum, filterVal) {
  if (!filterVal) return true;
  if (typeof filterVal === 'number') return Number(chNum) === filterVal;
  if (typeof filterVal === 'string') {
    const termChs = getTermChapters(subjectId, filterVal);
    if (termChs) return termChs.includes(Number(chNum));
    const asNum = Number(filterVal);
    if (!isNaN(asNum)) return Number(chNum) === asNum;
  }
  return true;
}

function generateParametricQuestions(subjectId, chapterNum = null) {
  const out = [];
  const want = (ch) => matchChapterFilter(subjectId, ch, chapterNum);

  if (subjectId === 'MATH') {
    if (want(1)) {
      const n = randInt(3, 9);
      const sq = n * n;
      const opts = shuffleWithCorrect([`${sq}`, `${n * (n + 1)}`, `${sq - n}`, `${sq + n}`], 0);
      out.push({
        chapterNum: 1,
        chapter: 'Chapter 1 - Patterns in Mathematics',
        question: `What is the ${n}th square number in the sequence 1, 4, 9, 16, ...?`,
        ...opts,
        visual: { kind: 'param', type: 'square_grid', params: { n }, reveal: 'question', caption: `${n} × ${n} square pattern` },
        explanation: `The nth square number is n × n. So ${n} × ${n} = ${sq}.`
      });
    }
    if (want(2)) {
      const deg = randInt(25, 155);
      const kind = deg < 90 ? 'Acute angle' : deg === 90 ? 'Right angle' : 'Obtuse angle';
      const opts = shuffleWithCorrect(['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'], kind === 'Acute angle' ? 0 : kind === 'Right angle' ? 1 : 2);
      out.push({
        chapterNum: 2,
        chapter: 'Chapter 2 - Lines and Angles',
        question: `An angle measuring ${deg}° is classified as a:`,
        ...opts,
        visual: { kind: 'param', type: 'angle_arc', params: { deg }, reveal: 'question', caption: `Angle = ${deg}°` },
        explanation: `${deg}° is ${deg < 90 ? 'less than 90° (acute)' : deg === 90 ? 'exactly 90° (right)' : 'between 90° and 180° (obtuse)'}.`
      });
    }
    if (want(3)) {
      const a = randInt(2, 9);
      const b = randInt(1, 8);
      const num = a * 10000 + b * 1000 + randInt(100, 999);
      const ansVal = (b * 1000).toLocaleString();
      const opts = shuffleWithCorrect([ansVal, `${b * 100}`, `${b * 10000}`, `${b}`], 0);
      out.push({
        chapterNum: 3,
        chapter: 'Chapter 3 - Number Play',
        question: `What is the place value of ${b} in the number ${num.toLocaleString()}?`,
        ...opts,
        explanation: `In ${num.toLocaleString()}, the digit ${b} is in the thousands place, so its place value is ${ansVal}.`
      });
    }
    if (want(4)) {
      const base = randInt(4, 15);
      const d = randInt(2, 5);
      const nums = [base - d, base, base + d, base + 2 * d];
      const mean = (nums[0] + nums[1] + nums[2] + nums[3]) / 4;
      const opts = shuffleWithCorrect([`${mean}`, `${mean + 2}`, `${mean - 2}`, `${nums.reduce((s, x) => s + x, 0)}`], 0);
      out.push({
        chapterNum: 4,
        chapter: 'Chapter 4 - Data Handling',
        question: `Find the average (mean) of the observations: ${nums.join(', ')}.`,
        ...opts,
        visual: { kind: 'param', type: 'bar_chart', params: { nums }, reveal: 'question', caption: 'Data bars' },
        explanation: `Sum = ${nums.reduce((s, x) => s + x, 0)}. Mean = Sum ÷ 4 = ${mean}.`
      });
    }
    if (want(6)) {
      const L = randInt(6, 18);
      const B = randInt(3, L - 1);
      const perim = 2 * (L + B);
      const opts = shuffleWithCorrect([`${perim} cm`, `${L * B} cm`, `${L + B} cm`, `${2 * L + B} cm`], 0);
      out.push({
        chapterNum: 6,
        chapter: 'Chapter 6 - Perimeter and Area',
        question: `A rectangular notebook has length ${L} cm and breadth ${B} cm. What is its perimeter?`,
        ...opts,
        visual: { kind: 'param', type: 'rect_perimeter', params: { L, B }, reveal: 'question', caption: `Rectangle ${L} × ${B} cm` },
        explanation: `Perimeter of a rectangle = 2 × (Length + Breadth) = 2 × (${L} + ${B}) = ${perim} cm.`
      });
    }
    if (want(7)) {
      const pairs = [
        [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 2, 50]
      ];
      const [num, den, pct] = pairs[randInt(0, pairs.length - 1)];
      const opts = shuffleWithCorrect([`${pct}%`, `${pct - 10}%`, `${pct + 15}%`, `${Math.round(pct / 2)}%`], 0);
      out.push({
        chapterNum: 7,
        chapter: 'Chapter 7 - Fractions',
        question: `What is the fraction ${num}/${den} expressed as a percentage?`,
        ...opts,
        visual: { kind: 'param', type: 'fraction_bar', params: { num, den }, reveal: 'question', caption: `Fraction bar (${num}/${den})` },
        explanation: `(${num} ÷ ${den}) × 100 = ${pct}%.`
      });
    }
    if (want(10)) {
      const start = randInt(-8, -2);
      const move = randInt(5, 12);
      const res = start + move;
      const opts = shuffleWithCorrect([`${res}`, `${res - 2}`, `${start - move}`, `${-res}`], 0);
      out.push({
        chapterNum: 10,
        chapter: 'Chapter 10 - The Other Side of Zero (Integers)',
        question: `On a number line, if you start at ${start} and move ${move} steps to the right, where do you land?`,
        ...opts,
        visual: { kind: 'param', type: 'number_line_int', params: { start, move }, reveal: 'question', caption: 'Integer number line' },
        explanation: `Moving right adds to the integer: (${start}) + ${move} = ${res}.`
      });
    }
  }

  if (subjectId === 'SCIENCE') {
    if (want(5)) {
      const startCm = (randInt(15, 40) / 10).toFixed(1);
      const lenCm = randInt(7, 16);
      const endCm = (parseFloat(startCm) + lenCm).toFixed(1);
      const wrongAdd = (parseFloat(startCm) + parseFloat(endCm)).toFixed(1);
      const opts = shuffleWithCorrect([`${lenCm}.0 cm`, `${endCm} cm`, `${wrongAdd} cm`, `${(lenCm - 1).toFixed(1)} cm`], 0);
      out.push({
        chapterNum: 5,
        chapter: 'Chapter 5 - Measurement of Length and Motion',
        question: `A broken ruler starts at ${startCm} cm. If one end of a pencil is at ${startCm} cm and the other end is at ${endCm} cm, what is the true length of the pencil?`,
        ...opts,
        visual: { kind: 'param', type: 'broken_ruler', params: { startCm, endCm }, reveal: 'question', caption: 'Broken ruler reading' },
        explanation: `True length = Final reading − Initial reading = ${endCm} − ${startCm} = ${lenCm}.0 cm.`
      });
    }
    if (want(7)) {
      const c = randInt(15, 45);
      const k = (c + 273.15).toFixed(2);
      const opts = shuffleWithCorrect([`${k} K`, `${(c + 273).toFixed(2)} K`, `${(273.15 - c).toFixed(2)} K`, `${(c + 100).toFixed(2)} K`], 0);
      out.push({
        chapterNum: 7,
        chapter: 'Chapter 7 - Temperature and its Measurement',
        question: `Convert ${c} °C into the SI temperature scale (Kelvin, using T(K) = T(°C) + 273.15):`,
        ...opts,
        visual: { kind: 'param', type: 'thermometer', params: { sub: 'kelvin', c }, reveal: 'question', caption: `Thermometer at ${c} °C` },
        explanation: `T(K) = ${c} + 273.15 = ${k} K.`
      });

      const divs = [5, 10, 20][randInt(0, 2)];
      const span = 20;
      const lc = (span / divs).toFixed(1);
      const opts2 = shuffleWithCorrect([`${lc} °C`, `${(span / (divs * 2)).toFixed(1)} °C`, `${(span / (divs / 2)).toFixed(1)} °C`, `0.1 °C`], 0);
      out.push({
        chapterNum: 7,
        chapter: 'Chapter 7 - Temperature and its Measurement',
        question: `In a laboratory thermometer, there are ${divs} equal small divisions between 10 °C and 30 °C. What is its least count?`,
        ...opts2,
        visual: { kind: 'param', type: 'thermometer', params: { sub: 'least_count', divs }, reveal: 'question', caption: `Scale (${divs} divisions)` },
        explanation: `Least count = (30 − 10) ÷ ${divs} = ${span} ÷ ${divs} = ${lc} °C.`
      });
    }
  }

  if (subjectId === 'SSC') {
    if (want(1)) {
      const hrs = randInt(1, 5);
      const deg = hrs * 15;
      const isEast = Math.random() > 0.35;
      const dir = isEast ? 'E' : 'W';
      const rightTime = isEast ? `${hrs}:00 PM` : `${12 - hrs}:00 AM`;
      const wrong1 = isEast ? `${12 - hrs}:00 AM` : `${hrs}:00 PM`;
      const wrong2 = `${hrs + 1}:00 PM`;
      const wrong3 = `${Math.max(1, hrs - 1)}:00 AM`;
      const opts = shuffleWithCorrect([rightTime, wrong1, wrong2, wrong3], 0);
      out.push({
        chapterNum: 1,
        chapter: 'Chapter 1 - Locating Places on the Earth',
        question: `If it is 12:00 noon at Greenwich (0° Prime Meridian), what will be the local time at ${deg}°${dir} longitude?`,
        ...opts,
        visual: { kind: 'param', type: 'longitude_globe', params: { deg, dir }, reveal: 'question', caption: `${deg}°${dir} from Greenwich` },
        explanation: `Every 15° of longitude equals 1 hour. ${deg}° ÷ 15° = ${hrs} hour(s) ${isEast ? 'ahead (East)' : 'behind (West)'} of 12:00 noon, which is ${rightTime}.`
      });
    }
    if (want(4)) {
      const bce = randInt(2, 6) * 100 + randInt(10, 80);
      const ce = randInt(2, 5) * 100 + randInt(10, 80);
      const diff = bce + ce - 1;
      const opts = shuffleWithCorrect([`${diff} years`, `${bce + ce} years`, `${Math.abs(bce - ce)} years`, `${diff - 10} years`], 0);
      out.push({
        chapterNum: 4,
        chapter: 'Chapter 4 - Timeline and Sources of History',
        question: `How many years elapsed between ${bce} BCE and ${ce} CE on the historical timeline (remembering there is no Year Zero)?`,
        ...opts,
        visual: { kind: 'param', type: 'timeline_bce_ce', params: { bce, ce }, reveal: 'question', caption: 'BCE to CE timeline' },
        explanation: `To find years between a BCE date and a CE date, add them and subtract 1 (since there is no Year 0): ${bce} + ${ce} − 1 = ${diff} years.`
      });
    }
  }

  return out;
}

function buildDynamicQuizPool(subjectId, chapterNum = null) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  const pool = [];
  const seenQ = new Set();

  const pushUnique = (item) => {
    const key = (item.question || '').trim().toLowerCase().slice(0, 90);
    if (!key || seenQ.has(key)) return;
    seenQ.add(key);
    if (!item.visual && typeof window.DevamVisuals !== 'undefined') {
      item.visual = window.DevamVisuals.resolveConceptVisual(
        subjectId,
        item.chapterNum,
        `${item.question || ''} ${item.explanation || ''}`,
        item.conceptId || null
      );
    }
    pool.push(item);
  };

  // 1. Fresh Parametric Numericals
  generateParametricQuestions(subjectId, chapterNum).forEach(pushUnique);

  // 2. Chapter Concepts Self-Check Questions (from concepts.js & concepts-science.js)
  const subConcepts = (typeof CONCEPTS !== 'undefined' && CONCEPTS[subjectId]) ? CONCEPTS[subjectId] : {};
  Object.keys(subConcepts).forEach(chKey => {
    const chN = Number(chKey);
    if (!matchChapterFilter(subjectId, chN, chapterNum)) return;
    const chTitle = sub && sub.chapters[chN - 1] ? sub.chapters[chN - 1] : `Chapter ${chN}`;
    (subConcepts[chKey] || []).forEach(c => {
      (c.check || []).forEach(qItem => {
        const shuffled = shuffleWithCorrect(qItem.options, qItem.correct);
        pushUnique({
          conceptId: c.id,
          chapterNum: chN,
          chapter: `Chapter ${chN} - ${chTitle}`,
          question: qItem.q,
          options: shuffled.options,
          correct: shuffled.correct,
          explanation: qItem.why || c.idea
        });
      });
    });
  });

  // 3. Annual Paper Studio MCQ Pools (for Science, Mathematics & Social Science)
  const activeBp = EXAM_BLUEPRINTS[subjectId] || null;

  if (activeBp) {
    (activeBp.sectionAMcqPool || []).forEach(m => {
      if (!matchChapterFilter(subjectId, m.ch, chapterNum)) return;
      const chTitle = sub && sub.chapters[m.ch - 1] ? sub.chapters[m.ch - 1] : `Chapter ${m.ch}`;
      const cleanOpts = m.options.map(o => o.replace(/^(?:[A-D]\.|\([a-d]\))\s*/i, ''));
      const shuffled = shuffleWithCorrect(cleanOpts, m.correct);
      pushUnique({
        conceptId: m.conceptId || resolveConceptIdForQuestion(m, subjectId, m.ch),
        chapterNum: m.ch,
        chapter: `Chapter ${m.ch} - ${chTitle}`,
        question: m.q,
        options: shuffled.options,
        correct: shuffled.correct,
        explanation: m.ans
      });
    });
  }

  // 4. Legacy QUIZ_DATA Questions (Shuffled Options)
  const isTermFilter = Boolean(getTermChapters(subjectId, chapterNum));
  const baseList = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA[subjectId]) ? QUIZ_DATA[subjectId] : [];
  baseList.forEach(qItem => {
    const chMatch = (qItem.chapter || '').match(/Chapter\s*(\d+)/i);
    const parsedCh = chMatch ? Number(chMatch[1]) : null;
    if (isTermFilter && !parsedCh) return;
    if (parsedCh && !matchChapterFilter(subjectId, parsedCh, chapterNum)) return;
    const shuffled = shuffleWithCorrect(qItem.options, qItem.correct);
    pushUnique({
      conceptId: qItem.conceptId || null,
      chapterNum: parsedCh,
      chapter: qItem.chapter || (sub ? sub.name : subjectId),
      question: qItem.question,
      options: shuffled.options,
      correct: shuffled.correct,
      explanation: qItem.explanation
    });
  });

  // Shuffle helper
  const shuffleArr = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Stratified round-robin chapter sampling for multi-chapter Term quizzes (PA1/MIDTERM/PA2/ANNUAL)
  const termChs = getTermChapters(subjectId, chapterNum);
  const isTermQuiz = Boolean(termChs && termChs.length > 0);
  const targetCount = isTermQuiz ? Math.min(30, Math.max(25, pool.length)) : 15;

  if (termChs && termChs.length > 1 && pool.length > targetCount) {
    const byChapter = new Map();
    pool.forEach(item => {
      const k = item.chapterNum || 0;
      if (!byChapter.has(k)) byChapter.set(k, []);
      byChapter.get(k).push(item);
    });
    const buckets = shuffleArr([...byChapter.values()].map(b => shuffleArr(b)));
    const picked = [];
    while (picked.length < targetCount) {
      let added = false;
      for (const b of buckets) {
        if (b.length && picked.length < targetCount) {
          picked.push(b.pop());
          added = true;
        }
      }
      if (!added) break;
    }
    return picked;
  }

  // Top up regular single-chapter sessions to at least 15 questions from subject pool if needed
  if (!isTermQuiz && pool.length < targetCount) {
    const seen = new Set(pool.map(x => (x.question || '').trim().toLowerCase().slice(0, 90)));
    const extra = shuffleArr([...(QUIZ_DATA[subjectId] || [])]).filter(x => {
      const k = (x.question || '').trim().toLowerCase().slice(0, 90);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    pool.push(...extra.slice(0, targetCount - pool.length));
  }

  shuffleArr(pool);
  return pool.slice(0, targetCount);
}

function populateQuizSelectors(subjectId, chapterNum) {
  const subSel = document.getElementById('quizSubjectSelect');
  const chSel = document.getElementById('quizChapterSelect');
  if (subSel) {
    subSel.innerHTML = SUBJECTS.filter(s => s.id !== 'FRENCH').map(s =>
      `<option value="${s.id}" ${s.id === subjectId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
    ).join('');
  }
  if (chSel) {
    const sub = SUBJECTS.find(s => s.id === subjectId);
    const chapters = sub ? sub.chapters : [];
    const annChs = getTermChapters(subjectId, 'ANNUAL');
    const pa2Chs = getTermChapters(subjectId, 'PA2');
    const pa1Chs = getTermChapters(subjectId, 'PA1');
    const midChs = getTermChapters(subjectId, 'MIDTERM');
    const normKey = String(chapterNum || '').toUpperCase();
    const isAnn = normKey === 'ANNUAL';
    const isPa2 = normKey === 'PA2';
    const isPa1 = normKey === 'PA1';
    const isMid = normKey === 'MIDTERM';

    let optionsHtml = `<option value="">All Chapters (Mixed)</option>`;
    if (annChs && annChs.length) {
      optionsHtml += `<option value="ANNUAL" ${isAnn ? 'selected' : ''}>⚡ Annual Exam Syllabus (${annChs.length} Chs · Feb 2027)</option>`;
    }
    if (pa2Chs && pa2Chs.length) {
      optionsHtml += `<option value="PA2" ${isPa2 ? 'selected' : ''}>⚡ PA-2 Syllabus (Ch ${pa2Chs.join(', ')})</option>`;
    }
    if (pa1Chs && pa1Chs.length) {
      optionsHtml += `<option value="PA1" ${isPa1 ? 'selected' : ''}>PA-1 Syllabus (Ch ${pa1Chs.join(', ')})</option>`;
    }
    if (midChs && midChs.length) {
      optionsHtml += `<option value="MIDTERM" ${isMid ? 'selected' : ''}>Mid-Term Syllabus (Ch ${midChs.join(', ')})</option>`;
    }
    optionsHtml += chapters.map((name, i) =>
      `<option value="${i + 1}" ${Number(chapterNum) === i + 1 ? 'selected' : ''}>Ch ${i + 1}: ${escapeHtml(name)}</option>`
    ).join('');

    chSel.innerHTML = optionsHtml;
  }
}

function onQuizSubjectChange(newSubId) {
  startQuiz(newSubId, null);
}

function onQuizChapterChange(chVal) {
  const parsedVal = chVal ? (isNaN(Number(chVal)) ? chVal : Number(chVal)) : null;
  startQuiz(activeQuiz.subjectId || 'SCIENCE', parsedVal);
}

function refreshActiveQuiz() {
  startQuiz(activeQuiz.subjectId || 'SCIENCE', activeQuiz.chapterNum || null);
}

function startQuiz(subjectId, chapterNum = null, quickCount = null) {
  let questions = buildDynamicQuizPool(subjectId, chapterNum);
  let fallbackNotice = false;
  if (!questions.length && chapterNum) {
    questions = buildDynamicQuizPool(subjectId, null);
    fallbackNotice = true;
  }
  if (!questions.length) {
    showToast(`No quiz questions found for ${subjectId}`);
    return;
  }
  if (quickCount && quickCount > 0) {
    questions = questions.slice(0, quickCount);
  }

  activeQuiz = {
    subjectId: subjectId,
    chapterNum: fallbackNotice ? null : chapterNum,
    questions: questions,
    index: 0,
    score: 0,
    selectedIdx: null,
    checked: false,
    hintOpen: false,
    missedConceptIds: []
  };

  populateQuizSelectors(subjectId, activeQuiz.chapterNum);
  switchTab('quiz');
  renderQuizCard();
}

function selectQuizOption(choiceIdx) {
  if (activeQuiz.checked) return;
  activeQuiz.selectedIdx = choiceIdx;
  renderQuizCard();
}

function toggleQuizHint() {
  activeQuiz.hintOpen = !activeQuiz.hintOpen;
  renderQuizCard();
}

function synthesizeQuizHint(q) {
  const exp = (q && q.explanation) ? String(q.explanation) : '';
  if (exp.length > 20) {
    const firstSentence = exp.split(/\.\s+/)[0];
    return `Think about the core rule in ${q.chapter || 'this chapter'}: ${firstSentence}.`;
  }
  return `Eliminate options that contradict the main definition in ${q.chapter || 'this chapter'}.`;
}

function checkQuizSelection() {
  const q = activeQuiz.questions[activeQuiz.index];
  if (!q) return;
  if (activeQuiz.selectedIdx === null || activeQuiz.selectedIdx === undefined) {
    showToast('Select an answer first');
    return;
  }

  if (activeQuiz.checked) {
    nextQuizQuestion();
    return;
  }

  activeQuiz.checked = true;
  const isCorrect = activeQuiz.selectedIdx === q.correct;
  const resolvedCid = resolveConceptIdForQuestion(q, activeQuiz.subjectId, activeQuiz.chapterNum);
  if (resolvedCid) {
    recordConceptAttempt(resolvedCid, isCorrect);
  }
  if (isCorrect) {
    activeQuiz.score++;
  } else {
    // Feed missed question & exact concept into Spaced Repetition (Box 1 Due Today)
    const missedCid = recordMissedQuizToSpacedRepetition(q, activeQuiz.subjectId, activeQuiz.chapterNum) || resolvedCid;
    if (missedCid) {
      activeQuiz.missedConceptIds = activeQuiz.missedConceptIds || [];
      if (!activeQuiz.missedConceptIds.includes(missedCid)) {
        activeQuiz.missedConceptIds.push(missedCid);
      }
    }
  }
  renderQuizCard();
}

function nextQuizQuestion() {
  activeQuiz.index++;
  activeQuiz.selectedIdx = null;
  activeQuiz.checked = false;
  activeQuiz.hintOpen = false;
  if (activeQuiz.index >= activeQuiz.questions.length) {
    if (activeQuiz.subjectId === 'MATH') {
      appState.todayTasks.quiz = true;
      saveTodayTasks();
    }
    recordStudyActivity('quizzes');
    appState.quizAttempts.unshift({
      ts: Date.now(),
      subjectId: activeQuiz.subjectId,
      chapterNum: activeQuiz.chapterNum,
      score: activeQuiz.score,
      total: activeQuiz.questions.length
    });
    if (appState.quizAttempts.length > 50) appState.quizAttempts.length = 50;
    idbPutProgress('quiz_attempts', appState.quizAttempts);
  }
  renderQuizCard();
}

function renderQuizCard() {
  const container = document.getElementById('quizCardContainer');
  if (!container) return;

  const total = activeQuiz.questions.length || 5;
  const idx = activeQuiz.index;
  const q = activeQuiz.questions[idx];

  const termLabels = { ANNUAL: 'Annual Exam', PA2: 'PA-2', PA1: 'PA-1', MIDTERM: 'Mid-Term' };
  const activeTermTag = termLabels[String(activeQuiz.chapterNum || '').toUpperCase()] || '';
  const counterPrefix = activeTermTag ? `${activeTermTag} · ` : '';

  const topbarHtml = `
    <div class="ive-focus-topbar">
      <button class="ive-focus-close" onclick="exitFocusView()" title="Exit Quiz" aria-label="Exit Quiz">✕</button>
      <div class="ive-quiz-progress-center">
        <div class="ive-quiz-segments" role="progressbar" aria-valuenow="${Math.min(idx + 1, total)}" aria-valuemin="1" aria-valuemax="${total}">
          ${Array.from({ length: total }, (_, sIdx) => `
            <span class="ive-quiz-seg ${sIdx <= idx ? 'filled' : ''}"></span>
          `).join('')}
        </div>
        ${q ? `<span class="ive-quiz-counter">${counterPrefix}Question ${idx + 1} of ${total}</span>` : `<span class="ive-quiz-counter">${counterPrefix}Complete</span>`}
      </div>
      <span style="width:44px;"></span>
    </div>
  `;

  if (!q) {
    const missedConcepts = (activeQuiz.missedConceptIds || [])
      .map(cid => findConceptMetaById(cid))
      .filter(Boolean);
    const weakListHtml = missedConcepts.length ? `
      <div style="text-align:left; margin: 0 auto 28px; padding: 16px 18px; border-radius: 14px; background: var(--bg-surface-2, rgba(255,255,255,0.04)); border: 1px solid var(--border-subtle, rgba(255,255,255,0.1));">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-primary); margin-bottom: 10px;">
          🎯 Needs Practice On (${missedConcepts.length} ${missedConcepts.length === 1 ? 'Concept' : 'Concepts'})
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${missedConcepts.map(meta => {
            const sb = findSandboxForConcept(meta.subjectId, meta.chapterNum, meta.concept.id);
            return `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:8px 10px; border-radius:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06);">
                <div>
                  <div style="font-size:13.5px; font-weight:600; color:var(--text-primary);">${escapeHtml(meta.concept.title)}</div>
                  <div style="font-size:11.5px; color:var(--text-tertiary);">Ch ${meta.chapterNum} · Added to Revise Box 1</div>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button class="btn-suave primary" style="font-size:11.5px; padding:5px 10px;" onclick="jumpToConceptRevise('${meta.subjectId}', ${meta.chapterNum}, '${escapeJs(meta.concept.id)}')">Revise Concept ›</button>
                  ${sb ? `<button class="btn-suave gemini-btn" style="font-size:11.5px; padding:5px 10px;" onclick="openReader('${escapeJs(sb.path)}', '${escapeJs(sb.title)}', 'INTERACTIVE', { subjectId: '${meta.subjectId}', chapterNum: ${meta.chapterNum} })">🧪 Launch Sandbox ›</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      ${topbarHtml}
      <div style="text-align: center; padding: 48px 20px; max-width: 580px; margin: 0 auto;">
        <h2 class="ive-quiz-question-title" style="margin-bottom: 10px;">${activeQuiz.score} of ${total} correct</h2>
        <p style="color: var(--text-secondary); font-size: 15px; margin-bottom: 24px;">
          ${activeQuiz.score === total ? 'Spotless round. Every answer right.' : 'Targeted concepts below have been flagged in Revise for immediate practice.'}
        </p>
        ${weakListHtml}
        <div class="ive-quiz-actions-center">
          <button class="ive-btn-check-pill" onclick="refreshActiveQuiz()">
            Try New Questions
          </button>
          <button class="ive-quiz-hint-link" onclick="exitFocusView()">
            Done
          </button>
        </div>
      </div>
    `;
    return;
  }

  const sel = activeQuiz.selectedIdx;
  const checked = activeQuiz.checked;
  const hasVis = Boolean(q.visual && typeof window.DevamVisuals !== 'undefined');
  const qVisualHtml = (hasVis && q.visual.reveal === 'question')
    ? window.DevamVisuals.renderQuizVisual(q.visual, checked ? 'answer' : 'prompt')
    : '';
  const hintVisualHtml = (hasVis && q.visual.reveal === 'hint')
    ? window.DevamVisuals.renderQuizVisual(q.visual, 'prompt')
    : '';
  const answerVisualHtml = (hasVis && (q.visual.reveal === 'answer' || q.visual.reveal === 'hint'))
    ? window.DevamVisuals.renderQuizVisual(q.visual, 'answer')
    : '';

  container.innerHTML = `
    ${topbarHtml}

    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
      <h1 class="ive-quiz-question-title" style="margin-bottom:14px;">${escapeHtml(q.question)}</h1>
      <button class="btn-card" style="flex-shrink:0;padding:6px 12px;font-size:12px;" data-idle-label="🔊 Read" onclick="speakStudyText('${escapeJs(q.question)}', '${escapeJs(activeQuiz.subjectId)}', this)" title="Listen offline (supports English, Hindi & Sanskrit)">🔊 Read</button>
    </div>

    ${qVisualHtml}

    <div class="ive-quiz-options-list" id="quizOptionList" role="radiogroup" aria-label="Answer choices">
      ${q.options.map((opt, i) => {
        const isSelected = sel === i;
        const isRight = i === q.correct;
        let rowCls = '';
        let showCheck = false;
        if (!checked && isSelected) {
          rowCls = 'selected';
          showCheck = true;
        } else if (checked) {
          if (isRight) {
            rowCls = 'selected';
            showCheck = true;
          } else if (isSelected && !isRight) {
            rowCls = 'wrong-reveal';
          }
        }
        return `
          <button
            class="ive-quiz-option-row ${rowCls}"
            onclick="selectQuizOption(${i})"
            role="radio"
            aria-checked="${isSelected}"
            ${checked ? 'disabled' : ''}
          >
            <span>${escapeHtml(opt)}</span>
            ${showCheck ? `<span class="ive-quiz-check-mark" aria-hidden="true">✓</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>

    ${activeQuiz.hintOpen && !checked ? `
      <div class="ive-quiz-inline-note">
        <strong>Hint:</strong> ${escapeHtml(synthesizeQuizHint(q))}
        ${hintVisualHtml}
      </div>
    ` : ''}

    ${checked ? `
      <div class="ive-quiz-inline-note">
        <strong>${sel === q.correct ? 'Correct.' : 'Not quite.'}</strong> ${escapeHtml(q.explanation || '')}
        ${answerVisualHtml}
      </div>
    ` : ''}

    <div class="ive-quiz-actions-center">
      <button
        class="ive-btn-check-pill"
        onclick="checkQuizSelection()"
        ${(sel === null || sel === undefined) ? 'disabled' : ''}
      >
        ${checked ? (idx + 1 < total ? 'Next' : 'Finish') : 'Check'}
      </button>

      ${!checked ? `
        <button class="ive-quiz-hint-link" onclick="toggleQuizHint()">
          ${activeQuiz.hintOpen ? 'Hide hint' : 'Need a hint?'}
        </button>
      ` : ''}
    </div>
  `;
}

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
function getChapterConcepts(subjectId, chapterNum) {
  return (CONCEPTS[subjectId] && CONCEPTS[subjectId][chapterNum]) || [];
}

function chapterMasteryCount(subjectId, chapterNum) {
  return getChapterConcepts(subjectId, chapterNum).filter(c => appState.mastery[c.id]).length;
}

function subjectMasteryCounts(subjectId) {
  const all = Object.values(CONCEPTS[subjectId] || {}).flat();
  const mastered = all.filter(c => appState.mastery[c.id]).length;
  return { mastered, total: all.length };
}

function renderSubjectMasteryLine(subjectId) {
  const { mastered, total } = subjectMasteryCounts(subjectId);
  if (!total) return '';
  return `<div class="concept-mastery-line">🎯 ${mastered} of ${total} concepts mastered</div>`;
}

function saveMastery() {
  idbPutProgress('mastery', appState.mastery);
}

function toggleConceptPanel(subjectId, chapterNum) {
  const key = `${subjectId}_${chapterNum}`;
  if (appState.openConceptPanels.has(key)) appState.openConceptPanels.delete(key);
  else appState.openConceptPanels.add(key);
  rerenderSubjectKeepingScroll(subjectId);
}

function rerenderSubjectKeepingScroll(subjectId) {
  refreshStudyViews();
}

function refreshStudyViews() {
  const y = window.scrollY;
  const tab = appState.activeTab;
  if (tab === 'chapter') renderChapterPage();
  else if (tab === 'lessons' && appState.currentSubject) openSubjectDetail(appState.currentSubject.id);
  renderIveHome();
  renderIveLearn();
  renderCurriculum();
  if (typeof renderConceptHub === 'function') renderConceptHub(appState.conceptCategory || 'ALL');
  window.scrollTo(0, y);
}

function conceptNotebookPrompt(sub, chapterNum, c) {
  return `I am a ${ACTIVE_CLASS.label} student studying NCERT ${sub.name} (${sub.book}), Chapter ${chapterNum}: ${sub.chapters[chapterNum - 1]}, section ${c.section}.\n` +
    `Help me understand the concept "${c.title}". The big idea: ${c.idea}\n` +
    `1) Explain it simply using the textbook. 2) Give me 2 everyday examples. 3) Ask me 3 questions one at a time and wait for my answer before checking it.`;
}

function renderConceptPanel(sub, chapterNum) {
  const list = getChapterConcepts(sub.id, chapterNum);
  const pdf = sub.filePattern(chapterNum);
  const cards = list.map((c, idx) => {
    const mastered = Boolean(appState.mastery[c.id]);
    const schedBadge = formatConceptScheduleBadge(c.id);
    const answers = appState.conceptAnswers[c.id] || {};
    const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${ACTIVE_CLASS.label} NCERT ${sub.book} ${c.title}`)}`;
    const questions = (c.check || []).map((q, qi) => {
      const picked = answers[qi];
      const answered = picked !== undefined;
      const right = picked === q.correct;
      return `
        <div class="concept-question">
          <div class="concept-q-text">${qi + 1}. ${escapeHtml(q.q)}</div>
          <div class="concept-options">
            ${q.options.map((opt, oi) => {
              let cls = '';
              if (answered && right && oi === q.correct) cls = 'correct';
              else if (answered && !right && oi === picked) cls = 'wrong';
              return `<button class="concept-option ${cls}" onclick="answerConcept('${sub.id}', ${chapterNum}, '${c.id}', ${qi}, ${oi})">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${answered ? `<div class="concept-why ${right ? 'ok' : 'retry'}">${right ? '✓ ' + escapeHtml(q.why) : 'Not quite — re-read the idea above and try again.'}</div>` : ''}
        </div>`;
    }).join('');

    return `
      <div class="concept-card ${mastered ? 'mastered' : ''}" id="concept-${c.id}" style="padding:18px 20px;">
        <div class="concept-head" style="margin-bottom:10px;">
          <span class="concept-section">Sec ${escapeHtml(c.section)}</span>
          <span class="concept-title">${idx + 1}. ${escapeHtml(c.title)}</span>
          <div style="display:flex;align-items:center;gap:8px;margin-left:auto;">
            <button class="btn-suave" style="font-size:11px;padding:3px 9px;" data-idle-label="🔊 Listen" onclick="speakStudyText('${escapeJs(`${c.title}. ${c.idea}. ${c.explain}`)}', '${sub.id}', this)" title="Offline Read-Aloud">🔊 Listen</button>
            <span class="concept-badge">${escapeHtml(schedBadge)}</span>
          </div>
        </div>
        <div class="concept-idea" style="margin-bottom:8px;">${escapeHtml(c.idea)}</div>
        <div class="concept-explain" style="margin-bottom:10px;">${escapeHtml(c.explain)}</div>
        ${c.example ? `<div class="concept-example" style="margin-bottom:12px;"><strong>Example:</strong> ${escapeHtml(c.example)}</div>` : ''}
        <div class="concept-check-label">Quick Check</div>
        ${questions}
        ${mastered ? `
          <div class="concept-actions" style="margin-top:10px;">
            <button class="btn-card" onclick="resetConcept('${sub.id}', ${chapterNum}, '${c.id}')">Practise again</button>
          </div>
        ` : ''}
      </div>`;
  }).join('');

  return `<div class="concept-panel">${cards}</div>`;
}

function answerConcept(subjectId, chapterNum, conceptId, qIdx, optIdx) {
  const c = getChapterConcepts(subjectId, chapterNum).find(x => x.id === conceptId);
  if (!c) return;
  const answers = appState.conceptAnswers[conceptId] = appState.conceptAnswers[conceptId] || {};
  answers[qIdx] = optIdx;
  const qObj = c.check[qIdx];
  if (qObj && optIdx !== qObj.correct) {
    updateConceptSchedule(conceptId, false, false);
  }
  const allRight = c.check.every((q, i) => answers[i] === q.correct);
  if (allRight) {
    appState.pinnedSwipeConceptId = conceptId;
    updateConceptSchedule(conceptId, true, false);
    const sched = getConceptSchedule(conceptId);
    showToast(`Reviewed: ${c.title} → Box ${sched.box} (${sched.intervalDays ? `Due in ${sched.intervalDays}d` : 'Mastered'})`);
  }
  renderCurriculum();
  renderConceptHub(appState.conceptCategory);
  if (appState.activeTab === 'concepts' && appState.activeConceptDetail && appState.activeConceptDetail.conceptId === conceptId) {
    openConceptHubDetail(subjectId, chapterNum, conceptId);
  } else {
    refreshStudyViews();
  }
}

function resetConcept(subjectId, chapterNum, conceptId) {
  delete appState.mastery[conceptId];
  delete appState.conceptAnswers[conceptId];
  updateConceptSchedule(conceptId, false, false);
  renderCurriculum();
  renderConceptHub(appState.conceptCategory);
  if (appState.activeTab === 'concepts' && appState.activeConceptDetail && appState.activeConceptDetail.conceptId === conceptId) {
    openConceptHubDetail(subjectId, chapterNum, conceptId);
  } else {
    refreshStudyViews();
  }
}

function askNotebookAboutConcept(subjectId, chapterNum, conceptId) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  const c = getChapterConcepts(subjectId, chapterNum).find(x => x.id === conceptId);
  if (!sub || !c) return;
  const prompt = conceptNotebookPrompt(sub, chapterNum, c);
  const open = () => launchNotebookLM(subjectId, sub.name);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(prompt).then(() => { showToast('Study prompt copied — paste it into NotebookLM'); open(); }, open);
  } else open();
}

// ---------------------------------------------------------------------------
// VIEW 10: UNIFIED CONCEPT HUB & SPACED REPETITION DECK (REVISE)
// ---------------------------------------------------------------------------
function getAllConceptsFlat() {
  const result = [];
  SUBJECTS.forEach(sub => {
    const subConcepts = CONCEPTS[sub.id] || {};
    Object.keys(subConcepts).forEach(chKey => {
      const chNum = Number(chKey);
      const chapterTitle = sub.chapters[chNum - 1] || `Chapter ${chNum}`;
      (subConcepts[chKey] || []).forEach(c => {
        result.push({
          ...c,
          subjectId: sub.id,
          subjectName: sub.name,
          bookName: sub.book,
          chapterNum: chNum,
          chapterTitle: chapterTitle
        });
      });
    });
  });
  return result;
}

function filterConceptCategory(category, btnElem) {
  appState.conceptCategory = category;
  appState.conceptSwipeIndex = 0;
  document.querySelectorAll('#conceptSubjectPills .ive-text-tab, #conceptSubjectPills .pill-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');
  closeConceptPanel();
  renderConceptHub(category);
}

function setConceptViewMode(mode) {
  appState.conceptViewMode = mode === 'grid' ? 'grid' : 'swipe';
  localStorage.setItem('study_concept_view_mode', appState.conceptViewMode);
  renderConceptHub(appState.conceptCategory || 'ALL');
}

function sortConceptsBySpacedRepetition(list) {
  const now = Date.now();
  return [...list].sort((a, b) => {
    const sa = getConceptSchedule(a.id);
    const sb = getConceptSchedule(b.id);
    if (Boolean(sa.missedInQuiz) !== Boolean(sb.missedInQuiz)) {
      return sa.missedInQuiz ? -1 : 1;
    }
    const dueA = isConceptDueNow(a.id);
    const dueB = isConceptDueNow(b.id);
    if (dueA !== dueB) return dueA ? -1 : 1;
    if ((sa.box || 1) !== (sb.box || 1)) return (sa.box || 1) - (sb.box || 1);
    return (sa.nextDue || 0) - (sb.nextDue || 0);
  });
}

function stepConceptSwipe(delta) {
  if (typeof stopStudySpeech === 'function') stopStudySpeech();
  const q = (appState.searchQuery || '').toLowerCase().trim();
  const cat = appState.conceptCategory || 'ALL';
  const filtered = sortConceptsBySpacedRepetition(getAllConceptsFlat().filter(item => {
    if (cat !== 'ALL' && item.subjectId !== cat) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.idea.toLowerCase().includes(q) ||
      item.explain.toLowerCase().includes(q) ||
      item.chapterTitle.toLowerCase().includes(q) ||
      item.subjectName.toLowerCase().includes(q)
    );
  }));
  if (!filtered.length) return;
  appState.conceptSwipeIndex = ((appState.conceptSwipeIndex + delta) % filtered.length + filtered.length) % filtered.length;
  renderConceptHub(cat);
}

function findSandboxForConcept(subjectId, chapterNum, conceptId = null) {
  if (!Array.isArray(WEBAPPS_DATA)) return null;
  const base = WEBAPPS_DATA.find(w => w.subjectId === subjectId && Number(w.chapterNum) === Number(chapterNum)) || null;
  if (!base) return null;
  const presetKey = (conceptId && base.presets && base.presets[conceptId]) ? base.presets[conceptId] : null;
  const meta = (conceptId && typeof findConceptMetaById === 'function') ? findConceptMetaById(conceptId) : null;
  const params = [];
  if (presetKey) params.push(`preset=${encodeURIComponent(presetKey)}`);
  if (meta && meta.concept && meta.concept.title) params.push(`concept=${encodeURIComponent(meta.concept.title)}`);
  if (!params.length) return base;
  const sep = base.path.includes('?') ? '&' : '?';
  return { ...base, path: `${base.path}${sep}${params.join('&')}`, presetKey };
}

function renderConceptHub(category = 'ALL') {
  const grid = document.getElementById('conceptCardsGrid');
  if (!grid) return;

  const btnSwipe = document.getElementById('conceptModeSwipeBtn');
  const btnGrid = document.getElementById('conceptModeGridBtn');
  if (btnSwipe) btnSwipe.classList.toggle('active', appState.conceptViewMode === 'swipe');
  if (btnGrid) btnGrid.classList.toggle('active', appState.conceptViewMode === 'grid');

  const q = (appState.searchQuery || '').toLowerCase().trim();
  const all = getAllConceptsFlat();
  const filteredRaw = all.filter(item => {
    if (category !== 'ALL' && item.subjectId !== category) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.idea.toLowerCase().includes(q) ||
      item.explain.toLowerCase().includes(q) ||
      item.chapterTitle.toLowerCase().includes(q) ||
      item.subjectName.toLowerCase().includes(q)
    );
  });

  const filtered = sortConceptsBySpacedRepetition(filteredRaw);
  const dueNowCount = filtered.filter(c => isConceptDueNow(c.id)).length;
  const missedConceptCount = filtered.filter(c => getConceptSchedule(c.id).missedInQuiz).length;
  const missedQuizList = (appState.missedQuizCards || []).filter(m => category === 'ALL' || m.subjectId === category);
  const masteredCount = filtered.filter(c => Boolean(appState.mastery[c.id])).length;
  const streakVal = computeActiveStudyStreak() || 6;
  const attemptsCount = (appState.quizAttempts || []).length;

  const summary = document.getElementById('reviseSummary');
  if (summary) {
    summary.textContent = `${dueNowCount + missedQuizList.length} due · ${masteredCount}/${filtered.length} mastered · ${streakVal}d streak`;
  }

  // Missed Quiz Questions Queue (Collapsible so Revise cards stay uncluttered)
  const missedQueueOpen = Boolean(appState.missedQueueOpen);
  const missedQueueHtml = missedQuizList.length > 0 ? `
    <div style="grid-column: 1/-1; margin-bottom: 14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-radius:12px;background:rgba(248,113,113,0.08);border:1px solid rgba(248,113,113,0.22);">
        <span style="font-size:13px;font-weight:600;color:var(--accent-primary);">${missedQuizList.length} missed quiz ${missedQuizList.length === 1 ? 'item' : 'items'} due</span>
        <button class="btn-suave" style="font-size:12px;padding:4px 10px;" onclick="appState.missedQueueOpen = !appState.missedQueueOpen; renderConceptHub('${category}');">
          ${missedQueueOpen ? 'Hide' : 'Review ›'}
        </button>
      </div>
      ${missedQueueOpen ? `
        <div class="ive-hairline-table" style="margin-top:8px;">
          ${missedQuizList.slice(0, 4).map(mq => `
            <div style="padding: 14px 4px; border-bottom: 1px solid var(--border-subtle);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:12px; color:var(--text-secondary);">${escapeHtml(SUBJECT_SHORT_NAMES[mq.subjectId] || mq.subjectName)} · Ch ${mq.chapterNum} · Box 1</span>
                <button class="ive-quiet-accent-link" style="min-height:28px;font-size:12px;" onclick="openChapter('${mq.subjectId}', ${mq.chapterNum})">Open Ch ${mq.chapterNum} ›</button>
              </div>
              <div style="font-size:15px; font-weight:700; color:var(--text-primary); margin-bottom:10px;">${escapeHtml(mq.question)}</div>
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:8px;">
                ${(mq.options || []).map((opt, oi) => `
                  <button class="concept-option" onclick="answerMissedQuizCard('${escapeJs(mq.id)}', ${oi})">${escapeHtml(opt)}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  ` : '';

  if (filtered.length === 0) {
    grid.className = 'concept-cards-grid';
    grid.innerHTML = missedQueueHtml || `
      <div style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-tertiary);">
        No concepts match your current filter.
      </div>
    `;
    return;
  }

  // SWIPE DECK MODE (1 Focused Flashcard at a time)
  if (appState.conceptViewMode === 'swipe') {
    if (appState.conceptSwipeIndex >= filtered.length) appState.conceptSwipeIndex = 0;
    let idx = appState.conceptSwipeIndex;
    if (appState.pinnedSwipeConceptId) {
      const pinnedIdx = filtered.findIndex(x => x.id === appState.pinnedSwipeConceptId);
      if (pinnedIdx !== -1) {
        idx = pinnedIdx;
        appState.conceptSwipeIndex = pinnedIdx;
      }
      appState.pinnedSwipeConceptId = null;
    }
    const item = filtered[idx];
    const mastered = Boolean(appState.mastery[item.id]);
    const schedBadge = formatConceptScheduleBadge(item.id);
    const matchedVideo = CURATED_VIDEOS_DATABASE.find(v => v.subjectId === item.subjectId && v.chapterNum === item.chapterNum);
    const matchedSandbox = findSandboxForConcept(item.subjectId, item.chapterNum, item.id);
    const answers = appState.conceptAnswers[item.id] || {};

    const questionsHtml = (item.check || []).map((qItem, qi) => {
      const picked = answers[qi];
      const answered = picked !== undefined;
      const right = picked === qItem.correct;
      return `
        <div class="concept-question">
          <div class="concept-q-text">${qi + 1}. ${escapeHtml(qItem.q)}</div>
          <div class="concept-options">
            ${qItem.options.map((opt, oi) => {
              let cls = '';
              if (answered && right && oi === qItem.correct) cls = 'correct';
              else if (answered && !right && oi === picked) cls = 'wrong';
              return `<button class="concept-option ${cls}" onclick="answerConcept('${item.subjectId}', ${item.chapterNum}, '${item.id}', ${qi}, ${oi})">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${answered ? `<div class="concept-why ${right ? 'ok' : 'retry'}">${right ? '✓ ' + escapeHtml(qItem.why) : 'Not quite — re-read the explanation above and try again.'}</div>` : ''}
        </div>
      `;
    }).join('');

    grid.className = 'swipe-switcher-stage';
    grid.innerHTML = `
      ${missedQueueHtml}
      <div class="swipe-deck-wrapper" id="conceptSwipeDeck">
        <button class="swipe-nav-arrow prev" onclick="stepConceptSwipe(-1)" title="Previous Concept (←)" aria-label="Previous Concept">‹</button>

        <div class="swipe-focus-card concept-flashcard ${mastered ? 'mastered' : ''}">
          <div class="swipe-card-header">
            <div>
              <div class="swipe-kicker">${escapeHtml(item.subjectName)} · Ch ${item.chapterNum}</div>
              <h3 class="swipe-subject-title">${escapeHtml(item.title)}</h3>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <button class="btn-suave" style="font-size:11.5px;padding:3px 9px;" data-idle-label="Listen" onclick="speakStudyText('${escapeJs(`${item.title}. ${item.idea}. ${item.explain}`)}', '${item.subjectId}', this)" title="Offline Read-Aloud">Listen</button>
              <span class="swipe-counter-pill">${idx + 1} / ${filtered.length}</span>
              <span class="concept-status-pill ${mastered ? 'done' : 'pending'}">
                ${escapeHtml(schedBadge)}
              </span>
            </div>
          </div>

          <div class="flashcard-idea-banner">${escapeHtml(item.idea)}</div>
          <p class="flashcard-explain">${escapeHtml(item.explain)}</p>
          ${item.example ? `<div class="flashcard-example"><strong>Example:</strong> ${escapeHtml(item.example)}</div>` : ''}

          <div class="flashcard-checks">
            <div class="concept-check-label">Self-Check</div>
            ${questionsHtml}
          </div>

          <div class="swipe-card-actions" style="margin-top: 14px;">
            <button class="btn-card highlight" onclick="openChapter('${item.subjectId}', ${item.chapterNum}, '${item.id}')">
              Open Ch ${item.chapterNum} ›
            </button>
            ${matchedSandbox ? `
              <button class="btn-card gemini-highlight" onclick="openReader('${escapeJs(matchedSandbox.path)}', '${escapeJs(matchedSandbox.title)}', 'INTERACTIVE', { subjectId: '${item.subjectId}', chapterNum: ${item.chapterNum} })">
                Sandbox ›
              </button>
            ` : ''}
            ${matchedVideo ? `
              <button class="btn-card" onclick="openGeminiVideoModal('${matchedVideo.id}', 0)">
                Watch
              </button>
            ` : ''}
          </div>
        </div>

        <button class="swipe-nav-arrow next" onclick="stepConceptSwipe(1)" title="Next Concept (→)" aria-label="Next Concept">›</button>
      </div>
    `;
    return;
  }

  // LIST / GRID MODE
  grid.className = 'concept-cards-grid';
  grid.innerHTML = missedQueueHtml + filtered.map(item => {
    const mastered = Boolean(appState.mastery[item.id]);
    const schedBadge = formatConceptScheduleBadge(item.id);
    const hasVideo = CURATED_VIDEOS_DATABASE.some(v => v.subjectId === item.subjectId && v.chapterNum === item.chapterNum);
    const hasFormulas = FORMULA_DATABASE.some(f => f.subject === item.subjectId);
    const hasSandbox = Boolean(findSandboxForConcept(item.subjectId, item.chapterNum));

    return `
      <div class="concept-hub-card ${mastered ? 'mastered' : ''}" onclick="openChapter('${item.subjectId}', ${item.chapterNum}, '${item.id}')">
        <div>
          <div class="concept-hub-top">
            <span class="concept-hub-subject">${escapeHtml(item.subjectName)} • Ch ${item.chapterNum}</span>
            <span class="concept-status-pill ${mastered ? 'done' : 'pending'}">
              ${escapeHtml(schedBadge)}
            </span>
          </div>
          <div class="concept-hub-title">${escapeHtml(item.title)}</div>
          <div class="concept-hub-idea">${escapeHtml(item.idea)}</div>
        </div>

        <div class="concept-hub-footer">
          <div class="concept-resource-tags">
            <span class="res-tag">${(item.check || []).length} Qs</span>
            ${hasSandbox ? '<span class="res-tag gemini">Sandbox</span>' : ''}
          </div>
          <span class="concept-open-arrow">${mastered ? 'Review' : 'Study'} ›</span>
        </div>
      </div>
    `;
  }).join('');
}

function jumpToConceptRevise(subjectId, chapterNum, conceptId) {
  appState.conceptCategory = subjectId || 'ALL';
  switchTab('concepts');
  openConceptHubDetail(subjectId, chapterNum, conceptId);
}

function openConceptHubDetail(subjectId, chapterNum, conceptId) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  const concept = getChapterConcepts(subjectId, chapterNum).find(c => c.id === conceptId);
  if (!sub || !concept) return;

  appState.activeConceptDetail = { subjectId, chapterNum, conceptId };

  const panel = document.getElementById('conceptDetailPanel');
  const grid = document.getElementById('conceptCardsGrid');
  if (panel) panel.style.display = 'block';
  if (grid) grid.style.display = 'none';

  const chapterName = sub.chapters[chapterNum - 1] || `Chapter ${chapterNum}`;
  const pdfPath = sub.filePattern(chapterNum);
  const mastered = Boolean(appState.mastery[concept.id]);

  const titleEl = document.getElementById('conceptPanelTitle');
  const metaEl = document.getElementById('conceptPanelMeta');
  if (titleEl) {
    titleEl.innerHTML = `${escapeHtml(concept.title)} ${mastered ? '<span class="concept-badge" style="margin-left:8px;">Mastered ✓</span>' : ''}`;
  }
  if (metaEl) {
    metaEl.textContent = `${sub.name} (${sub.book}) • Chapter ${chapterNum}: ${chapterName} • Section ${concept.section}`;
  }

  // 1. PDF Preview & Actions (mounted dynamically to save memory when panel is closed)
  const pdfMount = document.getElementById('conceptPdfMount');
  if (pdfMount) {
    const existing = document.getElementById('conceptPdfFrame');
    if (!existing || existing.getAttribute('data-src') !== pdfPath) {
      pdfMount.innerHTML = `<iframe id="conceptPdfFrame" src="${escapeHtml(pdfPath)}" data-src="${escapeHtml(pdfPath)}" title="Chapter ${chapterNum} PDF Preview"></iframe>`;
    }
  }
  const openPdfBtn = document.getElementById('conceptOpenPdfBtn');
  if (openPdfBtn) {
    openPdfBtn.onclick = () => openReader(pdfPath, `${sub.name} — Chapter ${chapterNum}: ${chapterName}`, sub.code, {
      subjectId: sub.id,
      chapterNum
    });
  }
  const popoutPdfBtn = document.getElementById('conceptPopoutPdfBtn');
  if (popoutPdfBtn) {
    popoutPdfBtn.onclick = () => window.open(pdfPath, '_blank');
  }

  // 2. Curated Video + Self-Check Idea Box
  const videoContent = document.getElementById('conceptVideoContent');
  const matchedVideo = CURATED_VIDEOS_DATABASE.find(v => v.subjectId === subjectId && v.chapterNum === chapterNum);
  const answers = appState.conceptAnswers[concept.id] || {};
  const questionsHtml = (concept.check || []).map((q, qi) => {
    const picked = answers[qi];
    const answered = picked !== undefined;
    const right = picked === q.correct;
    return `
      <div class="concept-question" style="margin-top: 10px;">
        <div class="concept-q-text">${qi + 1}. ${escapeHtml(q.q)}</div>
        <div class="concept-options">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (answered && right && oi === q.correct) cls = 'correct';
            else if (answered && !right && oi === picked) cls = 'wrong';
            return `<button class="concept-option ${cls}" onclick="answerConcept('${sub.id}', ${chapterNum}, '${concept.id}', ${qi}, ${oi})">${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
        ${answered ? `<div class="concept-why ${right ? 'ok' : 'retry'}">${right ? '✓ ' + escapeHtml(q.why) : 'Not quite — review the explanation and try again.'}</div>` : ''}
      </div>
    `;
  }).join('');

  if (videoContent) {
    videoContent.innerHTML = `
      <div class="concept-idea" style="color:#38bdf8; margin-bottom:6px;">${escapeHtml(concept.idea)}</div>
      <div style="font-size:12.5px; color:#cbd5e1; line-height:1.55; margin-bottom:10px;">${escapeHtml(concept.explain)}</div>
      <div style="font-size:12px; color:#e2e8f0; background:rgba(255,255,255,0.05); border-left:3px solid #38bdf8; padding:8px 10px; border-radius:4px; margin-bottom:12px;">
        <strong>Example:</strong> ${escapeHtml(concept.example)}
      </div>
      ${matchedVideo ? `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:8px; border-top:1px solid rgba(56,189,248,0.18);">
          <div>
            <div style="font-size:12px; font-weight:600; color:#f8fafc;">${escapeHtml(matchedVideo.title)}</div>
            <div style="font-size:11px; color:#38bdf8;">${escapeHtml(matchedVideo.source)} • ${escapeHtml(matchedVideo.duration)}</div>
          </div>
          <button class="btn-gemini-watch" style="flex:0 0 auto; padding:6px 14px;" onclick="openGeminiVideoModal('${matchedVideo.id}', 0)">
            ▶ Play Stitched
          </button>
        </div>
        ${Array.isArray(matchedVideo.topics) && matchedVideo.topics.length > 0 ? `
          <div class="gemini-stitched-list" style="margin-top:10px;">
            <div class="gemini-stitched-header">
              <span>Khan Academy Topic Sequence</span>
              <span>${matchedVideo.topics.length} Parts</span>
            </div>
            ${matchedVideo.topics.map((t, idx) => `
              <button class="gemini-topic-row" onclick="openGeminiVideoModal('${matchedVideo.id}', ${idx})">
                <span class="gemini-topic-play">▶</span>
                <span class="gemini-topic-title">${escapeHtml(t.title)}</span>
                ${t.section ? `<span class="gemini-topic-sec">${escapeHtml(t.section)}</span>` : ''}
                <span class="gemini-topic-dur">${escapeHtml(t.duration || '')}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
      ` : `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:8px; border-top:1px solid rgba(56,189,248,0.18);">
          <span style="font-size:12px; color:#94a3b8;">Search curated lessons for this concept:</span>
          <a class="btn-gemini-outline" href="https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(`${sub.name} Class 6 ${concept.title}`)}" target="_blank" rel="noopener">
            Khan Academy ↗
          </a>
        </div>
      `}
      <div style="margin-top:14px; padding-top:12px; border-top:1px solid rgba(255,255,255,0.1);">
        <div class="concept-check-label" style="color:#94a3b8;">Concept Mastery Check</div>
        ${questionsHtml}
      </div>
    `;
  }

  // 3. Key Formulas / Reference
  const formulasBox = document.getElementById('conceptFormulasContent');
  if (formulasBox) {
    const relatedFormulas = FORMULA_DATABASE.filter(f => f.subject === subjectId);
    if (relatedFormulas.length > 0) {
      formulasBox.innerHTML = relatedFormulas.slice(0, 2).map(card => `
        <div style="margin-bottom:10px;">
          <div style="font-size:12px; font-weight:600; color:var(--text-primary); margin-bottom:4px;">${escapeHtml(card.title)}</div>
          ${card.content.slice(0, 3).map(item => `
            <div class="formula-row-main" style="padding:4px 0; border-bottom:1px solid var(--border-subtle);">
              <span class="formula-label" style="font-size:11.5px;">${escapeHtml(item.label)}</span>
              <span class="formula-code-badge" style="font-size:11px;" onclick="copyFormulaValue('${escapeJs(item.formula)}', this)">${escapeHtml(item.formula)}</span>
            </div>
          `).join('')}
        </div>
      `).join('');
    } else {
      formulasBox.innerHTML = `<div style="font-size:12px; color:var(--text-tertiary);">Open the Formulas & Grammar tab (⌘J) for complete reference sheets.</div>`;
    }
  }

  // 4. Quick Action Buttons
  const quizBtn = document.getElementById('conceptQuizBtn');
  if (quizBtn) quizBtn.onclick = () => startQuiz(subjectId);

  const nbBtn = document.getElementById('conceptNotebookBtn');
  if (nbBtn) nbBtn.onclick = () => askNotebookAboutConcept(subjectId, chapterNum, concept.id);

  const khanBtn = document.getElementById('conceptKhanBtn');
  if (khanBtn) {
    khanBtn.onclick = () => window.open(`https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(`${sub.name} Class 6 ${concept.title}`)}`, '_blank');
  }
}

function closeConceptPanel() {
  appState.activeConceptDetail = null;
  const panel = document.getElementById('conceptDetailPanel');
  const grid = document.getElementById('conceptCardsGrid');
  const pdfMount = document.getElementById('conceptPdfMount');
  if (panel) panel.style.display = 'none';
  if (grid) grid.style.display = 'grid';
  if (pdfMount) pdfMount.innerHTML = '';
}

// ---------------------------------------------------------------------------

// DAILY CURIOSITY QUEST — one quest a day, hints instead of answers
// ---------------------------------------------------------------------------
const QUESTS = ACTIVE_CLASS.data.quests || [];
const QUEST_EPOCH = new Date(2026, 0, 1); // rotation starts 1 Jan 2026 (local time)
const QUEST_TAG_LABELS = { science: '🔬 Science', math: '🔢 Math', creativity: '🎨 Creativity' };

function questDateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function questForDate(d = new Date()) {
  if (!QUESTS.length) return null;
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const n = Math.round((day - QUEST_EPOCH) / 86400000);
  return QUESTS[((n % QUESTS.length) + QUESTS.length) % QUESTS.length];
}

function loadQuestLog() {
  try { return JSON.parse(localStorage.getItem(classStorageKey('quests', ACTIVE_CLASS.id)) || '{}'); } catch (e) { return {}; }
}

function saveQuestLog(log) {
  try { localStorage.setItem(classStorageKey('quests', ACTIVE_CLASS.id), JSON.stringify(log)); } catch (e) {}
}

function questEntry(log, key, quest) {
  if (!log[key] || log[key].questId !== quest.id) {
    log[key] = { questId: quest.id, hints: 0, attempts: 0, solved: false, revealed: false, stars: 0, last: '' };
  }
  return log[key];
}

function questStreak(log) {
  const d = new Date();
  if (!(log[questDateKey(d)] && log[questDateKey(d)].solved)) d.setDate(d.getDate() - 1); // today not done yet: count from yesterday
  let streak = 0;
  while (log[questDateKey(d)] && log[questDateKey(d)].solved) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}

function questStars(log) {
  return Object.values(log).reduce((sum, e) => sum + (e.solved ? e.stars : 0), 0);
}

function renderQuestBanner() {
  const el = document.getElementById('questBanner');
  if (!el) return;
  const quest = questForDate();
  if (!quest) { el.innerHTML = ''; return; }
  const log = loadQuestLog();
  const entry = log[questDateKey()];
  const done = entry && entry.questId === quest.id && entry.solved;
  const streak = questStreak(log);
  el.innerHTML = `
    <button class="quest-pill-compact ${done ? 'done' : ''}" onclick="switchTab('quest')" title="Open Today's Curiosity Quest">
      <span class="quest-pill-icon">${done ? '✓' : '🧭'}</span>
      <span class="quest-pill-label">Daily Quest: <strong>${escapeHtml(quest.title)}</strong></span>
      ${streak ? `<span class="quest-pill-streak">🔥 ${streak}d</span>` : ''}
    </button>`;
}

function renderQuest() {
  const view = document.getElementById('questPage');
  if (!view) return;
  const quest = questForDate();
  if (!quest) { view.innerHTML = '<p class="study-step-text">No quests have been added for this class yet.</p>'; return; }

  const key = questDateKey();
  const log = loadQuestLog();
  const e = questEntry(log, key, quest);
  saveQuestLog(log);
  const finished = e.solved || e.revealed;
  const hintsLeft = quest.hints.length - e.hints;
  const canReveal = !finished && hintsLeft === 0 && e.attempts >= 3 && quest.type !== 'open';
  const sub = quest.link && SUBJECTS.find(s => s.id === quest.link.subject);
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  let answerHtml = '';
  if (finished) {
    answerHtml = `
      <div class="quest-result ${e.solved ? 'ok' : ''}">
        <div class="quest-result-title">${e.solved ? `🎉 Solved! You earned ${'⭐'.repeat(e.stars) || 'no stars — but you finished!'}` : 'Here is how it works'}</div>
        ${quest.type === 'open' && e.last ? `<div class="quest-my-answer"><strong>Your answer:</strong> ${escapeHtml(e.last)}</div>` : ''}
        <p>${escapeHtml(quest.explain)}</p>
        <p class="quest-come-back">Come back tomorrow for a new quest!</p>
      </div>`;
  } else if (quest.type === 'choice') {
    answerHtml = `<div class="quest-options">${quest.options.map((o, i) =>
      `<button class="concept-option quest-option" onclick="submitQuestAnswer(${i})">${escapeHtml(o)}</button>`).join('')}</div>`;
  } else if (quest.type === 'number') {
    answerHtml = `
      <form class="quest-number" onsubmit="event.preventDefault(); submitQuestAnswer(document.getElementById('questNumberInput').value);">
        <input id="questNumberInput" type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer${quest.unit ? ` (${quest.unit})` : ''}" aria-label="Your answer">
        <button class="btn-card highlight" type="submit">Check</button>
      </form>`;
  } else {
    answerHtml = `
      <textarea id="questOpenInput" class="quest-textarea" rows="5" placeholder="Write your idea here…" oninput="updateQuestOpenSubmit()">${escapeHtml(e.last || '')}</textarea>
      <div class="quest-checklist">
        ${quest.checklist.map((c, i) => `<label><input type="checkbox" class="quest-check" onchange="updateQuestOpenSubmit()"> ${escapeHtml(c)}</label>`).join('')}
      </div>
      <button id="questOpenSubmit" class="btn-card highlight" disabled onclick="submitQuestAnswer(document.getElementById('questOpenInput').value)">Submit my idea</button>`;
  }

  view.innerHTML = `
    <div class="quest-top">
      <div>
        <div class="chapter-hero-kicker">🧭 Daily Curiosity Quest · ${escapeHtml(dateLabel)}</div>
        <div class="quest-stats">${questStreak(log) ? `🔥 ${questStreak(log)}-day streak` : '🔥 Start a streak today!'} · ⭐ ${questStars(log)} ${questStars(log) === 1 ? 'star' : 'stars'}</div>
      </div>
    </div>

    <div class="quest-card">
      <div class="quest-tags">${quest.tags.map(t => `<span class="quest-tag tag-${t}">${QUEST_TAG_LABELS[t] || t}</span>`).join('')}</div>
      <h2 class="quest-title">${escapeHtml(quest.title)}</h2>
      <p class="quest-story">${escapeHtml(quest.story)}</p>
      <p class="quest-task">${escapeHtml(quest.task)}</p>

      <div id="questFeedback" class="quest-feedback" aria-live="polite"></div>
      ${answerHtml}

      ${e.hints ? `<div class="quest-hints">${quest.hints.slice(0, e.hints).map((h, i) => `<div class="quest-hint"><strong>Hint ${i + 1}:</strong> ${escapeHtml(h)}</div>`).join('')}</div>` : ''}

      ${finished ? '' : `
        <div class="quest-help">
          ${hintsLeft > 0 ? `<button class="btn-card" onclick="useQuestHint()">💡 Get hint ${e.hints + 1} of ${quest.hints.length}${quest.type === 'open' ? '' : ' (costs a star)'}</button>` : ''}
          <button class="btn-card ai-highlight" onclick="askQuestCoach()">🤖 Ask the AI coach</button>
          ${canReveal ? `<button class="btn-card" onclick="revealQuest()">Show me how it works</button>` : ''}
        </div>
        <p class="quest-help-note">The AI coach gives hints and questions, never the answer. ${quest.type !== 'open' && hintsLeft === 0 && !canReveal ? `After ${3 - e.attempts} more ${3 - e.attempts === 1 ? 'try' : 'tries'}, you can see how it works.` : ''}</p>`}

      ${sub ? `<button class="quest-chapter-link" onclick="openChapter('${sub.id}', ${quest.link.chapter})">📖 Related chapter: ${escapeHtml(sub.name)} Ch ${quest.link.chapter} — ${escapeHtml(sub.chapters[quest.link.chapter - 1] || '')} →</button>` : ''}
    </div>

    ${renderQuestHistory(log)}
  `;
}

function renderQuestHistory(log) {
  const days = [];
  for (let i = 1; i <= 6; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const q = questForDate(d);
    const e = log[questDateKey(d)];
    const ok = e && q && e.questId === q.id && e.solved;
    days.push(`<div class="quest-day ${ok ? 'ok' : ''}" title="${q ? escapeHtml(q.title) : ''}">
      <span>${d.toLocaleDateString(undefined, { weekday: 'short' })}</span><span>${ok ? '⭐'.repeat(e.stars) || '✓' : '·'}</span></div>`);
  }
  return `<div class="quest-history"><div class="concept-check-label">Last 6 days</div><div class="quest-days">${days.reverse().join('')}</div></div>`;
}

function questFeedback(msg, kind) {
  const el = document.getElementById('questFeedback');
  if (el) { el.textContent = msg; el.className = `quest-feedback ${kind || ''}`; }
}

function updateQuestOpenSubmit() {
  const text = (document.getElementById('questOpenInput') || {}).value || '';
  const checks = [...document.querySelectorAll('.quest-check')];
  const btn = document.getElementById('questOpenSubmit');
  if (btn) btn.disabled = text.trim().length < 30 || !checks.every(c => c.checked);
}

function parseQuestNumber(raw) {
  const m = String(raw).replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
}

function submitQuestAnswer(value) {
  const quest = questForDate();
  const log = loadQuestLog();
  const e = questEntry(log, questDateKey(), quest);
  if (e.solved || e.revealed) return;

  let correct = false;
  if (quest.type === 'choice') correct = value === quest.correct;
  else if (quest.type === 'number') {
    const n = parseQuestNumber(value);
    if (Number.isNaN(n)) { questFeedback('Type a number to check your answer.', 'retry'); return; }
    correct = Math.abs(n - quest.answer) < 1e-9;
  } else correct = String(value).trim().length >= 30;

  e.attempts++;
  e.last = quest.type === 'choice' ? quest.options[value] : String(value).trim();
  if (correct) {
    e.solved = true;
    e.stars = quest.type === 'open' ? 3 : Math.max(1, 3 - e.hints);
    saveQuestLog(log);
    showToast(`Quest complete! ${'⭐'.repeat(e.stars)}`);
    renderQuest(); renderQuestBanner();
    return;
  }
  saveQuestLog(log);
  const left = quest.hints.length - e.hints;
  renderQuest();
  questFeedback(left > 0 ? 'Not quite — take a hint, or think it through again.' : 'Not quite. Re-read your hints, or ask the AI coach for a nudge.', 'retry');
}

function useQuestHint() {
  const quest = questForDate();
  const log = loadQuestLog();
  const e = questEntry(log, questDateKey(), quest);
  if (e.hints < quest.hints.length) e.hints++;
  saveQuestLog(log);
  renderQuest();
}

function revealQuest() {
  const quest = questForDate();
  const log = loadQuestLog();
  const e = questEntry(log, questDateKey(), quest);
  e.revealed = true;
  saveQuestLog(log);
  renderQuest(); renderQuestBanner();
}

function questCoachPrompt(quest, e) {
  return `You are a friendly curiosity coach for a ${ACTIVE_CLASS.label} student (about 11 years old) in India.\n` +
    `IMPORTANT RULES: Never tell me the answer or solve it for me, even if I ask. Give only ONE small hint or ONE guiding question at a time, then wait for my reply. Praise good thinking. Keep replies short and simple.\n\n` +
    `Today's puzzle: "${quest.title}"\n${quest.story}\nTask: ${quest.task}\n` +
    (quest.type === 'choice' ? `Options: ${quest.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join('  ')}\n` : '') +
    (e.hints ? `Hints I have already seen: ${quest.hints.slice(0, e.hints).join(' | ')}\n` : '') +
    (e.last ? `My last try was: ${e.last}\n` : '') +
    `\nStart by asking me what I have tried so far.`;
}

function askQuestCoach() {
  const quest = questForDate();
  const log = loadQuestLog();
  const e = questEntry(log, questDateKey(), quest);
  const prompt = questCoachPrompt(quest, e);
  if (typeof openGeminiCompanion === 'function') {
    openGeminiCompanion(prompt, 'Coach');
  } else {
    const open = () => window.open('https://gemini.google.com/app', 'devam_gemini_win');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(prompt).then(() => { showToast('Coach prompt copied — paste it into Gemini'); open(); }, open);
    } else open();
  }
}
