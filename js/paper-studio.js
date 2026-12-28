// ---------------------------------------------------------------------------
// VIEW 5: ANNUAL EXAM PAPER STUDIO (SCIENCE, MATH & SSC + TIMED EXAM + REPLICA)
// ---------------------------------------------------------------------------
let annualPaperState = {
  view: 'annual',       // 'annual' | 'midterm'
  subjectId: 'SCIENCE', // 'SCIENCE' | 'MATH' | 'SSC'
  termMode: 'ANNUAL',   // 'PA1' | 'MIDTERM' | 'PA2' | 'ANNUAL'
  setMode: 'A',         // 'A' | 'B' | 'RANDOM'
  replicaMode: false,   // false = Studio Mode, true = Exact School Replica Paper Look
  toolsDrawerOpen: false,
  reproNumber: 1,
  showAllAnswers: false,
  examTimerActive: false,
  examPaused: false,
  examSubmitted: false,
  examRemainingSec: 9000, // 2 hours 30 minutes = 9000 seconds
  examTotalSec: 9000,
  examIntervalId: null,
  diagnosticReport: null,
  revealedIds: {},
  hintIds: {},
  stepCoachOpen: {},
  stepCoachProgress: {},
  stepCoachChecks: {},
  wbOpen: {},
  wbProgress: {},
  wbTypedKey: {},
  wbAnswerPaperOpen: false,
  wbPaperIndex: 0,
  wbAaOpen: false,
  wbReviewedIds: {},
  solveOpenIds: {},
  userDrafts: {},
  checkResults: {},
  mcqPicks: {},
  paper: null
};

function getAnnualBlueprint(subjectId) {
  if (subjectId && EXAM_BLUEPRINTS[subjectId]) return EXAM_BLUEPRINTS[subjectId];
  return EXAM_BLUEPRINTS.SCIENCE || null;
}

function stopExamTimerInterval() {
  if (annualPaperState.examIntervalId) {
    clearInterval(annualPaperState.examIntervalId);
    annualPaperState.examIntervalId = null;
  }
}

function formatExamClock(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getActiveTermConfig(bp, termMode = annualPaperState.termMode) {
  if (bp && bp.termSyllabi && bp.termSyllabi[termMode]) {
    return bp.termSyllabi[termMode];
  }
  return {
    label: 'Annual Exam',
    title: bp ? bp.examTitle : 'Annual Examination',
    chapters: bp && bp.assessedChapters ? bp.assessedChapters.map(c => c.num) : [],
    maxMarks: bp ? bp.maxMarks : 60,
    duration: bp ? bp.duration : '2 Hours 30 Minutes',
    durationSec: 9000
  };
}

function startExamSimulation() {
  stopExamTimerInterval();
  const bp = getAnnualBlueprint(annualPaperState.subjectId);
  const termCfg = getActiveTermConfig(bp);
  const totalSec = termCfg.durationSec || 9000;
  annualPaperState.examTimerActive = true;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = false;
  annualPaperState.examRemainingSec = totalSec;
  annualPaperState.examTotalSec = totalSec;
  annualPaperState.diagnosticReport = null;
  annualPaperState.showAllAnswers = false;
  annualPaperState.revealedIds = {};
  annualPaperState.hintIds = {};
  annualPaperState.checkResults = {};

  annualPaperState.examIntervalId = setInterval(() => {
    if (!annualPaperState.examTimerActive || annualPaperState.examPaused) return;
    annualPaperState.examRemainingSec = Math.max(0, annualPaperState.examRemainingSec - 1);
    const clockEl = document.getElementById('liveExamClockDisplay');
    if (clockEl) {
      clockEl.textContent = formatExamClock(annualPaperState.examRemainingSec);
      clockEl.classList.toggle('urgent', annualPaperState.examRemainingSec < 600);
    }
    if (annualPaperState.examRemainingSec <= 0) {
      submitExamSimulation(true);
    }
  }, 1000);

  renderAnnualPaperStudio();
  showToast('⏱️ 2h 30m Exam Simulation started! Hints & answers are locked until you submit.');
}

function togglePauseExamSimulation() {
  if (!annualPaperState.examTimerActive) return;
  annualPaperState.examPaused = !annualPaperState.examPaused;
  renderAnnualPaperStudio();
}

function cancelExamSimulation() {
  stopExamTimerInterval();
  annualPaperState.examTimerActive = false;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = false;
  annualPaperState.diagnosticReport = null;
  renderAnnualPaperStudio();
  showToast('Exited timed exam simulation mode.');
}

function computeAnnualExamDiagnostics() {
  const subId = annualPaperState.subjectId || 'SCIENCE';
  const bp = getAnnualBlueprint(subId);
  const p = annualPaperState.paper;
  if (!bp || !p) return null;

  const chMap = {};
  (bp.assessedChapters || []).forEach(c => {
    chMap[c.num] = { num: c.num, title: c.title, earned: 0, max: 0, attempted: 0, totalItems: 0 };
  });
  const ensureCh = (chNum) => {
    const n = Number(chNum) || 1;
    if (!chMap[n]) {
      const subObj = SUBJECTS.find(s => s.id === subId);
      chMap[n] = {
        num: n,
        title: (subObj && subObj.chapters[n - 1]) || `Chapter ${n}`,
        earned: 0,
        max: 0,
        attempted: 0,
        totalItems: 0
      };
    }
    return chMap[n];
  };

  let objectiveEarned = 0;
  let objectiveMax = 0;
  let subjectiveEarned = 0;
  let subjectiveMax = 0;
  let totalAttempted = 0;
  let totalQuestionsCount = 0;
  const conceptAgg = {};
  const recordPaperConcept = (item, earned, max) => {
    if (typeof resolveConceptIdForQuestion !== 'function') return;
    const cid = resolveConceptIdForQuestion(item, subId, item.ch);
    if (!cid) return;
    if (!conceptAgg[cid]) conceptAgg[cid] = { conceptId: cid, earned: 0, max: 0, missed: 0 };
    conceptAgg[cid].earned += earned;
    conceptAgg[cid].max += max;
    if (earned < max * 0.6) conceptAgg[cid].missed += 1;
  };

  // 1. Section A MCQs (1M each)
  (p.secAMcq || []).forEach((item, idx) => {
    const qKey = `mcq_${idx}`;
    const pick = annualPaperState.mcqPicks[qKey];
    const chStat = ensureCh(item.ch);
    chStat.max += 1;
    chStat.totalItems += 1;
    objectiveMax += 1;
    totalQuestionsCount += 1;
    if (pick !== undefined) {
      totalAttempted += 1;
      chStat.attempted += 1;
      const got = pick === item.correct ? 1 : 0;
      if (got) {
        objectiveEarned += 1;
        chStat.earned += 1;
      }
      recordPaperConcept(item, got, 1);
    }
  });

  // 2. Section A Assertion-Reason (1M each)
  (p.secAAr || []).forEach((item, idx) => {
    const qKey = `ar_${idx}`;
    const pick = annualPaperState.mcqPicks[qKey];
    const chStat = ensureCh(item.ch);
    chStat.max += 1;
    chStat.totalItems += 1;
    objectiveMax += 1;
    totalQuestionsCount += 1;
    if (pick !== undefined) {
      totalAttempted += 1;
      chStat.attempted += 1;
      const got = pick === item.correct ? 1 : 0;
      if (got) {
        objectiveEarned += 1;
        chStat.earned += 1;
      }
      recordPaperConcept(item, got, 1);
    }
  });

  // Helper to evaluate a subjective question draft against expected keywords
  const gradeSubjectiveItem = (qKey, item, maxMarks) => {
    const chStat = ensureCh(item.ch);
    chStat.max += maxMarks;
    chStat.totalItems += 1;
    subjectiveMax += maxMarks;
    totalQuestionsCount += 1;

    const raw = (annualPaperState.userDrafts[qKey] || '').trim();
    const expectedAns = item.ans || (item.choiceA && item.choiceB ? `${item.choiceA.ans}\n${item.choiceB.ans}` : '');
    const keys = extractKeyTermsFromAnswer(expectedAns, item.keywords);

    if (!raw) {
      annualPaperState.checkResults[qKey] = { matched: [], missed: keys, total: keys.length, earnedMarks: 0, maxMarks };
      return;
    }

    totalAttempted += 1;
    chStat.attempted += 1;
    const lower = raw.toLowerCase();
    const matched = keys.filter(k => lower.includes(k.toLowerCase()));
    const missed = keys.filter(k => !lower.includes(k.toLowerCase()));

    // Proportional keyword score with sensible floor for substantive written responses
    const targetKeyCount = Math.max(1, Math.min(keys.length, 3));
    let ratio = matched.length / targetKeyCount;
    if (ratio < 0.35 && raw.length >= 25) ratio = 0.35;
    ratio = Math.min(1, ratio);
    const earned = Math.round(ratio * maxMarks * 2) / 2; // nearest 0.5 mark

    subjectiveEarned += earned;
    chStat.earned += earned;
    annualPaperState.checkResults[qKey] = { matched, missed, total: keys.length, earnedMarks: earned, maxMarks };
    recordPaperConcept(item, earned, maxMarks);
  };

  (p.secAFill || []).forEach((item, idx) => gradeSubjectiveItem(`fill_${idx}`, item, 1));
  (p.secB || []).forEach((item, idx) => gradeSubjectiveItem(`secb_${idx}`, item, 2));
  (p.secC || []).forEach((item, idx) => gradeSubjectiveItem(`secc_${idx}`, item, 3));
  (p.secD || []).forEach((item, idx) => gradeSubjectiveItem(`secd_${idx}`, item, 5));
  (p.secE || []).forEach((item, idx) => gradeSubjectiveItem(`sece_${idx}`, item, 4));
  (p.secF || []).forEach((item, idx) => gradeSubjectiveItem(`secf_${idx}`, item, 3));

  const totalEarned = Math.round((objectiveEarned + subjectiveEarned) * 10) / 10;
  const totalMax = objectiveMax + subjectiveMax;
  const timeSpentSec = Math.max(1, annualPaperState.examTotalSec - annualPaperState.examRemainingSec);

  const weakConcepts = Object.values(conceptAgg)
    .filter(c => c.max > 0 && (c.earned / c.max) < 0.65)
    .map(c => {
      const meta = typeof findConceptMetaById === 'function' ? findConceptMetaById(c.conceptId) : null;
      if (!meta) return null;
      return {
        conceptId: c.conceptId,
        subjectId: meta.subjectId,
        chapterNum: meta.chapterNum,
        title: meta.concept.title,
        earned: Math.round(c.earned * 10) / 10,
        max: c.max,
        pct: Math.round((c.earned / c.max) * 100)
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.pct - b.pct);

  // Feed evaluated exam concept accuracy into global conceptStats for Parent Command Center
  Object.values(conceptAgg).forEach(c => {
    if (typeof recordConceptAttempt === 'function' && c.max > 0) {
      recordConceptAttempt(c.conceptId, (c.earned / c.max) >= 0.6);
    }
  });

  return {
    totalEarned,
    totalMax,
    objectiveEarned,
    objectiveMax,
    subjectiveEarned: Math.round(subjectiveEarned * 10) / 10,
    subjectiveMax,
    totalAttempted,
    totalQuestionsCount,
    timeSpentSec,
    chapters: Object.values(chMap).filter(c => c.max > 0).sort((a, b) => a.num - b.num),
    weakConcepts
  };
}

function submitExamSimulation(autoExpired = false) {
  stopExamTimerInterval();
  annualPaperState.examTimerActive = false;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = true;
  annualPaperState.showAllAnswers = true;
  annualPaperState.diagnosticReport = computeAnnualExamDiagnostics();
  renderAnnualPaperStudio();
  const rep = annualPaperState.diagnosticReport;
  showToast(autoExpired
    ? `⏰ Time's up! Paper auto-submitted — Score: ${rep ? rep.totalEarned : 0}/60`
    : `✓ Exam Evaluated! Estimated Score: ${rep ? rep.totalEarned : 0} / ${rep ? rep.totalMax : 60}`);
}

function openAnnualPaperStudio(subjectId = 'SCIENCE') {
  let targetSub = 'SCIENCE';
  if (subjectId && (EXAM_BLUEPRINTS[subjectId] || SUBJECTS.some(s => s.id === subjectId))) {
    targetSub = subjectId;
  }

  const changedSub = annualPaperState.subjectId !== targetSub;
  annualPaperState.subjectId = targetSub;
  annualPaperState.view = 'annual';
  if (changedSub || !annualPaperState.paper) {
    stopExamTimerInterval();
    annualPaperState.setMode = 'A';
    annualPaperState.examTimerActive = false;
    annualPaperState.examPaused = false;
    annualPaperState.examSubmitted = false;
    annualPaperState.diagnosticReport = null;
    annualPaperState.mcqPicks = {};
    annualPaperState.revealedIds = {};
    annualPaperState.hintIds = {};
    annualPaperState.solveOpenIds = {};
    annualPaperState.checkResults = {};
    annualPaperState.paper = EXAM_BLUEPRINTS[targetSub] ? buildAnnualPaper(targetSub, 'A', annualPaperState.termMode) : null;
  }
  switchTab('papers');
  setPaperStudioView('annual');
}

function setPaperStudioView(viewMode) {
  annualPaperState.view = viewMode === 'midterm' ? 'midterm' : 'annual';
  const btnSci = document.getElementById('paperTabBtnScience');
  const btnMath = document.getElementById('paperTabBtnMath');
  const btnSsc = document.getElementById('paperTabBtnSsc');
  const btnHindi = document.getElementById('paperTabBtnHindi');
  const btnEng = document.getElementById('paperTabBtnEnglish');
  const btnSan = document.getElementById('paperTabBtnSanskrit');
  const btnMidterm = document.getElementById('paperTabBtnMidterm');
  const annualWrap = document.getElementById('annualPaperStudioWrap');
  const midtermWrap = document.getElementById('samplePapersContainer');

  if (btnSci) btnSci.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'SCIENCE');
  if (btnMath) btnMath.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'MATH');
  if (btnSsc) btnSsc.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'SSC');
  if (btnHindi) btnHindi.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'HINDI');
  if (btnEng) btnEng.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'ENGLISH');
  if (btnSan) btnSan.classList.toggle('active', annualPaperState.view === 'annual' && annualPaperState.subjectId === 'SANSKRIT');
  if (btnMidterm) btnMidterm.classList.toggle('active', annualPaperState.view === 'midterm');
  if (annualWrap) annualWrap.style.display = annualPaperState.view === 'annual' ? 'block' : 'none';
  if (midtermWrap) midtermWrap.style.display = annualPaperState.view === 'midterm' ? 'grid' : 'none';

  if (annualPaperState.view === 'annual') {
    renderAnnualPaperStudio();
  } else if (annualPaperState.view === 'midterm') {
    renderSamplePapers();
  }
}

function toggleReplicaPaperStyle() {
  annualPaperState.replicaMode = !annualPaperState.replicaMode;
  renderAnnualPaperStudio();
}

function pickShuffled(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function buildAnnualPaper(subjectId = 'SCIENCE', setMode = 'A', termMode = annualPaperState.termMode) {
  const bp = getAnnualBlueprint(subjectId);
  if (!bp) return null;

  const termCfg = getActiveTermConfig(bp, termMode);
  const allowed = new Set(termCfg.chapters || []);
  const inTerm = (pool) => {
    if (!pool) return [];
    return pool.filter(x => (!allowed.size || allowed.has(x.ch)) && (!x.terms || x.terms.includes(termMode)));
  };

  const isMath = subjectId === 'MATH';
  const isSsc = subjectId === 'SSC';
  const isEnglish = subjectId === 'ENGLISH';
  const isPeriodic = termCfg.maxMarks === 25;

  const sc = termCfg.sectionCounts || null;
  const mcqCount = sc ? (sc.mcq || 0) : (isPeriodic ? (isEnglish ? 6 : 5) : (isMath ? 8 : (isSsc ? 10 : (isEnglish ? 17 : 15))));
  const arCount = sc ? (sc.ar || 0) : ((isEnglish) ? 0 : (isPeriodic ? 1 : 2));
  const fillCount = sc ? (sc.fill || 0) : (isPeriodic ? 0 : (isMath ? 6 : 0));
  const secBCount = sc ? (sc.secB || 0) : (isPeriodic ? 2 : (isMath ? 4 : 5));
  const secCCount = sc ? (sc.secC || 0) : (isPeriodic ? 2 : (isMath ? 3 : (isSsc ? 4 : 5)));
  const secDCount = sc ? (sc.secD || 0) : (isPeriodic ? 1 : ((isMath || isSsc) ? 3 : 2));
  const secECount = sc ? (sc.secE || 0) : (isPeriodic ? 1 : (isMath ? 3 : 2));
  const secFCount = sc ? (sc.secF || 0) : (isPeriodic ? 0 : (isSsc ? 1 : 0));

  if (setMode === 'A' || setMode === 'B') {
    const filterSet = (pool, cnt) => {
      if (!pool || !cnt) return [];
      const termPool = inTerm(pool);
      const exact = termPool.filter(x => x.set === setMode);
      const combined = exact.length >= cnt ? exact : [...exact, ...termPool.filter(x => x.set !== setMode)];
      return combined.slice(0, cnt);
    };
    return {
      termMode,
      termLabel: termCfg.label,
      examTitle: termCfg.title,
      maxMarks: termCfg.maxMarks,
      duration: termCfg.duration,
      setLabel: `${termCfg.label} · ${setMode === 'A' ? 'Set A — Official School Blueprint' : 'Set B — High-Yield Competency Blueprint'}`,
      secAMcq: filterSet(bp.sectionAMcqPool, mcqCount),
      secAAr: filterSet(bp.sectionAAssertionPool, arCount),
      secAFill: filterSet(bp.sectionAFillPool || [], fillCount),
      secB: filterSet(bp.sectionBPool, secBCount),
      secC: filterSet(bp.sectionCPool, secCCount),
      secD: filterSet(bp.sectionDPool, secDCount),
      secE: filterSet(bp.sectionEPool, secECount),
      secF: filterSet(bp.sectionFPool || [], secFCount)
    };
  }

  // RANDOM REPRODUCED SET
  if (isPeriodic || isMath || isSsc || isEnglish) {
    return {
      termMode,
      termLabel: termCfg.label,
      examTitle: termCfg.title,
      maxMarks: termCfg.maxMarks,
      duration: termCfg.duration,
      setLabel: `${termCfg.label} · Reproduced Paper #${annualPaperState.reproNumber} (${termCfg.maxMarks}M Mix)`,
      secAMcq: pickShuffled(inTerm(bp.sectionAMcqPool), mcqCount),
      secAAr: pickShuffled(inTerm(bp.sectionAAssertionPool), arCount),
      secAFill: pickShuffled(inTerm(bp.sectionAFillPool || []), fillCount),
      secB: pickShuffled(inTerm(bp.sectionBPool), secBCount),
      secC: pickShuffled(inTerm(bp.sectionCPool), secCCount),
      secD: pickShuffled(inTerm(bp.sectionDPool), secDCount),
      secE: pickShuffled(inTerm(bp.sectionEPool), secECount),
      secF: pickShuffled(inTerm(bp.sectionFPool || []), secFCount)
    };
  }

  const sciB = inTerm(bp.sectionBPool);
  const sciC = inTerm(bp.sectionCPool);
  const sciD = inTerm(bp.sectionDPool);
  const sciE = inTerm(bp.sectionEPool);

  const matchItems = sciC.filter(x => x.type === 'match');
  const nonMatchC = sciC.filter(x => x.type !== 'match');
  const withChoiceB = sciB.filter(x => x.choiceA && x.choiceB);
  const singleB = sciB.filter(x => !x.choiceA);
  const pickedWithChoiceB = pickShuffled(withChoiceB, 2);
  const pickedSingleB = pickShuffled(singleB, 3);
  let orderedSecB = [
    pickedSingleB[0],
    pickedWithChoiceB[0],
    pickedSingleB[1],
    pickedWithChoiceB[1],
    pickedSingleB[2]
  ].filter(Boolean);
  if (orderedSecB.length < secBCount) {
    const usedIds = new Set(orderedSecB.map(x => x.id));
    orderedSecB = [...orderedSecB, ...pickShuffled(sciB.filter(x => !usedIds.has(x.id)), secBCount - orderedSecB.length)];
  }

  const dCompulsory = sciD.filter(x => !x.choiceA);
  const dChoice = sciD.filter(x => x.choiceA && x.choiceB);
  const eCompulsory = sciE.filter(x => !x.choiceA);
  const eChoice = sciE.filter(x => x.choiceA && x.choiceB);

  const pickPair = (comp, ch, full) => {
    const out = [pickShuffled(comp, 1)[0], pickShuffled(ch, 1)[0]].filter(Boolean);
    if (out.length < 2) {
      const used = new Set(out.map(x => x.id));
      return [...out, ...pickShuffled(full.filter(x => !used.has(x.id)), 2 - out.length)];
    }
    return out;
  };

  let orderedSecC = [pickShuffled(matchItems, 1)[0], ...pickShuffled(nonMatchC, 4)].filter(Boolean);
  if (orderedSecC.length < secCCount) {
    const usedC = new Set(orderedSecC.map(x => x.id));
    orderedSecC = [...orderedSecC, ...pickShuffled(sciC.filter(x => !usedC.has(x.id)), secCCount - orderedSecC.length)];
  }

  return {
    termMode,
    termLabel: termCfg.label,
    examTitle: termCfg.title,
    maxMarks: termCfg.maxMarks,
    duration: termCfg.duration,
    setLabel: `${termCfg.label} · Reproduced Paper #${annualPaperState.reproNumber} (${termCfg.maxMarks}M Mix)`,
    secAMcq: pickShuffled(inTerm(bp.sectionAMcqPool), mcqCount),
    secAAr: pickShuffled(inTerm(bp.sectionAAssertionPool), arCount),
    secAFill: [],
    secB: orderedSecB,
    secC: orderedSecC,
    secD: pickPair(dCompulsory, dChoice, sciD),
    secE: pickPair(eCompulsory, eChoice, sciE),
    secF: []
  };
}

function selectAnnualPaperTerm(termMode) {
  stopExamTimerInterval();
  annualPaperState.termMode = termMode;
  annualPaperState.examTimerActive = false;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = false;
  annualPaperState.diagnosticReport = null;
  annualPaperState.mcqPicks = {};
  annualPaperState.revealedIds = {};
  annualPaperState.hintIds = {};
  annualPaperState.checkResults = {};
  annualPaperState.paper = buildAnnualPaper(annualPaperState.subjectId, annualPaperState.setMode, termMode);
  renderAnnualPaperStudio();
}

function selectAnnualPaperSet(setMode) {
  stopExamTimerInterval();
  annualPaperState.setMode = setMode;
  annualPaperState.examTimerActive = false;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = false;
  annualPaperState.diagnosticReport = null;
  annualPaperState.mcqPicks = {};
  annualPaperState.revealedIds = {};
  annualPaperState.hintIds = {};
  annualPaperState.wbOpen = {};
  annualPaperState.wbProgress = {};
  annualPaperState.wbTypedKey = {};
  annualPaperState.wbReviewedIds = {};
  annualPaperState.checkResults = {};
  annualPaperState.paper = buildAnnualPaper(annualPaperState.subjectId, setMode, annualPaperState.termMode);
  renderAnnualPaperStudio();
}

function reproduceAnnualPaper() {
  stopExamTimerInterval();
  annualPaperState.reproNumber += 1;
  annualPaperState.setMode = 'RANDOM';
  annualPaperState.examTimerActive = false;
  annualPaperState.examPaused = false;
  annualPaperState.examSubmitted = false;
  annualPaperState.diagnosticReport = null;
  annualPaperState.mcqPicks = {};
  annualPaperState.revealedIds = {};
  annualPaperState.hintIds = {};
  annualPaperState.wbOpen = {};
  annualPaperState.wbProgress = {};
  annualPaperState.wbTypedKey = {};
  annualPaperState.wbReviewedIds = {};
  annualPaperState.checkResults = {};
  annualPaperState.paper = buildAnnualPaper(annualPaperState.subjectId, 'RANDOM', annualPaperState.termMode);
  renderAnnualPaperStudio();
  const bp = getAnnualBlueprint(annualPaperState.subjectId);
  const termCfg = getActiveTermConfig(bp);
  const p = annualPaperState.paper;
  const totalQs = p ? (p.secAMcq.length + p.secAAr.length + (p.secAFill ? p.secAFill.length : 0) + p.secB.length + p.secC.length + p.secD.length + p.secE.length + (p.secF ? p.secF.length : 0)) : 0;
  showToast(`Reproduced ${termCfg.label} Paper #${annualPaperState.reproNumber} (${totalQs} Qs · ${termCfg.maxMarks} Marks)`);
}

function toggleAnnualAnswerKey() {
  if (annualPaperState.examTimerActive) {
    showToast('Answer key is locked during Timed Exam Mode — click Submit & Grade to unlock.');
    return;
  }
  annualPaperState.showAllAnswers = !annualPaperState.showAllAnswers;
  renderAnnualPaperStudio();
}

function toggleSingleAnnualAnswer(qId) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.revealedIds[qId] = !annualPaperState.revealedIds[qId];
  renderAnnualPaperStudio();
}

function toggleAnnualHint(qId) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.hintIds[qId] = !annualPaperState.hintIds[qId];
  renderAnnualPaperStudio();
}

function toggleStepCoach(qId) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.stepCoachOpen[qId] = !annualPaperState.stepCoachOpen[qId];
  if (annualPaperState.stepCoachOpen[qId] && !annualPaperState.stepCoachProgress[qId]) {
    annualPaperState.stepCoachProgress[qId] = 1;
  }
  renderAnnualPaperStudio();
}

// ---------------------------------------------------------------------------
// WHITEBOARD HANDHOLDING SOLUTIONS (INLINE + FULL GUIDED ANSWER PAPER)
// Reuses shared localStorage.devam_wb_prefs with WEBAPPS/WHITEBOARD
// ---------------------------------------------------------------------------
const PAPER_WB_PREFS_KEY = 'devam_wb_prefs';
const PAPER_WB_SIZES = {
  sm: { wb: '15.5px', q: '14.5px' },
  md: { wb: '18px',   q: '16px' },
  lg: { wb: '21px',   q: '17.5px' },
  xl: { wb: '24px',   q: '19px' }
};
const PAPER_WB_SPEEDS = {
  slow:    { char: 42, pause: 120 },
  normal:  { char: 28, pause: 90 },
  fast:    { char: 14, pause: 45 },
  instant: { char: 0,  pause: 0 }
};
let paperWbTypeTimer = null;

function loadPaperWbPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PAPER_WB_PREFS_KEY) || '{}');
    return {
      size: PAPER_WB_SIZES[raw.size] ? raw.size : 'md',
      speed: PAPER_WB_SPEEDS[raw.speed] ? raw.speed : 'normal'
    };
  } catch (e) {
    return { size: 'md', speed: 'normal' };
  }
}

function savePaperWbPrefs(prefs) {
  try { localStorage.setItem(PAPER_WB_PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
}

function setPaperWbSize(size) {
  if (!PAPER_WB_SIZES[size]) return;
  const prefs = loadPaperWbPrefs();
  prefs.size = size;
  savePaperWbPrefs(prefs);
  applyPaperWbPrefsToDom();
}

function setPaperWbSpeed(speed) {
  if (!PAPER_WB_SPEEDS[speed]) return;
  const prefs = loadPaperWbPrefs();
  prefs.speed = speed;
  savePaperWbPrefs(prefs);
  applyPaperWbPrefsToDom();
}

function applyPaperWbPrefsToDom() {
  const prefs = loadPaperWbPrefs();
  const s = PAPER_WB_SIZES[prefs.size] || PAPER_WB_SIZES.md;
  document.documentElement.style.setProperty('--paper-wb-font-size', s.wb);
  document.documentElement.style.setProperty('--paper-wb-q-size', s.q);
  document.querySelectorAll('.paper-wb-size-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === prefs.size);
  });
  document.querySelectorAll('.paper-wb-speed-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.speed === prefs.speed);
  });
}

function togglePaperWbAa() {
  annualPaperState.wbAaOpen = !annualPaperState.wbAaOpen;
  if (annualPaperState.wbAnswerPaperOpen) {
    renderPaperWhiteboardModal();
  } else {
    renderAnnualPaperStudio();
  }
}

function stopPaperWbTyping() {
  if (paperWbTypeTimer) {
    clearTimeout(paperWbTypeTimer);
    paperWbTypeTimer = null;
  }
}

function typeWritePaperWbEl(el, text) {
  stopPaperWbTyping();
  if (!el) return;
  const prefs = loadPaperWbPrefs();
  const spd = PAPER_WB_SPEEDS[prefs.speed] || PAPER_WB_SPEEDS.normal;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (spd.char === 0 || reduceMotion || !text) {
    el.textContent = text;
    el.classList.remove('typing');
    return;
  }
  const pauseChars = ['.', ',', '=', ':', ';', '।'];
  el.textContent = '';
  el.classList.add('typing');
  let i = 0;
  const step = () => {
    if (!document.body.contains(el)) {
      stopPaperWbTyping();
      return;
    }
    if (i >= text.length) {
      el.classList.remove('typing');
      paperWbTypeTimer = null;
      return;
    }
    const ch = text[i++];
    el.textContent += ch;
    paperWbTypeTimer = setTimeout(step, pauseChars.includes(ch) ? spd.pause : spd.char);
  };
  step();
}

function buildPaperWhiteboardModel(item, ansText, subId) {
  const coach = item && (item.stepCoach || (item.choiceA && item.choiceA.stepCoach));
  const hint = typeof synthesizeHintForItem === 'function' ? synthesizeHintForItem(item || {}, subId, item && item.ch) : '';
  const isDevanagari = subId === 'HINDI' || subId === 'SANSKRIT';

  if (coach && Array.isArray(coach.steps) && coach.steps.length > 0) {
    return {
      isDevanagari,
      given: coach.given || '',
      goal: coach.goal || '',
      formula: coach.formula || '',
      tip: hint,
      trap: coach.trap || '',
      steps: coach.steps.map(st => ({
        text: String(st.math || st.text || '').trim(),
        why: st.why || '',
        check: st.check || null
      }))
    };
  }

  const raw = String(ansText || (item && item.ans) || '').trim();
  let lines = [];
  if (raw) {
    const byLine = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (byLine.length >= 2) {
      lines = byLine;
    } else {
      const sentenceSplit = raw.split(/(?<=[.!?।])\s+(?=[A-Z0-9(•\-]|Option|Step|Therefore|Thus|Hence|Answer)/i)
        .map(s => s.trim())
        .filter(Boolean);
      lines = sentenceSplit.length >= 2 ? sentenceSplit : [raw];
    }
  }
  if (lines.length === 0) {
    lines = ['Refer to the chapter concept and write your answer in clear, labelled points.'];
  }

  // Merge tiny heading-only lines like "Option (I):" with the next line so each step is meaningful
  const merged = [];
  for (let i = 0; i < lines.length; i++) {
    const cur = lines[i];
    if (/^(Option\s*\(?[A-I0-9]+\)?|OR Option\s*\(?[A-I0-9]+\)?|Answer|Solution):?$/i.test(cur) && i + 1 < lines.length) {
      merged.push(`${cur.replace(/:$/, '')}: ${lines[i + 1]}`);
      i++;
    } else {
      merged.push(cur);
    }
  }

  const steps = merged.slice(0, 10).map((txt, idx) => {
    const isLast = idx === Math.min(merged.length, 10) - 1;
    return {
      text: txt.replace(/^[•\-]\s*/, ''),
      why: isLast && merged.length > 1
        ? 'Wrap up clearly with units or the exact key term asked in the question.'
        : (idx === 0 && hint ? '' : ''),
      check: null,
      isFinal: isLast && merged.length > 1
    };
  });

  return {
    isDevanagari,
    given: '',
    goal: '',
    formula: '',
    tip: hint,
    trap: '',
    steps
  };
}

function renderPaperWbAaPopover() {
  if (!annualPaperState.wbAaOpen) return '';
  const prefs = loadPaperWbPrefs();
  return `
    <div class="paper-wb-aa-popover" onclick="event.stopPropagation()">
      <div class="paper-wb-aa-label">Handwriting Size</div>
      <div class="paper-wb-aa-group">
        ${['sm', 'md', 'lg', 'xl'].map(sz => `<button type="button" class="paper-wb-aa-opt paper-wb-size-btn ${prefs.size === sz ? 'active' : ''}" data-size="${sz}" onclick="setPaperWbSize('${sz}')">${sz.toUpperCase()}</button>`).join('')}
      </div>
      <div class="paper-wb-aa-label">Writing Speed</div>
      <div class="paper-wb-aa-group">
        ${[['slow', 'Slow'], ['normal', 'Norm'], ['fast', 'Fast'], ['instant', 'Off']].map(([k, lbl]) => `<button type="button" class="paper-wb-aa-opt paper-wb-speed-btn ${prefs.speed === k ? 'active' : ''}" data-speed="${k}" onclick="setPaperWbSpeed('${k}')">${lbl}</button>`).join('')}
      </div>
    </div>
  `;
}

function renderPaperWbBoardHtml(qKey, model, options = {}) {
  const { isModal = false } = options;
  const total = model.steps.length;
  const shown = Math.max(1, Math.min(total, annualPaperState.wbProgress[qKey] || 1));
  const typedKey = `${qKey}_${shown}`;
  const shouldAnimate = annualPaperState.wbTypedKey[qKey] !== typedKey;
  if (shouldAnimate) {
    annualPaperState.wbTypedKey[qKey] = typedKey;
  }

  const linesHtml = model.steps.slice(0, shown).map((st, idx) => {
    const isCurrent = idx === shown - 1;
    const chkKey = `${qKey}_${idx}`;
    const chkRes = annualPaperState.stepCoachChecks[chkKey];
    const safeId = `pwbLine_${isModal ? 'm_' : ''}${qKey}_${idx}`;
    return `
      <div class="paper-wb-line ${isCurrent ? 'current' : ''} ${st.isFinal ? 'final' : ''}">
        <span class="paper-wb-step-tag">Step ${idx + 1}</span>
        <div class="paper-wb-step-content">
          <div class="paper-wb-marker ${shouldAnimate && isCurrent ? 'js-wb-type-target' : ''}" id="${safeId}" data-fulltext="${escapeHtml(st.text)}">${shouldAnimate && isCurrent ? '' : escapeHtml(st.text)}</div>
          ${st.why ? `<div class="paper-wb-why">↳ ${escapeHtml(st.why)}</div>` : ''}
          ${st.check ? `
            <div class="step-coach-check" style="margin-top:6px;">
              <span>${escapeHtml(st.check.prompt)}</span>
              <input id="stepCheck_${qKey}_${idx}" type="text" class="step-check-input" value="${escapeHtml(chkRes ? chkRes.val : '')}" placeholder="?" />
              <button class="btn-coaching-pill solve" onclick="checkStepCoachInput('${qKey}', ${idx}, '${escapeJs(st.check.answer)}')">Check</button>
              ${chkRes ? `<span class="step-check-badge ${chkRes.ok ? 'ok' : 'warn'}">${chkRes.ok ? '✓ Right!' : `Try again (e.g. ${escapeHtml(st.check.answer)})`}</span>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="paper-wb-board ${model.isDevanagari ? 'script-devanagari' : ''}" data-wb-qkey="${qKey}">
      <div class="paper-wb-header">
        <div class="paper-wb-title">
          <span class="paper-wb-dot" aria-hidden="true"></span>
          <span>Whiteboard Solution</span>
          <span class="paper-wb-count">${shown} / ${total}</span>
        </div>
        <div class="paper-wb-tools">
          ${(typeof DevamPronounce !== 'undefined' && DevamPronounce.isLanguageSubject(annualPaperState.subjectId)) ? `
            <button type="button" class="paper-wb-mini-btn" onclick="DevamPronounce.speak((document.querySelector('[data-wb-qkey=&quot;${qKey}&quot;] .paper-wb-line.current .paper-wb-marker')||{}).textContent || '', { subjectId: '${annualPaperState.subjectId}' })" title="Listen to current step pronunciation">🔊 Listen</button>
          ` : ''}
          <button type="button" class="paper-wb-mini-btn" onclick="replayPaperWhiteboard('${qKey}')" title="Replay marker writing">↺ Replay</button>
          <div style="position:relative;">
            <button type="button" class="paper-wb-mini-btn" onclick="togglePaperWbAa()" title="Handwriting size and speed">Aa</button>
            ${renderPaperWbAaPopover()}
          </div>
          ${isModal ? '' : `<button type="button" class="paper-wb-mini-btn" onclick="togglePaperWhiteboard('${qKey}')" aria-label="Close whiteboard">✕</button>`}
        </div>
      </div>

      ${(model.given || model.goal || model.formula || model.tip) ? `
        <div class="paper-wb-guide">
          ${model.given ? `<span><strong>Given:</strong> ${escapeHtml(model.given)}</span>` : ''}
          ${model.goal ? `<span><strong>Find:</strong> ${escapeHtml(model.goal)}</span>` : ''}
          ${model.formula ? `<span class="paper-wb-formula"><strong>Rule:</strong> <code>${escapeHtml(model.formula)}</code></span>` : ''}
          ${(!model.given && !model.formula && model.tip) ? `<span class="paper-wb-tip"><strong>💡 Handhold:</strong> ${escapeHtml(model.tip)}</span>` : ''}
        </div>
      ` : ''}

      <div class="paper-wb-canvas">
        ${linesHtml}
      </div>

      <div class="paper-wb-footer">
        ${shown < total ? `
          <button type="button" class="paper-wb-next-btn" onclick="advancePaperWhiteboard('${qKey}', ${total})">
            Write Step ${shown + 1} / ${total} ›
          </button>
          <button type="button" class="paper-wb-mini-btn" onclick="showAllPaperWhiteboard('${qKey}', ${total})">
            Write All Steps
          </button>
        ` : `
          <span class="paper-wb-done">✓ Full answer written!</span>
          <button type="button" class="paper-wb-mini-btn" onclick="replayPaperWhiteboard('${qKey}')">↺ Watch Again</button>
        `}
      </div>
      ${shown >= total && model.trap ? `
        <div class="paper-wb-trap"><strong>⚠ Watch Out:</strong> ${escapeHtml(model.trap)}</div>
      ` : ''}
    </div>
  `;
}

function triggerPendingPaperWbTyping() {
  applyPaperWbPrefsToDom();
  const targets = document.querySelectorAll('.js-wb-type-target');
  if (!targets.length) return;
  const el = targets[targets.length - 1];
  const txt = el.getAttribute('data-fulltext') || '';
  el.classList.remove('js-wb-type-target');
  typeWritePaperWbEl(el, txt);
}

function togglePaperWhiteboard(qId) {
  if (annualPaperState.examTimerActive) {
    showToast('Whiteboard solutions are locked during Timed Exam Mode — submit to unlock.');
    return;
  }
  const willOpen = !annualPaperState.wbOpen[qId];
  annualPaperState.wbOpen[qId] = willOpen;
  if (willOpen) {
    annualPaperState.wbProgress[qId] = annualPaperState.wbProgress[qId] || 1;
    annualPaperState.wbTypedKey[qId] = '';
    annualPaperState.wbReviewedIds[qId] = true;
  } else {
    stopPaperWbTyping();
  }
  renderAnnualPaperStudio();
}

function advancePaperWhiteboard(qId, totalSteps) {
  if (annualPaperState.examTimerActive) return;
  const cur = annualPaperState.wbProgress[qId] || 1;
  annualPaperState.wbProgress[qId] = Math.min(totalSteps, cur + 1);
  annualPaperState.wbReviewedIds[qId] = true;
  if (annualPaperState.wbAnswerPaperOpen) renderPaperWhiteboardModal();
  else renderAnnualPaperStudio();
}

function showAllPaperWhiteboard(qId, totalSteps) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.wbProgress[qId] = totalSteps;
  annualPaperState.wbTypedKey[qId] = `${qId}_${totalSteps}`;
  annualPaperState.wbReviewedIds[qId] = true;
  stopPaperWbTyping();
  if (annualPaperState.wbAnswerPaperOpen) renderPaperWhiteboardModal();
  else renderAnnualPaperStudio();
}

function replayPaperWhiteboard(qId) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.wbProgress[qId] = 1;
  annualPaperState.wbTypedKey[qId] = '';
  if (annualPaperState.wbAnswerPaperOpen) renderPaperWhiteboardModal();
  else renderAnnualPaperStudio();
}

function getFlattenedPaperQuestions() {
  const p = annualPaperState.paper;
  if (!p) return [];
  const list = [];
  let qNum = 1;
  const push = (sec, qKey, item, ansText, marks, extraType) => {
    list.push({ qNum: qNum++, sec, qKey, item, ansText, marks, extraType: extraType || '' });
  };
  (p.secAMcq || []).forEach((it, i) => push('Sec A · MCQ', `mcq_${i}`, it, it.ans, 1, 'mcq'));
  (p.secAAr || []).forEach((it, i) => push('Sec A · A/R', `ar_${i}`, it, it.ans, 1, 'ar'));
  (p.secAFill || []).forEach((it, i) => push('Sec A · Fill', `fill_${i}`, it, it.ans, 1, 'fill'));
  (p.secB || []).forEach((it, i) => {
    const ans = (it.choiceA && it.choiceB) ? `Option (I):\n${it.choiceA.ans}\n\nOR Option (II):\n${it.choiceB.ans}` : it.ans;
    push('Sec B · 2M', `secb_${i}`, it, ans, 2);
  });
  (p.secC || []).forEach((it, i) => {
    const ans = (it.choiceA && it.choiceB) ? `Option (I):\n${it.choiceA.ans}\n\nOR Option (II):\n${it.choiceB.ans}` : it.ans;
    push('Sec C · 3M', `secc_${i}`, it, ans, 3);
  });
  (p.secD || []).forEach((it, i) => {
    const ans = (it.choiceA && it.choiceB) ? `Option (I):\n${it.choiceA.ans}\n\nOR Option (II):\n${it.choiceB.ans}` : it.ans;
    push('Sec D · 5M', `secd_${i}`, it, ans, 5);
  });
  (p.secE || []).forEach((it, i) => {
    const ans = (it.choiceA && it.choiceB) ? `Option (I):\n${it.choiceA.ans}\n\nOR Option (II):\n${it.choiceB.ans}` : it.ans;
    push('Sec E · Case', `sece_${i}`, it, ans, 4);
  });
  (p.secF || []).forEach((it, i) => push('Sec F · Map', `secf_${i}`, it, it.ans, 3));
  return list;
}

function openPaperWhiteboardModal(startIndex) {
  if (annualPaperState.examTimerActive) {
    showToast('Guided Answer Paper is locked during Timed Exam Mode — submit first to review.');
    return;
  }
  annualPaperState.wbAnswerPaperOpen = true;
  if (typeof startIndex === 'number') annualPaperState.wbPaperIndex = startIndex;
  annualPaperState.wbAaOpen = false;
  document.body.style.overflow = 'hidden';
  renderPaperWhiteboardModal();
}

function closePaperWhiteboardModal() {
  stopPaperWbTyping();
  annualPaperState.wbAnswerPaperOpen = false;
  annualPaperState.wbAaOpen = false;
  document.body.style.overflow = '';
  const el = document.getElementById('paperWhiteboardModal');
  if (el) el.remove();
}

function jumpPaperWbQuestion(idx) {
  const flat = getFlattenedPaperQuestions();
  if (!flat.length) return;
  annualPaperState.wbPaperIndex = Math.max(0, Math.min(flat.length - 1, idx));
  const entry = flat[annualPaperState.wbPaperIndex];
  annualPaperState.wbProgress[entry.qKey] = annualPaperState.wbProgress[entry.qKey] || 1;
  annualPaperState.wbTypedKey[entry.qKey] = '';
  annualPaperState.wbReviewedIds[entry.qKey] = true;
  renderPaperWhiteboardModal();
}

function renderPaperWhiteboardModal() {
  const flat = getFlattenedPaperQuestions();
  if (!flat.length) return;
  const subId = annualPaperState.subjectId || 'SCIENCE';
  const bp = getAnnualBlueprint(subId);
  const termCfg = getActiveTermConfig(bp, annualPaperState.termMode);
  const idx = Math.max(0, Math.min(flat.length - 1, annualPaperState.wbPaperIndex || 0));
  annualPaperState.wbPaperIndex = idx;
  const entry = flat[idx];
  const { qNum, sec, qKey, item, ansText, marks, extraType } = entry;
  annualPaperState.wbProgress[qKey] = annualPaperState.wbProgress[qKey] || 1;
  annualPaperState.wbReviewedIds[qKey] = true;

  const model = buildPaperWhiteboardModel(item, ansText, subId);
  const diagHtml = item && item.diagramType ? renderAnnualDiagramSvg(item.diagramType) : '';

  let qBodyHtml = '';
  if (extraType === 'ar') {
    qBodyHtml = `<strong>Assertion (A):</strong> ${escapeHtml(item.assertion || '')}<br><strong>Reason (R):</strong> ${escapeHtml(item.reason || '')}`;
  } else if (item && item.choiceA && item.choiceB) {
    qBodyHtml = `<strong>(I)</strong> ${escapeHtml(item.choiceA.q || '').replace(/\n/g, '<br>')}<div class="exam-or-divider">— OR —</div><strong>(II)</strong> ${escapeHtml(item.choiceB.q || '').replace(/\n/g, '<br>')}`;
  } else {
    qBodyHtml = escapeHtml((item && item.q) || '').replace(/\n/g, '<br>');
  }

  let modal = document.getElementById('paperWhiteboardModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'paperWhiteboardModal';
    modal.className = 'paper-wb-modal-overlay';
    document.body.appendChild(modal);
  }

  const reviewedCount = flat.filter(f => annualPaperState.wbReviewedIds[f.qKey]).length;
  const shown = Math.max(1, Math.min(model.steps.length, annualPaperState.wbProgress[qKey] || 1));

  modal.innerHTML = `
    <div class="paper-wb-modal-shell" role="dialog" aria-modal="true" aria-label="Guided Whiteboard Answer Paper">
      <header class="paper-wb-modal-header">
        <button type="button" class="paper-wb-mini-btn" onclick="closePaperWhiteboardModal()">← Paper</button>
        <div class="paper-wb-modal-meta">
          <strong>${escapeHtml((bp && bp.subject) || subId)} · ${escapeHtml(termCfg.label)} Answer Paper</strong>
          <span>${escapeHtml(sec)} · ${marks}M · Reviewed ${reviewedCount}/${flat.length}</span>
        </div>
        <button type="button" class="paper-wb-mini-btn" onclick="closePaperWhiteboardModal()" aria-label="Close Answer Paper">✕</button>
      </header>

      <nav class="paper-wb-q-strip" aria-label="Questions">
        ${flat.map((f, i) => `<button type="button" class="paper-wb-q-pill ${i === idx ? 'active' : ''} ${annualPaperState.wbReviewedIds[f.qKey] ? 'seen' : ''}" onclick="jumpPaperWbQuestion(${i})">Q${f.qNum}</button>`).join('')}
      </nav>

      <div class="paper-wb-modal-scroll">
        <section class="paper-wb-q-card">
          <div class="paper-wb-q-head">
            <span class="paper-wb-q-badge">Q${qNum} · ${escapeHtml(sec)} · ${marks} Mark${marks > 1 ? 's' : ''}</span>
            <button type="button" class="exam-ch-tag clickable" onclick="closePaperWhiteboardModal(); openChapterPdfFromPaper('${subId}', ${item.ch || 1})">📖 Ch ${item.ch || 1}</button>
          </div>
          ${diagHtml}
          <div class="paper-wb-q-text">${qBodyHtml}</div>
          ${extraType === 'mcq' && Array.isArray(item.options) ? `
            <div class="paper-wb-mcq-opts">
              ${item.options.map((opt, oi) => `<span class="paper-wb-mcq-chip ${shown >= model.steps.length && oi === item.correct ? 'correct' : ''}">${escapeHtml(opt)}</span>`).join('')}
            </div>
          ` : ''}
        </section>

        ${renderPaperWbBoardHtml(qKey, model, { isModal: true })}
      </div>

      <footer class="paper-wb-modal-dock">
        <button type="button" class="paper-wb-mini-btn" ${idx <= 0 ? 'disabled' : ''} onclick="jumpPaperWbQuestion(${idx - 1})">‹ Prev Q</button>
        ${shown < model.steps.length ? `
          <button type="button" class="paper-wb-next-btn" style="flex:1;" onclick="advancePaperWhiteboard('${qKey}', ${model.steps.length})">Write Step ${shown + 1}/${model.steps.length} ›</button>
        ` : `
          <button type="button" class="paper-wb-next-btn" style="flex:1;" ${idx >= flat.length - 1 ? 'onclick="closePaperWhiteboardModal()"' : `onclick="jumpPaperWbQuestion(${idx + 1})"`}>${idx >= flat.length - 1 ? 'Finish Answer Paper ✓' : `Next Question (Q${flat[idx + 1].qNum}) ›`}</button>
        `}
        <button type="button" class="paper-wb-mini-btn" ${idx >= flat.length - 1 ? 'disabled' : ''} onclick="jumpPaperWbQuestion(${idx + 1})">Next Q ›</button>
      </footer>
    </div>
  `;

  const activePill = modal.querySelector('.paper-wb-q-pill.active');
  if (activePill && activePill.scrollIntoView) {
    setTimeout(() => activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }), 0);
  }
  triggerPendingPaperWbTyping();
}

document.addEventListener('keydown', (e) => {
  if (!annualPaperState.wbAnswerPaperOpen) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key === 'Escape') {
    closePaperWhiteboardModal();
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    jumpPaperWbQuestion((annualPaperState.wbPaperIndex || 0) + 1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    jumpPaperWbQuestion((annualPaperState.wbPaperIndex || 0) - 1);
  }
});

function advanceStepCoach(qId, totalSteps) {
  if (annualPaperState.examTimerActive) return;
  const cur = annualPaperState.stepCoachProgress[qId] || 1;
  annualPaperState.stepCoachProgress[qId] = Math.min(totalSteps, cur + 1);
  renderAnnualPaperStudio();
}

function showAllStepCoach(qId, totalSteps) {
  if (annualPaperState.examTimerActive) return;
  annualPaperState.stepCoachProgress[qId] = totalSteps;
  renderAnnualPaperStudio();
}

function checkStepCoachInput(qId, stepIdx, expectedAns) {
  const inp = document.getElementById(`stepCheck_${qId}_${stepIdx}`);
  if (!inp) return;
  const val = inp.value.trim().toLowerCase().replace(/\s+/g, '');
  const exp = String(expectedAns || '').trim().toLowerCase().replace(/\s+/g, '');
  const ok = Boolean(val) && (val === exp || val.includes(exp));
  annualPaperState.stepCoachChecks[`${qId}_${stepIdx}`] = { val: inp.value, ok };
  renderAnnualPaperStudio();
}

function toggleAnnualSolvePad(qId) {
  annualPaperState.solveOpenIds[qId] = !annualPaperState.solveOpenIds[qId];
  renderAnnualPaperStudio();
}

function onAnnualDraftInput(qId, val) {
  annualPaperState.userDrafts[qId] = val;
}

function extractKeyTermsFromAnswer(ansText, explicitKeywords) {
  if (Array.isArray(explicitKeywords) && explicitKeywords.length > 0) {
    return explicitKeywords.map(k => String(k).trim()).filter(Boolean);
  }
  const stop = new Set(['the','and','for','that','with','from','this','are','was','were','have','has','had','not','but','can','will','into','both','each','more','than','only','also','when','where','which','while','option','mark','marks','step','answer','since','because','therefore','between','using']);
  const nums = (ansText.match(/\b\d+(?:\.\d+)?\b/g) || []).filter(n => n !== '1' && n !== '2' && n !== '0');
  const words = (ansText.match(/[A-Za-z]{5,}/g) || [])
    .map(w => w.toLowerCase())
    .filter(w => !stop.has(w));
  return [...new Set([...nums.slice(0, 3), ...words.slice(0, 5)])].slice(0, 6);
}

function checkSubjectiveDraft(qId, expectedAns, explicitKeywords) {
  const raw = (annualPaperState.userDrafts[qId] || '').trim();
  if (!raw) {
    showToast('Write a short answer or key steps first to check your work.');
    return;
  }
  const lower = raw.toLowerCase();
  const keys = extractKeyTermsFromAnswer(expectedAns, explicitKeywords);
  const matched = keys.filter(k => lower.includes(k.toLowerCase()));
  const missed = keys.filter(k => !lower.includes(k.toLowerCase()));
  annualPaperState.checkResults[qId] = {
    matched,
    missed,
    total: keys.length
  };
  renderAnnualPaperStudio();
}

function synthesizeHintForItem(item, subjectId, chNum) {
  if (item.hint) return item.hint;
  if (item.choiceA && item.choiceA.hint) return item.choiceA.hint;
  const sub = SUBJECTS.find(s => s.id === subjectId);
  const chTitle = sub && sub.chapters[chNum - 1] ? sub.chapters[chNum - 1] : `Chapter ${chNum}`;
  const rawAns = item.ans || (item.choiceA ? item.choiceA.ans : '');
  const terms = extractKeyTermsFromAnswer(rawAns, item.keywords);
  if (terms.length > 0) {
    return `Recall ${chTitle} (Ch ${chNum}) — structure your answer around key terms/values such as: ${terms.slice(0, 3).join(', ')}.`;
  }
  return `Review the core principle in ${chTitle} (Chapter ${chNum}) before writing your step-by-step answer.`;
}

function openChapterPdfFromPaper(subjectId, chNum) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return;
  const chTitle = sub.chapters[chNum - 1] || `Chapter ${chNum}`;
  openReader(sub.filePattern(chNum), `${sub.name} — Chapter ${chNum}: ${chTitle}`, sub.code, {
    preferSplit: true,
    subjectId: sub.id,
    chapterNum: chNum
  });
  showToast(`Opened Ch ${chNum} in Side-by-Side Split View — solve on the right while reading!`);
}

function answerAnnualMcq(qKey, optIdx) {
  annualPaperState.mcqPicks[qKey] = optIdx;
  renderAnnualPaperStudio();
}

function renderAnnualDiagramSvg(type) {
  if (type === 'india_map_skill') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 500 280" width="100%" style="max-width:480px; display:block; margin:0 auto;">
          <rect x="8" y="8" width="484" height="264" rx="10" fill="rgba(56,189,248,0.06)" stroke="currentColor" stroke-width="1.4"/>
          <text x="250" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">OUTLINE MAP OF INDIA — MAP SKILL (Q27)</text>
          <!-- Stylized Schematic Outline of India -->
          <path d="M195,42 L235,44 L245,68 L275,92 L325,102 L365,88 L385,105 L355,135 L315,138 L295,165 L255,210 L232,254 L212,248 L195,195 L175,155 L142,148 L132,126 L162,112 L168,82 Z" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.8"/>
          <!-- 82°30'E Standard Meridian dashed line -->
          <line x1="258" y1="45" x2="258" y2="255" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3" opacity="0.55"/>
          <text x="264" y="58" font-size="9.5" fill="currentColor" opacity="0.75">82°30' E (IST)</text>
          <!-- Marker (A): Indus-Sarasvati / Punjab-Haryana region -->
          <circle cx="182" cy="86" r="6" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="182" y1="86" x2="108" y2="74" stroke="#ef4444" stroke-width="1.4"/>
          <rect x="26" y="60" width="82" height="24" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.2"/>
          <text x="67" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Site (A)</text>
          <!-- Marker (B): West Coast / Arabian Sea / Lothal -->
          <circle cx="135" cy="185" r="6" fill="#3b82f6" stroke="#ffffff" stroke-width="1.5"/>
          <rect x="30" y="173" width="94" height="24" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.2"/>
          <text x="77" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Region (B)</text>
          <!-- Marker (C): Gujarat Rann of Kutch / East Coast -->
          <circle cx="152" cy="134" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="152" y1="134" x2="108" y2="128" stroke="#f59e0b" stroke-width="1.4"/>
          <rect x="26" y="116" width="82" height="24" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2"/>
          <text x="67" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Place (C)</text>
          <!-- Compass Rose -->
          <g transform="translate(440, 62)">
            <circle cx="0" cy="0" r="18" fill="none" stroke="currentColor" stroke-width="1.2"/>
            <polygon points="0,-15 -4,0 4,0" fill="currentColor"/>
            <text x="0" y="-20" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">N</text>
          </g>
          <text x="365" y="205" text-anchor="middle" font-size="10.5" font-style="italic" fill="currentColor" opacity="0.75">Bay of Bengal</text>
          <text x="112" y="232" text-anchor="middle" font-size="10.5" font-style="italic" fill="currentColor" opacity="0.75">Arabian Sea</text>
        </svg>
      </div>`;
  }
  if (type === 'supercells_row') {
    const cells = [240, 315, 198, 412, 390, 501, 480];
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 500 54" width="100%" style="max-width:480px; display:block; margin:0 auto;">
          ${cells.map((v, i) => `
            <rect x="${12 + i * 68}" y="8" width="64" height="38" rx="4" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.4"/>
            <text x="${44 + i * 68}" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${v}</text>
          `).join('')}
        </svg>
      </div>`;
  }
  if (type === 'l_shape_area') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 420 130" width="100%" style="max-width:420px; display:block; margin:0 auto;">
          <rect x="40" y="15" width="180" height="45" fill="rgba(59,130,246,0.12)" stroke="currentColor" stroke-width="1.5"/>
          <text x="130" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Rectangle A (12 m × 4 m)</text>
          <rect x="40" y="60" width="120" height="55" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
          <text x="100" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Rect B (8 m × 5 m)</text>
        </svg>
      </div>`;
  }
  if (type === 'clock_angles') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 380 120" width="100%" style="max-width:380px; display:block; margin:0 auto;">
          <circle cx="110" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <line x1="110" y1="60" x2="110" y2="24" stroke="currentColor" stroke-width="2"/>
          <line x1="110" y1="60" x2="138" y2="44" stroke="#ef4444" stroke-width="2.5"/>
          <text x="110" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">2:00 PM</text>

          <circle cx="270" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <line x1="270" y1="60" x2="270" y2="24" stroke="currentColor" stroke-width="2"/>
          <line x1="270" y1="60" x2="286" y2="88" stroke="#ef4444" stroke-width="2.5"/>
          <text x="270" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">5:00 PM</text>
        </svg>
      </div>`;
  }
  if (type === 'books_bargraph') {
    const bars = [['Anu', 6], ['Riya', 8], ['Mohit', 4], ['Sameer', 10], ['Kavya', 7]];
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 460 140" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <line x1="50" y1="15" x2="50" y2="115" stroke="currentColor" stroke-width="1.5"/>
          <line x1="50" y1="115" x2="420" y2="115" stroke="currentColor" stroke-width="1.5"/>
          ${bars.map(([name, val], i) => {
            const h = val * 9;
            const x = 75 + i * 68;
            const y = 115 - h;
            return `
              <rect x="${x}" y="${y}" width="36" height="${h}" rx="3" fill="rgba(59,130,246,0.35)" stroke="currentColor" stroke-width="1.2"/>
              <text x="${x + 18}" y="${y - 4}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${val}</text>
              <text x="${x + 18}" y="130" text-anchor="middle" font-size="11" fill="currentColor">${name}</text>
            `;
          }).join('')}
        </svg>
      </div>`;
  }
  if (type === 'seeds_venation') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 148" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="8" y="8" width="240" height="132" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <text x="128" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Fig. A — Opened Gram Seed</text>
          <ellipse cx="98" cy="70" rx="34" ry="22" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.5"/>
          <ellipse cx="158" cy="70" rx="34" ry="22" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.5"/>
          <path d="M128 50 C128 38, 136 38, 134 50 L128 92" fill="none" stroke="currentColor" stroke-width="2"/>
          <text x="128" y="122" text-anchor="middle" font-size="11" fill="currentColor">Two Cotyledons + Embryo Axis</text>

          <rect x="270" y="8" width="240" height="132" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <text x="390" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Fig. B — Maize Seed (L.S.)</text>
          <path d="M336 40 L444 40 L428 100 L352 100 Z" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.5"/>
          <line x1="344" y1="68" x2="436" y2="68" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
          <text x="390" y="58" text-anchor="middle" font-size="10.5" fill="currentColor">Endosperm</text>
          <text x="390" y="88" text-anchor="middle" font-size="10.5" fill="currentColor">Embryo</text>
          <text x="390" y="122" text-anchor="middle" font-size="11" fill="currentColor">Single Cotyledon (Scutellum)</text>
        </svg>
      </div>`;
  }
  if (type === 'motion_balls') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 130" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="10" y="10" width="500" height="110" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <line x1="120" y1="10" x2="120" y2="120" stroke="currentColor" stroke-width="1.2"/>
          <line x1="10" y1="65" x2="510" y2="65" stroke="currentColor" stroke-width="1.2"/>
          <text x="65" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">10:00 AM</text>
          <text x="65" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">10:15 AM</text>
          <!-- Track 1 -->
          <line x1="150" y1="44" x2="475" y2="44" stroke="currentColor" stroke-width="1.5"/>
          <text x="150" y="58" font-size="10" fill="currentColor">X (0 m)</text>
          <text x="465" y="58" font-size="10" fill="currentColor">Z (20 m)</text>
          <circle cx="210" cy="34" r="10" fill="rgba(59,130,246,0.2)" stroke="currentColor" stroke-width="1.5"/>
          <text x="210" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">P</text>
          <circle cx="290" cy="34" r="10" fill="rgba(16,185,129,0.2)" stroke="currentColor" stroke-width="1.5"/>
          <text x="290" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Q</text>
          <!-- Track 2 -->
          <line x1="150" y1="98" x2="475" y2="98" stroke="currentColor" stroke-width="1.5"/>
          <text x="150" y="112" font-size="10" fill="currentColor">X (0 m)</text>
          <text x="465" y="112" font-size="10" fill="currentColor">Z (20 m)</text>
          <circle cx="210" cy="88" r="10" fill="rgba(59,130,246,0.2)" stroke="currentColor" stroke-width="1.5"/>
          <text x="210" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">P</text>
          <circle cx="435" cy="88" r="10" fill="rgba(16,185,129,0.2)" stroke="currentColor" stroke-width="1.5"/>
          <text x="435" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Q</text>
        </svg>
      </div>`;
  }
  if (type === 'thermometer_scale') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 105" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="20" y="18" width="480" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <rect x="35" y="38" width="375" height="10" rx="4" fill="rgba(239,68,68,0.45)"/>
          ${Array.from({ length: 41 }, (_, i) => {
            const x = 70 + i * 10;
            const isMajor = i % 10 === 0;
            const isMid = i % 5 === 0;
            const h = isMajor ? 22 : (isMid ? 16 : 10);
            const val = -10 + i;
            return `
              <line x1="${x}" y1="18" x2="${x}" y2="${18 + h}" stroke="currentColor" stroke-width="${isMajor ? 1.8 : 1}"/>
              ${isMajor ? `<text x="${x}" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${val}°C</text>` : ''}
            `;
          }).join('')}
          <line x1="410" y1="4" x2="410" y2="16" stroke="#ef4444" stroke-width="2.2"/>
          <polygon points="405,12 415,12 410,18" fill="#ef4444"/>
          <text x="410" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">↑ Reading at 4th division past 20 °C</text>
        </svg>
      </div>`;
  }
  if (type === 'frog_lifecycle') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 110" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="14" y="24" width="100" height="58" rx="10" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.3"/>
          <text x="64" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Stage 1</text>
          <text x="64" y="68" text-anchor="middle" font-size="10.5" fill="currentColor">Eggs (Spawn)</text>
          <text x="126" y="56" text-anchor="middle" font-size="16" fill="currentColor">→</text>

          <rect x="142" y="24" width="104" height="58" rx="10" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.3"/>
          <text x="194" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Stage 2</text>
          <text x="194" y="68" text-anchor="middle" font-size="10.5" fill="currentColor">Tadpole (Gills)</text>
          <text x="258" y="56" text-anchor="middle" font-size="16" fill="currentColor">→</text>

          <rect x="274" y="24" width="104" height="58" rx="10" fill="rgba(56,189,248,0.1)" stroke="currentColor" stroke-width="1.3"/>
          <text x="326" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Stage 3</text>
          <text x="326" y="68" text-anchor="middle" font-size="10.5" fill="currentColor">Froglet (Legs)</text>
          <text x="390" y="56" text-anchor="middle" font-size="16" fill="currentColor">→</text>

          <rect x="406" y="24" width="100" height="58" rx="10" fill="rgba(16,185,129,0.14)" stroke="currentColor" stroke-width="1.3"/>
          <text x="456" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Stage 4</text>
          <text x="456" y="68" text-anchor="middle" font-size="10.5" fill="currentColor">Adult Frog</text>
        </svg>
      </div>`;
  }
  if (type === 'saptarishi_polestar') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 125" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="10" y="8" width="500" height="108" rx="10" fill="rgba(15,23,42,0.35)" stroke="currentColor" stroke-width="1.3"/>
          <polyline points="60,82 110,68 155,74 205,64 215,95 275,92 280,58 205,64" fill="none" stroke="currentColor" stroke-width="1.4"/>
          ${[[60,82],[110,68],[155,74],[205,64],[215,95],[275,92],[280,58]].map(([cx,cy]) => `<circle cx="${cx}" cy="${cy}" r="4" fill="#38bdf8"/>`).join('')}
          <line x1="275" y1="92" x2="430" y2="28" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5,4"/>
          <circle cx="430" cy="28" r="6.5" fill="#f59e0b"/>
          <text x="165" y="42" font-size="11.5" font-weight="700" fill="currentColor">Saptarishi (Ursa Major)</text>
          <text x="430" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#f59e0b">★ Star X (North)</text>
        </svg>
      </div>`;
  }
  if (type === 'magnet_poles') {
    return `
      <div class="paper-diagram-box">
        <svg viewBox="0 0 520 110" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <line x1="175" y1="8" x2="175" y2="44" stroke="currentColor" stroke-width="1.5"/>
          <rect x="105" y="44" width="140" height="32" rx="5" fill="rgba(59,130,246,0.15)" stroke="currentColor" stroke-width="1.5"/>
          <text x="125" y="65" font-size="12" font-weight="700" fill="currentColor">Y</text>
          <text x="175" y="65" text-anchor="middle" font-size="11" fill="currentColor">Magnet 2</text>
          <text x="225" y="65" font-size="12" font-weight="700" fill="currentColor">X</text>
          <text x="275" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#ef4444">⇄ Repels</text>
          <rect x="310" y="44" width="140" height="32" rx="5" fill="rgba(239,68,68,0.15)" stroke="currentColor" stroke-width="1.5"/>
          <text x="330" y="65" font-size="12" font-weight="700" fill="#ef4444">N</text>
          <text x="380" y="65" text-anchor="middle" font-size="11" fill="currentColor">Magnet 1</text>
          <text x="430" y="65" font-size="12" font-weight="700" fill="currentColor">S</text>
        </svg>
      </div>`;
  }
  return '';
}

function renderAnnualPaperStudio() {
  const wrap = document.getElementById('annualPaperStudioWrap');
  const subId = annualPaperState.subjectId || 'SCIENCE';
  const bp = getAnnualBlueprint(subId);
  if (!wrap) return;

  const btnSci = document.getElementById('paperTabBtnScience');
  const btnMath = document.getElementById('paperTabBtnMath');
  const btnSsc = document.getElementById('paperTabBtnSsc');
  const btnHindi = document.getElementById('paperTabBtnHindi');
  const btnEng = document.getElementById('paperTabBtnEnglish');
  const btnSan = document.getElementById('paperTabBtnSanskrit');
  if (btnSci) btnSci.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'SCIENCE');
  if (btnMath) btnMath.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'MATH');
  if (btnSsc) btnSsc.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'SSC');
  if (btnHindi) btnHindi.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'HINDI');
  if (btnEng) btnEng.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'ENGLISH');
  if (btnSan) btnSan.classList.toggle('active', annualPaperState.view === 'annual' && subId === 'SANSKRIT');

  if (!bp) {
    const subObj = SUBJECTS.find(s => s.id === subId);
    const subName = subObj ? subObj.name : subId;
    const samplePdf = subObj && subObj.samplePaper ? subObj.samplePaper : null;
    const syllabusPdf = subObj && subObj.syllabus ? subObj.syllabus : null;
    wrap.innerHTML = `
      <div style="max-width:620px;margin:28px auto;padding:32px 24px;text-align:center;border-radius:18px;border:1px solid var(--border-subtle);background:var(--bg-surface);">
        <div style="font-size:30px;margin-bottom:8px;">📝</div>
        <h2 style="margin:0 0 8px;font-size:20px;color:var(--text-primary);">${escapeHtml(subName)} Interactive Mock Paper Studio Coming Soon</h2>
        <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.5;margin:0 auto 20px;">
          The automated 25M / 60M generator for ${escapeHtml(subName)} is being authored. Meanwhile, you can practice with the official Bloom Public School Sample Paper PDF, syllabus, and timed term quizzes below.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${samplePdf ? `<button class="ive-btn-primary-pill" style="padding:9px 18px;font-size:13px;" onclick="openReader('${escapeJs(samplePdf)}', '${escapeJs(subName)} Official Sample Paper', 'PAPER', { subjectId: '${subId}' })">📄 Open School Sample Paper PDF</button>` : ''}
          <button class="btn-suave primary" onclick="startQuiz('${subId}', 'PA2')">⚡ Start ${escapeHtml(subName)} PA-2 Quiz ›</button>
          <button class="btn-suave" onclick="startQuiz('${subId}', 'ANNUAL')">⚡ Annual Quiz</button>
          ${syllabusPdf ? `<button class="btn-suave" onclick="openReader('${escapeJs(syllabusPdf)}', '${escapeJs(subName)} Syllabus', 'SYLLABUS', { subjectId: '${subId}' })">📋 Syllabus PDF</button>` : ''}
        </div>
      </div>
    `;
    return;
  }

  if (!annualPaperState.paper) {
    annualPaperState.paper = buildAnnualPaper(subId, annualPaperState.setMode);
  }
  const p = annualPaperState.paper;
  const subObj = SUBJECTS.find(s => s.id === subId);
  const syllabusPath = subObj && subObj.syllabus ? subObj.syllabus : 'CURRICULUM/SYLLABUS/Science_Curiosity_Syllabus.pdf';
  const isExamActive = Boolean(annualPaperState.examTimerActive);

  // Compute Section A interactive score
  const totalSecA = p.secAMcq.length + p.secAAr.length;
  let answeredCount = 0;
  let correctCount = 0;
  p.secAMcq.forEach((item, idx) => {
    const pick = annualPaperState.mcqPicks[`mcq_${idx}`];
    if (pick !== undefined) {
      answeredCount++;
      if (pick === item.correct) correctCount++;
    }
  });
  p.secAAr.forEach((item, idx) => {
    const pick = annualPaperState.mcqPicks[`ar_${idx}`];
    if (pick !== undefined) {
      answeredCount++;
      if (pick === item.correct) correctCount++;
    }
  });

  const arStandardOptions = [
    'A. Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).',
    'B. Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).',
    'C. Assertion (A) is true, but Reason (R) is false.',
    'D. Assertion (A) is false, but Reason (R) is true.'
  ];

  // Interactive Coaching Bar per question (Hint + Solve & Auto-Check + Marking Scheme)
  const renderCoachingBlock = (qKey, item, ansText, allowSolvePad = false) => {
    const ansOpen = !isExamActive && (annualPaperState.showAllAnswers || Boolean(annualPaperState.revealedIds[qKey]));
    const hintOpen = !isExamActive && Boolean(annualPaperState.hintIds[qKey]);
    const coachData = item.stepCoach || (item.choiceA && item.choiceA.stepCoach) || null;
    const coachOpen = !isExamActive && Boolean(coachData) && Boolean(annualPaperState.stepCoachOpen[qKey]);
    const wbOpen = !isExamActive && Boolean(annualPaperState.wbOpen[qKey]);
    const wbModel = wbOpen ? buildPaperWhiteboardModel(item, ansText, subId) : null;
    const coachShownCount = coachData ? Math.min(coachData.steps.length, annualPaperState.stepCoachProgress[qKey] || 1) : 0;
    const solveOpen = isExamActive ? allowSolvePad : Boolean(annualPaperState.solveOpenIds[qKey]);
    const hintText = synthesizeHintForItem(item, subId, item.ch);
    const draftVal = annualPaperState.userDrafts[qKey] || '';
    const checkRes = annualPaperState.checkResults[qKey];
    const keywordsJson = escapeJs(JSON.stringify(item.keywords || []));

    return `
      <div class="paper-ans-control">
        ${isExamActive ? '' : `
          <div class="coaching-action-strip">
            <button class="btn-coaching-pill hint" onclick="toggleAnnualHint('${qKey}')">
              💡 ${hintOpen ? 'Hide Hint' : 'Hint'}
            </button>
            <button class="btn-coaching-pill wb ${wbOpen ? 'active' : ''}" onclick="togglePaperWhiteboard('${qKey}')">
              🪄 ${wbOpen ? 'Hide Whiteboard' : 'Whiteboard Solution'}
            </button>
            ${allowSolvePad ? `
              <button class="btn-coaching-pill solve" onclick="toggleAnnualSolvePad('${qKey}')">
                ✍️ ${solveOpen ? 'Hide Scratchpad' : 'Solve & Auto-Check'}
              </button>
            ` : ''}
            <button class="btn-coaching-pill scheme" onclick="toggleSingleAnnualAnswer('${qKey}')">
              ${ansOpen ? '▾ Hide Key' : '▸ Full Key'}
            </button>
          </div>
        `}

        ${hintOpen ? `<div class="paper-hint-box"><strong>💡 Socratic Hint:</strong> ${escapeHtml(hintText)}</div>` : ''}
        ${wbOpen && wbModel ? renderPaperWbBoardHtml(qKey, wbModel) : ''}

        ${coachOpen && coachData ? `
          <div class="step-coach-drawer">
            <div class="step-coach-layer1">
              ${coachData.given ? `<div><strong>Given:</strong> ${escapeHtml(coachData.given)}</div>` : ''}
              ${coachData.goal ? `<div><strong>To Find:</strong> ${escapeHtml(coachData.goal)}</div>` : ''}
              ${coachData.formula ? `<div class="step-coach-formula"><strong>Key Formula / Rule:</strong> <code>${escapeHtml(coachData.formula)}</code></div>` : ''}
            </div>
            <div class="step-coach-steps">
              ${coachData.steps.slice(0, coachShownCount).map((st, si) => {
                const chkKey = `${qKey}_${si}`;
                const chkRes = annualPaperState.stepCoachChecks[chkKey];
                return `
                  <div class="step-coach-row">
                    <div class="step-coach-num">Step ${si + 1}</div>
                    <div class="step-coach-body">
                      <div class="step-coach-math">${escapeHtml(st.math)}</div>
                      ${st.why ? `<div class="step-coach-why">Why: ${escapeHtml(st.why)}</div>` : ''}
                      ${st.check ? `
                        <div class="step-coach-check">
                          <span>${escapeHtml(st.check.prompt)}</span>
                          <input id="stepCheck_${qKey}_${si}" type="text" class="step-check-input" value="${escapeHtml(chkRes ? chkRes.val : '')}" placeholder="?" />
                          <button class="btn-coaching-pill solve" onclick="checkStepCoachInput('${qKey}', ${si}, '${escapeJs(st.check.answer)}')">Check</button>
                          ${chkRes ? `<span class="step-check-badge ${chkRes.ok ? 'ok' : 'warn'}">${chkRes.ok ? '✓ Right!' : `Try again (e.g. ${escapeHtml(st.check.answer)})`}</span>` : ''}
                        </div>
                      ` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="step-coach-actions">
              ${coachShownCount < coachData.steps.length ? `
                <button class="btn-coaching-pill coach" onclick="advanceStepCoach('${qKey}', ${coachData.steps.length})">
                  Next Step (${coachShownCount}/${coachData.steps.length}) ›
                </button>
                <button class="btn-coaching-pill scheme" onclick="showAllStepCoach('${qKey}', ${coachData.steps.length})">
                  Show All Steps
                </button>
              ` : `
                <span class="step-coach-done">✓ All ${coachData.steps.length} steps revealed</span>
              `}
            </div>
            ${coachShownCount >= coachData.steps.length && coachData.trap ? `
              <div class="step-coach-trap"><strong>⚠ Common Mistake to Avoid:</strong> ${escapeHtml(coachData.trap)}</div>
            ` : ''}
          </div>
        ` : ''}

        ${solveOpen ? `
          <div class="paper-solve-box">
            <textarea class="paper-solve-input" rows="2" placeholder="${isExamActive ? 'Exam Mode: Write your answer or steps here (evaluated upon submission)...' : 'Write or Apple-Pencil Scribble your steps / key answer here...'}" oninput="onAnnualDraftInput('${qKey}', this.value)">${escapeHtml(draftVal)}</textarea>
            ${isExamActive ? '' : `
              <div class="paper-solve-footer">
                <button class="btn-card highlight" onclick="checkSubjectiveDraft('${qKey}', '${escapeJs(ansText)}', JSON.parse('${keywordsJson}'))">
                  ✓ Check Key Points
                </button>
                ${checkRes ? `
                  <span class="solve-feedback-chip ${checkRes.matched.length > 0 ? 'ok' : 'warn'}">
                    ${checkRes.earnedMarks !== undefined ? `<strong>[${checkRes.earnedMarks}/${checkRes.maxMarks}M]</strong> ` : ''}
                    ${checkRes.matched.length > 0 ? `✓ Matched key points: ${escapeHtml(checkRes.matched.join(', '))}` : 'Keep going — check the hint or include exact values/terms'}
                    ${checkRes.missed.length > 0 ? ` · Can also include: ${escapeHtml(checkRes.missed.slice(0, 3).join(', '))}` : ''}
                  </span>
                ` : ''}
              </div>
            `}
          </div>
        ` : ''}

        ${ansOpen ? `<div class="paper-marking-box"><strong>Official Marking Scheme:</strong>\n${escapeHtml(ansText)}</div>` : ''}
      </div>
    `;
  };

  const renderChBadge = (chNum, marks) => `
    <div class="exam-q-meta">
      <button class="exam-ch-tag clickable" onclick="openChapterPdfFromPaper('${subId}', ${chNum})" title="Dock NCERT Chapter ${chNum} PDF in Side-by-Side Split View">
        📖 Ch ${chNum}
      </button>
      <span class="exam-mark-badge">${marks}</span>
    </div>
  `;

  // Question numbering offsets
  const arStart = p.secAMcq.length + 1;
  const fillStart = arStart + p.secAAr.length;
  const secBStart = fillStart + (p.secAFill ? p.secAFill.length : 0);
  const secCStart = secBStart + p.secB.length;
  const secDStart = secCStart + p.secC.length;
  const secEStart = secDStart + p.secD.length;
  const secFStart = secEStart + p.secE.length;
  const hasSecF = Boolean(p.secF && p.secF.length);

  const secATotalMarks = (secBStart - 1);
  const secBTotalMarks = p.secB.length * 2;
  const secCTotalMarks = p.secC.length * 3;
  const secDTotalMarks = p.secD.length * 5;
  const secETotalMarks = p.secE.length * 4;
  const secFTotalMarks = hasSecF ? p.secF.length * 3 : 0;

  const schoolCrestSvg = `
    <svg class="school-crest-svg" width="54" height="54" viewBox="0 0 64 64">
      <polygon points="32,4 60,32 32,60 4,32" fill="none" stroke="#8b2635" stroke-width="3"/>
      <polygon points="32,12 42,22 32,32 22,22" fill="#8b2635"/>
      <polygon points="22,22 32,32 22,42 12,32" fill="#8b2635"/>
      <polygon points="42,22 52,32 42,42 32,32" fill="#8b2635"/>
      <polygon points="32,32 42,42 32,52 22,42" fill="#8b2635"/>
    </svg>
  `;

  // Live Exam Timer Bar OR Post-Exam Diagnostic Readiness Report
  const examSimulationBannerHtml = isExamActive ? `
    <div class="exam-live-timer-banner">
      <div class="exam-timer-left">
        <span class="exam-live-pulse"></span>
        <div>
          <div class="exam-timer-title">LIVE 2h 30m EXAM SIMULATION — ${escapeHtml(bp.subject)}</div>
          <div class="exam-timer-sub">Hints &amp; marking schemes are locked. Select MCQs and write answers in the scratchpads below.</div>
        </div>
      </div>
      <div class="exam-timer-right">
        <span class="exam-clock-pill" id="liveExamClockDisplay">${formatExamClock(annualPaperState.examRemainingSec)}</span>
        <button class="btn-suave" onclick="togglePauseExamSimulation()">
          ${annualPaperState.examPaused ? '▶ Resume' : '⏸ Pause'}
        </button>
        <button class="btn-suave primary" onclick="submitExamSimulation(false)">
          ✓ Submit &amp; Grade (60M)
        </button>
        <button class="btn-suave" onclick="cancelExamSimulation()">
          ✕ Exit
        </button>
      </div>
    </div>
  ` : '';

  const rep = annualPaperState.diagnosticReport;
  const diagnosticReportHtml = (!isExamActive && annualPaperState.examSubmitted && rep) ? `
    <div class="exam-diagnostic-card">
      <div class="diag-header-row">
        <div>
          <div class="diag-kicker">📊 ANNUAL EXAM READINESS REPORT · ${escapeHtml(bp.subject)}</div>
          <h3 class="diag-title">Estimated Score: <strong>${rep.totalEarned} / ${rep.totalMax} Marks</strong> (${Math.round((rep.totalEarned / rep.totalMax) * 100)}%)</h3>
          <div class="diag-meta">
            Section A (MCQs &amp; AR): <strong>${rep.objectiveEarned}/${rep.objectiveMax}M</strong> ·
            Subjective Keyword Evaluation: <strong>${rep.subjectiveEarned}/${rep.subjectiveMax}M</strong> ·
            Attempted: <strong>${rep.totalAttempted}/${rep.totalQuestionsCount} Qs</strong> ·
            Time Spent: <strong>${formatExamClock(rep.timeSpentSec)}</strong>
          </div>
        </div>
        <button class="btn-suave" onclick="annualPaperState.examSubmitted = false; renderAnnualPaperStudio();">Dismiss Report ✕</button>
      </div>
      <div class="diag-chapter-grid">
        ${rep.chapters.map(c => {
          const pct = c.max ? Math.round((c.earned / c.max) * 100) : 0;
          const statusCls = pct >= 75 ? 'strong' : (pct >= 45 ? 'moderate' : 'needs-focus');
          return `
            <div class="diag-ch-item ${statusCls}">
              <div class="diag-ch-top">
                <span class="diag-ch-name">Ch ${c.num}: ${escapeHtml(c.title)}</span>
                <span class="diag-ch-score">${c.earned}/${c.max}M (${pct}%)</span>
              </div>
              <div class="diag-ch-bar"><div class="diag-ch-fill" style="width:${pct}%"></div></div>
              <div class="diag-ch-actions">
                <span>${pct >= 75 ? '✓ Exam Ready' : (pct >= 45 ? '⚡ Good — Review Key Terms' : '🎯 Priority Revision')}</span>
                <button class="link-btn-minimal" onclick="openChapterPdfFromPaper('${subId}', ${c.num})">📖 Split-View Ch ${c.num} ›</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${rep.weakConcepts && rep.weakConcepts.length ? `
        <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border-subtle, rgba(255,255,255,0.1));">
          <div style="font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--accent-primary); margin-bottom:8px;">
            🎯 Concepts to Revise from This Paper (${rep.weakConcepts.length})
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${rep.weakConcepts.slice(0, 5).map(wc => {
              const sb = typeof findSandboxForConcept === 'function' ? findSandboxForConcept(wc.subjectId, wc.chapterNum, wc.conceptId) : null;
              return `
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:8px 10px; border-radius:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08);">
                  <div>
                    <div style="font-size:13px; font-weight:600; color:var(--text-primary);">${escapeHtml(wc.title)}</div>
                    <div style="font-size:11px; color:var(--text-tertiary);">Ch ${wc.chapterNum} · ${wc.earned}/${wc.max}M (${wc.pct}%)</div>
                  </div>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="btn-suave primary" style="font-size:11px; padding:4px 9px;" onclick="jumpToConceptRevise('${wc.subjectId}', ${wc.chapterNum}, '${escapeJs(wc.conceptId)}')">Revise Concept ›</button>
                    ${sb ? `<button class="btn-suave gemini-btn" style="font-size:11px; padding:4px 9px;" onclick="openReader('${escapeJs(sb.path)}', '${escapeJs(sb.title)}', 'INTERACTIVE', { subjectId: '${wc.subjectId}', chapterNum: ${wc.chapterNum} })">🧪 Sandbox ›</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  ` : '';

  const termCfg = getActiveTermConfig(bp, annualPaperState.termMode);
  const termChaptersSet = new Set(termCfg.chapters || []);
  const termChapters = bp.assessedChapters.filter(c => termChaptersSet.has(c.num));
  const totalPaperQs = p.secAMcq.length + p.secAAr.length + (p.secAFill ? p.secAFill.length : 0) + p.secB.length + p.secC.length + p.secD.length + p.secE.length + (p.secF ? p.secF.length : 0);
  const examDurationShort = termCfg.durationSec === 10800 ? '3h 00m' : (termCfg.maxMarks === 25 ? '1h 00m' : '2h 30m');
  const dateInfo = getSubjectExamDateInfo(subId, annualPaperState.termMode);

  wrap.innerHTML = `
    <!-- Top Studio Control Bar (Single-Row Compact + Collapsible Tools) -->
    <div class="annual-studio-toolbar">
      <div class="annual-studio-swipe-row">
        <select class="focus-select annual-term-select" aria-label="Select Class" onchange="setActiveClass(this.value)">
          ${CLASS_REGISTRY.filter(c => c.available).map(c => `<option value="${c.id}" ${c.id === ACTIVE_CLASS.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`).join('')}
        </select>
        <select class="focus-select annual-term-select" aria-label="Select Term Exam" onchange="selectAnnualPaperTerm(this.value)">
          ${Object.entries(bp.termSyllabi || {}).map(([tKey, tVal]) => `<option value="${tKey}" ${annualPaperState.termMode === tKey ? 'selected' : ''}>${escapeHtml(tVal.label || tKey)}${tVal.maxMarks ? ` (${tVal.maxMarks}M)` : ''}</option>`).join('')}
        </select>
        <button class="btn-suave" onclick="selectAnnualPaperSet('${annualPaperState.setMode === 'A' ? 'B' : 'A'}')" title="Tap to switch between Set A and Set B">
          ${annualPaperState.setMode === 'RANDOM' ? `Mix #${annualPaperState.reproNumber}` : `Set ${annualPaperState.setMode} ⇄`}
        </button>
        ${isExamActive ? `
          <button class="btn-suave primary" onclick="submitExamSimulation(false)">
            ✓ Submit
          </button>
        ` : `
          <button class="btn-suave ai-btn" onclick="startExamSimulation()" title="Start ${examDurationShort} timed exam simulation">
            ⏱️ Start Exam
          </button>
          <button class="btn-suave gemini-btn" onclick="openPaperWhiteboardModal(0)" title="Walk through the whole Answer Paper with guided handwritten whiteboard steps">
            🪄 Answer Paper
          </button>
        `}
        <button class="btn-suave ${annualPaperState.replicaMode ? 'primary' : ''}" role="switch" aria-checked="${annualPaperState.replicaMode ? 'true' : 'false'}" onclick="toggleReplicaPaperStyle()" title="Switch between Dark Studio View and White School Paper Replica">
          <span>📄 Replica</span>
          <span class="devam-pill-switch ${annualPaperState.replicaMode ? 'on' : ''}" aria-hidden="true"><span class="devam-pill-switch-knob"></span></span>
        </button>
        <span class="annual-score-pill">${isExamActive ? `<strong>${answeredCount}/${totalSecA}</strong>` : `MCQs: <strong>${correctCount}/${totalSecA}</strong>`}</span>
        <button class="btn-suave ${annualPaperState.toolsDrawerOpen ? 'primary' : ''}" onclick="annualPaperState.toolsDrawerOpen = !annualPaperState.toolsDrawerOpen; renderAnnualPaperStudio();">
          ⚙ Tools ${annualPaperState.toolsDrawerOpen ? '▴' : '▾'}
        </button>
      </div>
      ${annualPaperState.toolsDrawerOpen ? `
        <div class="annual-tools-drawer">
          <button class="btn-suave gemini-btn" onclick="reproduceAnnualPaper()" title="Shuffle a fresh ${termCfg.maxMarks}-mark ${termCfg.label} paper">
            ↻ Reproduce New Paper
          </button>
          ${isExamActive ? '' : `
            <button class="btn-suave ${annualPaperState.showAllAnswers ? 'primary' : ''}" role="switch" aria-checked="${annualPaperState.showAllAnswers ? 'true' : 'false'}" onclick="toggleAnnualAnswerKey()">
              <span>👁️ Full Answer Key</span>
              <span class="devam-pill-switch ${annualPaperState.showAllAnswers ? 'on' : ''}" aria-hidden="true"><span class="devam-pill-switch-knob"></span></span>
            </button>
          `}
          <button class="btn-suave" onclick="openReader('${syllabusPath}', '${escapeJs(bp.subject)} Official Syllabus', 'SYLLABUS', { preferSplit: true, subjectId: '${subId}' })">
            ◫ Split-View Syllabus
          </button>
          <button class="btn-suave" onclick="printAnnualPaper()">
            🖨️ Print / Save PDF
          </button>
        </div>
      ` : ''}
    </div>

    ${examSimulationBannerHtml}
    ${diagnosticReportHtml}

    <!-- Syllabus & Blueprint Alignment Audit Strip -->
    <div class="annual-syllabus-strip">
      <div class="syllabus-strip-row">
        <span class="syllabus-badge-ok">✓ ${escapeHtml(termCfg.label)} Syllabus (${termChapters.length} Chapters = ${termCfg.maxMarks}M):</span>
        ${dateInfo ? `<button class="datesheet-inline-chip" onclick="switchTab('exams')" title="View all 2026-27 School Datesheets">📅 ${escapeHtml(dateInfo.exam.day)}, ${escapeHtml(dateInfo.exam.displayDate)} (${escapeHtml(dateInfo.statusText)})</button>` : ''}
        ${termChapters.map(c => `<button class="syllabus-ch-chip" onclick="openChapterPdfFromPaper('${subId}', ${c.num})" title="Open ${subId} Ch ${c.num} in Side-by-Side Split View">Ch ${c.num}: ${escapeHtml(c.title)}</button>`).join('')}
      </div>
      ${annualPaperState.termMode === 'ANNUAL' && bp.excludedChapters && bp.excludedChapters.length ? `
        <div class="syllabus-strip-row excluded-row">
          <span class="syllabus-badge-muted">Excluded per School Final Exam Syllabus (CBE / SEA / Activity only):</span>
          ${bp.excludedChapters.map(c => `<span class="syllabus-ch-excluded" title="${escapeHtml(c.reason)}">Ch ${c.num}: ${escapeHtml(c.title)}</span>`).join('')}
        </div>
      ` : ''}
    </div>

    <!-- Official Bloom Public School Examination Sheet -->
    <div class="official-exam-sheet ${annualPaperState.replicaMode ? 'replica-paper-mode' : ''}" id="printableAnnualPaperSheet">
      <div class="exam-sheet-header">
        <div class="exam-crest-header">
          ${schoolCrestSvg}
          <div>
            <div class="exam-school-title">${escapeHtml(bp.schoolName)}</div>
            <div class="exam-school-sub">${escapeHtml(bp.schoolAddress)}</div>
            <div class="exam-paper-banner">${escapeHtml(termCfg.title)}</div>
            <div class="exam-subject-banner">${escapeHtml(bp.subject)} — ${escapeHtml(bp.classLabel)}</div>
          </div>
        </div>
        <div class="exam-set-pill">${escapeHtml(p.setLabel)}</div>
        <div class="exam-meta-bar">
          <span><strong>TIME ALLOWED:</strong> ${escapeHtml(termCfg.duration)}</span>
          <span><strong>TOTAL QUESTIONS:</strong> ${totalPaperQs} (Sections A–${hasSecF ? 'F' : 'E'})</span>
          <span><strong>MAX MARKS:</strong> ${termCfg.maxMarks}</span>
        </div>
      </div>

      <div class="exam-instructions-box">
        <div class="exam-inst-title">General Instructions:</div>
        <ul>
          ${(termCfg.maxMarks === 25 ? [
            `All 12 questions across Sections A to E are compulsory. (Total Marks: 25, Time: ${termCfg.duration})`,
            'Section A (Q1–Q6): 5 MCQs and 1 Assertion-Reason question of 1 mark each (6 Marks).',
            'Section B (Q7–Q8): 2 Very Short Answer questions of 2 marks each (4 Marks).',
            'Section C (Q9–Q10): 2 Short Answer questions of 3 marks each (6 Marks).',
            'Section D (Q11): 1 Long Answer question of 5 marks (5 Marks).',
            'Section E (Q12): 1 Case-Based / Source-Based question of 4 marks (4 Marks).'
          ] : bp.instructions).map(inst => `<li>${escapeHtml(inst)}</li>`).join('')}
        </ul>
      </div>

      <!-- ==================== SECTION A ==================== -->
      <div class="exam-section-block">
        <div class="exam-section-bar">
          <span>SECTION A — Objective Type Questions (Q1–Q${secBStart - 1})</span>
          <span>${secATotalMarks} × 1 = ${secATotalMarks} Marks</span>
        </div>

        ${p.secAMcq.map((item, idx) => {
          const qNum = idx + 1;
          const qKey = `mcq_${idx}`;
          const picked = annualPaperState.mcqPicks[qKey];
          const answered = picked !== undefined;
          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">${escapeHtml(item.q).replace(/\n/g, '<br>')}</div>
                  ${renderChBadge(item.ch, 1)}
                </div>
                <div class="exam-mcq-grid">
                  ${item.options.map((opt, oi) => {
                    let cls = '';
                    if (answered) {
                      if (isExamActive) {
                        if (oi === picked) cls = 'picked-exam';
                      } else {
                        if (oi === item.correct) cls = 'correct';
                        else if (oi === picked) cls = 'wrong';
                      }
                    }
                    return `<button class="exam-mcq-opt ${cls}" onclick="answerAnnualMcq('${qKey}', ${oi})">${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${renderCoachingBlock(qKey, item, item.ans, false)}
              </div>
            </div>
          `;
        }).join('')}

        <!-- Assertion-Reason -->
        ${p.secAAr && p.secAAr.length ? `
        <div class="exam-ar-notice">
          <strong>Direction for Q${arStart}${p.secAAr.length > 1 ? ` &amp; Q${arStart + 1}` : ''} (Assertion–Reason):</strong> In the following ${p.secAAr.length > 1 ? 'two questions' : 'question'}, a statement of Assertion (A) is followed by a statement of Reason (R). Choose the correct option below.
        </div>` : ''}

        ${p.secAAr.map((item, idx) => {
          const qNum = arStart + idx;
          const qKey = `ar_${idx}`;
          const picked = annualPaperState.mcqPicks[qKey];
          const answered = picked !== undefined;
          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">
                    <strong>Assertion (A):</strong> ${escapeHtml(item.assertion)}<br>
                    <strong>Reason (R):</strong> ${escapeHtml(item.reason)}
                  </div>
                  ${renderChBadge(item.ch, 1)}
                </div>
                <div class="exam-mcq-grid single-col">
                  ${arStandardOptions.map((opt, oi) => {
                    let cls = '';
                    if (answered) {
                      if (isExamActive) {
                        if (oi === picked) cls = 'picked-exam';
                      } else {
                        if (oi === item.correct) cls = 'correct';
                        else if (oi === picked) cls = 'wrong';
                      }
                    }
                    return `<button class="exam-mcq-opt ${cls}" onclick="answerAnnualMcq('${qKey}', ${oi})">${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${renderCoachingBlock(qKey, item, item.ans, false)}
              </div>
            </div>
          `;
        }).join('')}

        <!-- Fill in the blanks (for Mathematics Q11–Q16) -->
        ${p.secAFill && p.secAFill.length ? `
          <div class="exam-ar-notice">
            <strong>Fill in the blanks (Q${fillStart} to Q${secBStart - 1} · 1 Mark each):</strong>
          </div>
          ${p.secAFill.map((item, idx) => {
            const qNum = fillStart + idx;
            const qKey = `fill_${idx}`;
            const diagHtml = item.diagramType ? renderAnnualDiagramSvg(item.diagramType) : '';
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      ${diagHtml}
                      ${escapeHtml(item.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 1)}
                  </div>
                  ${renderCoachingBlock(qKey, item, item.ans, true)}
                </div>
              </div>
            `;
          }).join('')}
        ` : ''}
      </div>

      <!-- ==================== SECTION B ==================== -->
      <div class="exam-section-block">
        <div class="exam-section-bar">
          <span>SECTION B — Very Short Answer Questions (Q${secBStart}–Q${secCStart - 1})</span>
          <span>${p.secB.length} × 2 = ${secBTotalMarks} Marks</span>
        </div>

        ${p.secB.map((item, idx) => {
          const qNum = secBStart + idx;
          const qKey = `secb_${idx}`;
          if (item.choiceA && item.choiceB) {
            const combinedAns = `Option A:\n${item.choiceA.ans}\n\nOR Option B:\n${item.choiceB.ans}`;
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      <span class="exam-choice-pill">Attempt either (I) or (II)</span><br>
                      <strong>(I)</strong> ${escapeHtml(item.choiceA.q).replace(/\n/g, '<br>')}
                      <div class="exam-or-divider">— OR —</div>
                      <strong>(II)</strong> ${escapeHtml(item.choiceB.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 2)}
                  </div>
                  ${renderCoachingBlock(qKey, item, combinedAns, true)}
                </div>
              </div>
            `;
          }
          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">${escapeHtml(item.q).replace(/\n/g, '<br>')}</div>
                  ${renderChBadge(item.ch, 2)}
                </div>
                ${renderCoachingBlock(qKey, item, item.ans, true)}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- ==================== SECTION C ==================== -->
      <div class="exam-section-block">
        <div class="exam-section-bar">
          <span>SECTION C — Short Answer Questions (Q${secCStart}–Q${secDStart - 1})</span>
          <span>${p.secC.length} × 3 = ${secCTotalMarks} Marks</span>
        </div>

        ${p.secC.map((item, idx) => {
          const qNum = secCStart + idx;
          const qKey = `secc_${idx}`;
          if (item.choiceA && item.choiceB) {
            const combinedAns = `Option (I):\n${item.choiceA.ans}\n\nOR Option (II):\n${item.choiceB.ans}`;
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      <span class="exam-choice-pill">Attempt either (I) or (II)</span><br>
                      <strong>(I)</strong> ${escapeHtml(item.choiceA.q).replace(/\n/g, '<br>')}
                      <div class="exam-or-divider">— OR —</div>
                      <strong>(II)</strong> ${escapeHtml(item.choiceB.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 3)}
                  </div>
                  ${renderCoachingBlock(qKey, item, combinedAns, true)}
                </div>
              </div>
            `;
          }
          const matchTableHtml = item.type === 'match' ? `
            <table class="exam-match-table">
              <thead>
                <tr><th>Column A</th><th>Column B</th></tr>
              </thead>
              <tbody>
                ${item.colA.map((a, i) => `<tr><td>${escapeHtml(a)}</td><td>${escapeHtml(item.colB[i] || '')}</td></tr>`).join('')}
              </tbody>
            </table>
          ` : '';

          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">${escapeHtml(item.q).replace(/\n/g, '<br>')}</div>
                  ${renderChBadge(item.ch, 3)}
                </div>
                ${matchTableHtml}
                ${renderCoachingBlock(qKey, item, item.ans, true)}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- ==================== SECTION D ==================== -->
      <div class="exam-section-block">
        <div class="exam-section-bar">
          <span>SECTION D — Long Answer Questions (Q${secDStart}–Q${secEStart - 1})</span>
          <span>${p.secD.length} × 5 = ${secDTotalMarks} Marks</span>
        </div>

        ${p.secD.map((item, idx) => {
          const qNum = secDStart + idx;
          const qKey = `secd_${idx}`;
          const diagHtml = item.diagramType ? renderAnnualDiagramSvg(item.diagramType) : '';

          if (item.choiceA && item.choiceB) {
            const combinedAns = `Option (I):\n${item.choiceA.ans}\n\nOR Option (II):\n${item.choiceB.ans}`;
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      <span class="exam-choice-pill">Attempt either (I) or (II)</span>
                      ${diagHtml}
                      <strong>(I)</strong> ${escapeHtml(item.choiceA.q).replace(/\n/g, '<br>')}
                      <div class="exam-or-divider">— OR —</div>
                      <strong>(II)</strong> ${escapeHtml(item.choiceB.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 5)}
                  </div>
                  ${renderCoachingBlock(qKey, item, combinedAns, true)}
                </div>
              </div>
            `;
          }
          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">
                    ${diagHtml}
                    ${escapeHtml(item.q).replace(/\n/g, '<br>')}
                  </div>
                  ${renderChBadge(item.ch, 5)}
                </div>
                ${renderCoachingBlock(qKey, item, item.ans, true)}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- ==================== SECTION E ==================== -->
      <div class="exam-section-block">
        <div class="exam-section-bar">
          <span>SECTION E — Case-Based / Source-Based Integrated Units (Q${secEStart}–Q${secEStart + p.secE.length - 1})</span>
          <span>${p.secE.length} × 4 = ${secETotalMarks} Marks</span>
        </div>

        ${p.secE.map((item, idx) => {
          const qNum = secEStart + idx;
          const qKey = `sece_${idx}`;
          const diagHtml = item.diagramType ? renderAnnualDiagramSvg(item.diagramType) : '';

          if (item.choiceA && item.choiceB) {
            const combinedAns = `Option A:\n${item.choiceA.ans}\n\nOR Option B:\n${item.choiceB.ans}`;
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      <span class="exam-choice-pill">Attempt either A or B</span>
                      ${diagHtml}
                      <div class="exam-case-passage"><strong>Case A:</strong> ${escapeHtml(item.choiceA.passage)}</div>
                      ${escapeHtml(item.choiceA.q).replace(/\n/g, '<br>')}
                      <div class="exam-or-divider">— OR —</div>
                      <div class="exam-case-passage"><strong>Case B:</strong> ${escapeHtml(item.choiceB.passage)}</div>
                      ${escapeHtml(item.choiceB.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 4)}
                  </div>
                  ${renderCoachingBlock(qKey, item, combinedAns, true)}
                </div>
              </div>
            `;
          }
          return `
            <div class="exam-q-row">
              <div class="exam-q-num">Q${qNum}.</div>
              <div class="exam-q-body">
                <div class="exam-q-top">
                  <div class="exam-q-text">
                    ${diagHtml}
                    <div class="exam-case-passage">${escapeHtml(item.passage)}</div>
                    ${escapeHtml(item.q).replace(/\n/g, '<br>')}
                  </div>
                  ${renderChBadge(item.ch, 4)}
                </div>
                ${renderCoachingBlock(qKey, item, item.ans, true)}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- ==================== SECTION F (MAP SKILL FOR SOCIAL SCIENCE) ==================== -->
      ${hasSecF ? `
        <div class="exam-section-block">
          <div class="exam-section-bar">
            <span>SECTION F — Map Skill Based Questions (Q${secFStart})</span>
            <span>${p.secF.length} × 3 = ${secFTotalMarks} Marks</span>
          </div>

          ${p.secF.map((item, idx) => {
            const qNum = secFStart + idx;
            const qKey = `secf_${idx}`;
            const diagHtml = item.diagramType ? renderAnnualDiagramSvg(item.diagramType) : '';
            return `
              <div class="exam-q-row">
                <div class="exam-q-num">Q${qNum}.</div>
                <div class="exam-q-body">
                  <div class="exam-q-top">
                    <div class="exam-q-text">
                      ${diagHtml}
                      ${escapeHtml(item.q).replace(/\n/g, '<br>')}
                    </div>
                    ${renderChBadge(item.ch, 3)}
                  </div>
                  ${renderCoachingBlock(qKey, item, item.ans, true)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}
    </div>
  `;
  triggerPendingPaperWbTyping();
}

function printAnnualPaper() {
  window.print();
}

function renderSamplePapers() {
  if (annualPaperState.view === 'annual') {
    renderAnnualPaperStudio();
  }
  const container = document.getElementById('samplePapersContainer');
  if (!container) return;

  const query = appState.searchQuery.toLowerCase().trim();
  const filtered = SAMPLE_PAPERS_DATA.filter(p => {
    if (!query) return true;
    return (
      p.title.toLowerCase().includes(query) ||
      p.subject.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-tertiary);">
        No sample papers match your query.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(paper => `
    <div class="subject-card-suave">
      <div>
        <div class="card-top">
          <div>
            <div class="subject-name" style="font-size: 15px;">${paper.title}</div>
            <div class="subject-book">${paper.subject} • ${paper.term}</div>
          </div>
          <span class="subject-badge">${paper.term}</span>
        </div>
        <p style="font-size: 12px; color: var(--text-secondary); margin-top: 6px; line-height: 1.45;">
          ${paper.description}
        </p>
      </div>

      <div class="card-actions-row" style="margin-top: 18px;">
        <button class="btn-card highlight" onclick="openReader('${paper.path}', '${paper.title}', 'PAPER')">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          Open Paper
        </button>
        <button class="btn-card" onclick="window.open('${paper.path}', '_blank')">
          Pop-out ↗
        </button>
      </div>
    </div>
  `).join('');
}

// ---------------------------------------------------------------------------
// VIEW 6: GOOGLE NOTEBOOKLM STUDIO
// ---------------------------------------------------------------------------
