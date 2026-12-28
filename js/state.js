/**
 * Master Study App — Class VI Academic Suite
 * Core Logic & State Management
 * Includes: Rebuilt Formulas (Point 4) & Gemini Navy Video Studio (Point 6)
 */

// Class data for the active class is loaded from classes/registry.js
const ACTIVE_CLASS = getActiveClass();
const SUBJECTS = ACTIVE_CLASS.data.subjects || [];
const SAMPLE_PAPERS_DATA = ACTIVE_CLASS.data.samplePapers || [];
const WEBAPPS_DATA = ACTIVE_CLASS.data.webapps || [];
const EXAM_SCHEDULE_DATA = ACTIVE_CLASS.data.examSchedule || [];
const DATESHEETS_DATA = ACTIVE_CLASS.data.datesheets || {};
const DEEP_LEARNING_DATA = (ACTIVE_CLASS.data.deepLearning && Array.isArray(ACTIVE_CLASS.data.deepLearning.missions) && ACTIVE_CLASS.data.deepLearning.missions.length)
  ? ACTIVE_CLASS.data.deepLearning
  : Object.assign(
      { verticals: [], missions: [] },
      (CLASS_DATA['6'] && CLASS_DATA['6'].deepLearning) || {},
      { isFallbackClass6: ACTIVE_CLASS.id !== '6' }
    );

function getDeepMissionsForChapter(subjectId, chapterNum) {
  const missions = (DEEP_LEARNING_DATA && Array.isArray(DEEP_LEARNING_DATA.missions)) ? DEEP_LEARNING_DATA.missions : [];
  if (!subjectId || !chapterNum) return [];
  const chN = Number(chapterNum);
  return missions.filter(m => m.ncert && m.ncert.subjectId === subjectId && Number(m.ncert.chapterNum) === chN);
}

// One-time move of old (pre-registry) Class 6 progress into class-scoped keys
(function migrateLegacyStorage() {
  const pairs = [[classStorageKey('completed', ACTIVE_CLASS.id), 'completed'], [classStorageKey('notebook_urls', ACTIVE_CLASS.id), 'notebook_urls'], [classStorageKey('scratchpad', ACTIVE_CLASS.id), 'scratchpad']];
  try {
    pairs.forEach(([oldKey, name]) => {
      const newKey = classStorageKey(name, '6');
      const old = localStorage.getItem(oldKey);
      if (old !== null && localStorage.getItem(newKey) === null) localStorage.setItem(newKey, old);
    });
  } catch (e) {}
})();
const QUIZ_DATA = ACTIVE_CLASS.data.quiz || {};
const FORMULA_DATABASE = ACTIVE_CLASS.data.formulas || [];
const CURATED_VIDEOS_DATABASE = ACTIVE_CLASS.data.videos || [];
const EXPERIMENTS_DATABASE = ACTIVE_CLASS.data.experiments || [];
const CONCEPTS = ACTIVE_CLASS.data.concepts || {};
const EXAM_BLUEPRINTS = ACTIVE_CLASS.data.examBlueprints || {};

function getWhiteboardManifest() {
  return (typeof window !== 'undefined' && window.DEVAM_WB_MANIFEST) ? window.DEVAM_WB_MANIFEST : {};
}

function getWhiteboardUrl(subjectId, chNum) {
  const m = getWhiteboardManifest();
  const sub = m[subjectId];
  if (!sub || !sub.chapters) return '';
  const n = Number(chNum) || 0;
  if (n > 0 && sub.chapters[n]) {
    return `WEBAPPS/WHITEBOARD/whiteboard.html?subject=${encodeURIComponent(subjectId)}&ch=${n}`;
  }
  if (!chNum) {
    const firstCh = Object.keys(sub.chapters).map(Number).sort((a, b) => a - b)[0];
    if (firstCh) return `WEBAPPS/WHITEBOARD/whiteboard.html?subject=${encodeURIComponent(subjectId)}&ch=${firstCh}`;
  }
  return '';
}

function getWhiteboardSubjectRowsHtml(compact) {
  const m = getWhiteboardManifest();
  return Object.keys(m).filter(sid => Object.keys(m[sid].chapters || {}).length > 0).map(sid => {
    const s = m[sid];
    const chNums = Object.keys(s.chapters).map(Number).sort((a, b) => a - b);
    const firstCh = chNums[0];
    const lastCh = chNums[chNums.length - 1];
    const href = `WEBAPPS/WHITEBOARD/whiteboard.html?subject=${encodeURIComponent(sid)}&ch=${firstCh}`;
    const qTotal = chNums.length * 30;
    if (compact) {
      return `
        <a class="ive-hairline-row" style="text-decoration:none;color:inherit;" href="${href}">
          <div class="ive-row-left">
            <span class="ive-row-num" style="color:${s.accent};">🪜</span>
            <div>
              <div class="ive-row-title">${s.label} Whiteboard · Ch ${firstCh}–${lastCh}</div>
              <div class="ive-row-sub">${chNums.length} chapters · Guided + Jumble · Focus Mode</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </a>`;
    }
    return `
      <a class="ive-hairline-row" style="text-decoration:none;color:inherit;" href="${href}">
        <div class="ive-row-left">
          <span class="ive-subject-dot" style="background:${s.accent};"></span>
          <div>
            <div class="ive-row-title">${s.label} Whiteboard · Ch ${firstCh}–${lastCh}</div>
            <div class="ive-row-sub">${chNums.length} chapters (${qTotal} graded steps target) · Live sketches · Focus Mode</div>
          </div>
        </div>
        <div class="ive-row-right">
          <span class="btn-suave primary" style="font-size:11px;padding:4px 10px;">Open ›</span>
        </div>
      </a>`;
  }).join('');
}

function getWhiteboardSubjectCardsHtml() {
  const m = getWhiteboardManifest();
  return Object.keys(m).filter(sid => Object.keys(m[sid].chapters || {}).length > 0).map(sid => {
    const s = m[sid];
    const chNums = Object.keys(s.chapters).map(Number).sort((a, b) => a - b);
    const firstCh = chNums[0];
    const lastCh = chNums[chNums.length - 1];
    const href = `WEBAPPS/WHITEBOARD/whiteboard.html?subject=${encodeURIComponent(sid)}&ch=${firstCh}`;
    return `
      <a class="practice-wb-card" href="${href}" style="--wb-accent:${s.accent};">
        <div class="practice-wb-card-top">
          <span class="ive-subject-dot" style="background:${s.accent};"></span>
          <span class="practice-wb-card-title">${escapeHtml(s.label)}</span>
          <span class="practice-wb-card-arrow">›</span>
        </div>
        <div class="practice-wb-card-meta">Ch ${firstCh}–${lastCh} · ${chNums.length} chapters</div>
      </a>`;
  }).join('');
}

function todayIsoKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Global State (Jony Ive v2 Restrained Architecture)
let appState = {
  activeTab: 'home',
  activeDest: 'home',
  previousDest: 'home',
  previousTab: 'home',
  theme: localStorage.getItem('study_theme_ive_v2') || 'dark',
  skin: localStorage.getItem('study_skin_ive_v2') || 'cyber',
  studyMode: localStorage.getItem('study_mode_ive_v2') || 'regular',
  learnSubjectId: 'SCIENCE',
  chapterTab: 'watch',
  chapterVideoPlaying: false,
  lastStudied: JSON.parse(localStorage.getItem(classStorageKey('last_studied', ACTIVE_CLASS.id)) || '{"subjectId":"SCIENCE","chapterNum":3}'),
  todayTasks: JSON.parse(localStorage.getItem(classStorageKey('today_tasks_' + todayIsoKey(), ACTIVE_CLASS.id)) || '{"video":false,"quiz":false,"revise":false}'),
  currentSubject: null,
  currentReaderDoc: null,
  completedChapters: JSON.parse(localStorage.getItem(classStorageKey('completed', ACTIVE_CLASS.id)) || '{}'),
  mastery: JSON.parse(localStorage.getItem(classStorageKey('mastery', ACTIVE_CLASS.id)) || '{}'),
  conceptStats: JSON.parse(localStorage.getItem(classStorageKey('concept_stats', ACTIVE_CLASS.id)) || '{}'),
  conceptAnswers: {},
  openConceptPanels: new Set(),
  notebookUrls: JSON.parse(localStorage.getItem(classStorageKey('notebook_urls', ACTIVE_CLASS.id)) || '{}'),
  searchQuery: '',
  formulaCategory: 'ALL',
  formulaSearchQuery: '',
  videoCategory: 'ALL',
  conceptCategory: 'ALL',
  activeConceptDetail: null,
  subjectViewMode: localStorage.getItem('study_subject_view_mode') || 'swipe',
  subjectSwipeIndex: 0,
  conceptViewMode: localStorage.getItem('study_concept_view_mode') || 'swipe',
  conceptSwipeIndex: 0,
  deepVertical: 'ALL',
  activeDeepMissionId: 'dl_spacex_staging',
  deepSimState: {},
  deepMastered: JSON.parse(localStorage.getItem(classStorageKey('deep_mastered', ACTIVE_CLASS.id)) || '{}'),
  deepPredictions: JSON.parse(localStorage.getItem(classStorageKey('deep_predictions', ACTIVE_CLASS.id)) || '{}'),
  deepReflections: JSON.parse(localStorage.getItem(classStorageKey('deep_reflections', ACTIVE_CLASS.id)) || '{}'),
  cognitiveLog: JSON.parse(localStorage.getItem(classStorageKey('cognitive_log', ACTIVE_CLASS.id)) || '{"pillarCounts":{},"completedLabs":{},"scaffoldedMissions":{}}'),
  deepChallengePicks: {},
  deepHintOpen: {},
  deepScaffoldStep: {},
  deepPredictionDraft: {},
  deepGateBypassed: {},
  examHomeTerm: null,
  parentMode: (function () {
    try {
      return sessionStorage.getItem('devam_parent_unlocked') === '1' && localStorage.getItem('study_parent_mode') === 'true';
    } catch (e) { return false; }
  })(),
  parentAssigned: JSON.parse(localStorage.getItem(classStorageKey('parent_assigned', ACTIVE_CLASS.id)) || 'null'),
  focusSessions: Number(localStorage.getItem(classStorageKey('focus_sessions', ACTIVE_CLASS.id)) || 0),
  scratchpad: (function () {
    try {
      const k = classStorageKey('scratchpad', ACTIVE_CLASS.id);
      const cur = localStorage.getItem(k);
      if (cur !== null) return cur;
      const legacy = localStorage.getItem('study_scratchpad_notes') || '';
      if (legacy) localStorage.setItem(k, legacy);
      return legacy;
    } catch (e) { return ''; }
  })()
};

const SUBJECT_SHORT_NAMES = {
  MATH: 'Maths',
  SCIENCE: 'Science',
  SSC: 'Social',
  HINDI: 'Hindi',
  ENGLISH: 'English',
  SANSKRIT: 'Sanskrit',
  FRENCH: 'French'
};

const SUBJECT_ACCENT_COLORS = {
  MATH: '#2563EB',
  SCIENCE: '#16A34A',
  SSC: '#D97706',
  HINDI: '#DB2777',
  ENGLISH: '#0891B2',
  SANSKRIT: '#9333EA',
  FRENCH: '#64748B'
};

// ---------------------------------------------------------------------------
// PHASE 2: INDEXEDDB PROGRESS MODEL + SPACED REPETITION (LEITNER / SM-2)
// ---------------------------------------------------------------------------
appState.srSchedule = JSON.parse(localStorage.getItem(classStorageKey('sr_schedule', ACTIVE_CLASS.id)) || '{}');
appState.missedQuizCards = JSON.parse(localStorage.getItem(classStorageKey('missed_quiz_cards', ACTIVE_CLASS.id)) || '[]');
appState.quizAttempts = JSON.parse(localStorage.getItem(classStorageKey('quiz_attempts', ACTIVE_CLASS.id)) || '[]');
appState.activityLog = JSON.parse(localStorage.getItem(classStorageKey('activity_log', ACTIVE_CLASS.id)) || '{}');
appState.showCoverageReport = false;

const SR_INTERVAL_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
const IDB_NAME = 'DevamStudyDB';
const IDB_VERSION = 2;
const IDB_STORE = 'progress_v2';
const IDB_LIBRARY_STORE = 'student_library';
let idbInstance = null;
const localStateUpdatedAt = {};

function openStudyIndexedDB() {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') { resolve(null); return; }
    if (idbInstance) { resolve(idbInstance); return; }
    let settled = false;
    const done = (val) => { if (!settled) { settled = true; resolve(val); } };
    const timer = setTimeout(() => done(null), 1000);
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(IDB_LIBRARY_STORE)) {
          const libStore = db.createObjectStore(IDB_LIBRARY_STORE, { keyPath: 'id' });
          libStore.createIndex('by_subject_ch', ['subjectId', 'chapterNum'], { unique: false });
        }
      };
      req.onblocked = () => { clearTimeout(timer); done(null); };
      req.onsuccess = (e) => {
        clearTimeout(timer);
        idbInstance = e.target.result;
        idbInstance.onversionchange = () => {
          try { idbInstance.close(); } catch (err) {}
          idbInstance = null;
        };
        done(idbInstance);
      };
      req.onerror = () => { clearTimeout(timer); done(null); };
    } catch (err) {
      clearTimeout(timer);
      done(null);
    }
  });
}

function getLibLocalFallback() {
  try { return JSON.parse(localStorage.getItem('devam_personal_lib_v1') || '[]'); } catch (e) { return []; }
}
function saveLibLocalFallback(arr) {
  try { localStorage.setItem('devam_personal_lib_v1', JSON.stringify(arr)); } catch (e) {}
}

async function addStudentLibraryItem(item) {
  const entry = {
    id: item.id || ('lib_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
    subjectId: item.subjectId || 'GENERAL',
    chapterNum: Number(item.chapterNum) || 0,
    kind: item.kind || 'note', // 'note' | 'file' | 'link'
    title: item.title || 'Untitled Note',
    text: item.text || '',
    url: item.url || '',
    mimeType: item.mimeType || '',
    fileName: item.fileName || '',
    blob: item.blob || null,
    createdAt: Date.now()
  };
  const db = await openStudyIndexedDB();
  if (!db) {
    const all = getLibLocalFallback();
    all.unshift({ ...entry, blob: null });
    saveLibLocalFallback(all);
    return entry;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_LIBRARY_STORE, 'readwrite');
      tx.objectStore(IDB_LIBRARY_STORE).put(entry);
      tx.oncomplete = () => resolve(entry);
      tx.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function getStudentLibraryForChapter(subjectId, chapterNum) {
  const db = await openStudyIndexedDB();
  if (!db) {
    return getLibLocalFallback()
      .filter(it => it.subjectId === subjectId && Number(it.chapterNum) === Number(chapterNum))
      .sort((a, b) => b.createdAt - a.createdAt);
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_LIBRARY_STORE, 'readonly');
      const idx = tx.objectStore(IDB_LIBRARY_STORE).index('by_subject_ch');
      const req = idx.getAll([subjectId, Number(chapterNum)]);
      req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.createdAt - a.createdAt));
      req.onerror = () => resolve([]);
    } catch (e) { resolve([]); }
  });
}

async function deleteStudentLibraryItem(id) {
  const db = await openStudyIndexedDB();
  if (!db) {
    saveLibLocalFallback(getLibLocalFallback().filter(it => it.id !== id));
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_LIBRARY_STORE, 'readwrite');
      tx.objectStore(IDB_LIBRARY_STORE).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch (e) { resolve(false); }
  });
}

function idbPutProgress(shortKey, value) {
  const scopedKey = classStorageKey(shortKey, ACTIVE_CLASS.id);
  const ts = Date.now();
  localStateUpdatedAt[scopedKey] = ts;
  try {
    localStorage.setItem(scopedKey, JSON.stringify(value));
    localStorage.setItem(scopedKey + '__ts', String(ts));
  } catch (e) {}
  openStudyIndexedDB().then(db => {
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({ key: scopedKey, value, updatedAt: ts });
    } catch (e) {}
  });
}

async function hydrateFromIndexedDB() {
  const db = await openStudyIndexedDB();
  if (!db) return;
  const keysToSync = [
    ['completed', 'completedChapters'],
    ['mastery', 'mastery'],
    ['concept_stats', 'conceptStats'],
    ['sr_schedule', 'srSchedule'],
    ['missed_quiz_cards', 'missedQuizCards'],
    ['quiz_attempts', 'quizAttempts'],
    ['activity_log', 'activityLog'],
    ['last_studied', 'lastStudied'],
    ['deep_mastered', 'deepMastered'],
    ['deep_predictions', 'deepPredictions'],
    ['deep_reflections', 'deepReflections'],
    ['cognitive_log', 'cognitiveLog'],
    ['focus_sessions', 'focusSessions'],
    ['scratchpad', 'scratchpad'],
    ['parent_assigned', 'parentAssigned'],
    ['today_tasks_' + todayIsoKey(), 'todayTasks']
  ];

  await Promise.all(keysToSync.map(([shortKey, stateProp]) => new Promise((resolve) => {
    const scopedKey = classStorageKey(shortKey, ACTIVE_CLASS.id);
    const localTs = Math.max(
      localStateUpdatedAt[scopedKey] || 0,
      Number(localStorage.getItem(scopedKey + '__ts')) || 0
    );
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const getReq = store.get(scopedKey);
      getReq.onsuccess = () => {
        const rec = getReq.result;
        const idbTs = (rec && Number(rec.updatedAt)) || 0;
        if (rec && rec.value !== undefined && idbTs >= localTs) {
          appState[stateProp] = rec.value;
          try {
            localStorage.setItem(scopedKey, JSON.stringify(rec.value));
            if (idbTs) localStorage.setItem(scopedKey + '__ts', String(idbTs));
          } catch (e) {}
        } else if (appState[stateProp] !== undefined) {
          const writeTs = localTs || Date.now();
          store.put({ key: scopedKey, value: appState[stateProp], updatedAt: writeTs });
        }
        resolve();
      };
      getReq.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
  })));

  // Re-render only the currently active view after IndexedDB hydration
  renderViewForTab(appState.activeTab || 'home', true);
}

function recordStudyActivity(kind) {
  const dayKey = todayIsoKey();
  if (!appState.activityLog[dayKey]) {
    appState.activityLog[dayKey] = { videos: 0, quizzes: 0, revisions: 0, quests: 0 };
  }
  appState.activityLog[dayKey][kind] = (appState.activityLog[dayKey][kind] || 0) + 1;
  idbPutProgress('activity_log', appState.activityLog);
}

function computeActiveStudyStreak() {
  const log = appState.activityLog || {};
  const qLog = typeof loadQuestLog === 'function' ? loadQuestLog() : {};
  const isDayActive = (dateObj) => {
    const k = todayIsoKey(dateObj);
    const a = log[k];
    const q = qLog[k];
    return Boolean((a && (a.videos || a.quizzes || a.revisions || a.quests)) || (q && q.solved));
  };

  const d = new Date();
  if (!isDayActive(d)) {
    d.setDate(d.getDate() - 1);
  }
  let streak = 0;
  while (isDayActive(d)) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function getConceptSchedule(conceptId) {
  const entry = appState.srSchedule && appState.srSchedule[conceptId];
  if (entry) return entry;
  const isMast = Boolean(appState.mastery && appState.mastery[conceptId]);
  return {
    box: isMast ? 5 : 1,
    intervalDays: isMast ? 14 : 0,
    nextDue: isMast ? (Date.now() + 7 * 86400000) : 0,
    lastReviewed: 0,
    misses: 0,
    missedInQuiz: false
  };
}

function isConceptDueNow(conceptId) {
  const sched = getConceptSchedule(conceptId);
  if (sched.missedInQuiz || sched.box === 1) return true;
  if (!appState.mastery[conceptId]) return true;
  return Date.now() >= (sched.nextDue || 0);
}

function formatConceptScheduleBadge(conceptId) {
  const sched = getConceptSchedule(conceptId);
  if (sched.missedInQuiz) return 'Due today · Missed in quiz';
  const now = Date.now();
  if (!appState.mastery[conceptId] || sched.box === 1 || now >= (sched.nextDue || 0)) {
    return `Box ${sched.box || 1} · Due today`;
  }
  const daysLeft = Math.max(1, Math.ceil((sched.nextDue - now) / 86400000));
  return sched.box >= 5 ? `Mastered · Box 5 (${daysLeft}d)` : `Box ${sched.box} · Due in ${daysLeft}d`;
}

function updateConceptSchedule(conceptId, isCorrect, fromQuiz = false) {
  const prev = getConceptSchedule(conceptId);
  const now = Date.now();
  if (isCorrect) {
    const nextBox = fromQuiz ? Math.max(prev.box || 1, 2) : Math.min(5, (prev.box || 1) + 1);
    const intervalDays = SR_INTERVAL_DAYS[nextBox] || 1;
    appState.srSchedule[conceptId] = {
      box: nextBox,
      intervalDays,
      nextDue: now + intervalDays * 86400000,
      lastReviewed: now,
      misses: prev.misses || 0,
      missedInQuiz: false
    };
    appState.mastery[conceptId] = true;
    saveMastery();
    appState.todayTasks.revise = true;
    saveTodayTasks();
    recordStudyActivity('revisions');
  } else {
    appState.srSchedule[conceptId] = {
      box: 1,
      intervalDays: 0,
      nextDue: now,
      lastReviewed: now,
      misses: (prev.misses || 0) + 1,
      missedInQuiz: Boolean(fromQuiz || prev.missedInQuiz)
    };
    delete appState.mastery[conceptId];
    saveMastery();
  }
  idbPutProgress('sr_schedule', appState.srSchedule);
}

function findConceptMetaById(conceptId) {
  if (!conceptId || typeof CONCEPTS === 'undefined') return null;
  for (const subId of Object.keys(CONCEPTS)) {
    const chMap = CONCEPTS[subId] || {};
    for (const chKey of Object.keys(chMap)) {
      const found = (chMap[chKey] || []).find(c => c.id === conceptId);
      if (found) return { subjectId: subId, chapterNum: Number(chKey), concept: found };
    }
  }
  return null;
}

function resolveConceptIdForQuestion(q, subjectId, chapterNum) {
  if (q && q.conceptId) return q.conceptId;
  const chN = (q && (q.chapterNum || q.ch)) || chapterNum || 1;
  const chConcepts = (typeof CONCEPTS !== 'undefined' && CONCEPTS[subjectId] && CONCEPTS[subjectId][chN]) || [];
  if (!chConcepts.length) return null;
  if (chConcepts.length === 1) return chConcepts[0].id;

  const haystack = `${(q && (q.question || q.q)) || ''} ${(q && (q.explanation || q.ans)) || ''}`.toLowerCase();
  const stopWords = new Set(['that', 'this', 'with', 'from', 'into', 'what', 'when', 'where', 'which', 'have', 'does', 'about', 'their', 'these', 'those', 'between', 'called']);
  let best = chConcepts[0];
  let bestScore = -1;

  chConcepts.forEach(c => {
    const titleTokens = `${c.title || ''}`.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !stopWords.has(w));
    const ideaTokens = `${c.idea || ''}`.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').split(/\s+/).filter(w => w.length >= 5 && !stopWords.has(w));
    let score = 0;
    titleTokens.forEach(w => { if (haystack.includes(w)) score += 3; });
    ideaTokens.slice(0, 12).forEach(w => { if (haystack.includes(w)) score += 1; });
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  });
  return best ? best.id : null;
}

function recordConceptAttempt(conceptId, isCorrect) {
  if (!conceptId) return;
  if (!appState.conceptStats || typeof appState.conceptStats !== 'object') appState.conceptStats = {};
  const cur = appState.conceptStats[conceptId] || { right: 0, wrong: 0, last: 0 };
  if (isCorrect) cur.right = (cur.right || 0) + 1;
  else cur.wrong = (cur.wrong || 0) + 1;
  cur.last = Date.now();
  appState.conceptStats[conceptId] = cur;
  idbPutProgress('concept_stats', appState.conceptStats);
}

function getWeakConceptsList(limit = 6) {
  const stats = appState.conceptStats || {};
  const sched = appState.srSchedule || {};
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const candidateIds = new Set([
    ...Object.keys(stats),
    ...Object.keys(sched).filter(id => sched[id] && sched[id].missedInQuiz)
  ]);

  const items = [];
  candidateIds.forEach(cid => {
    const st = stats[cid] || { right: 0, wrong: 0, last: 0 };
    const sc = sched[cid] || {};
    const right = Number(st.right) || 0;
    const wrong = Number(st.wrong) || 0;
    const attempts = right + wrong;
    const accuracy = attempts > 0 ? Math.round((right / attempts) * 100) : (sc.missedInQuiz ? 0 : 100);
    const recentMiss = wrong > 0 && st.last && (now - st.last <= weekMs);
    const lowAccuracy = attempts >= 2 && accuracy < 60;
    if (!lowAccuracy && !recentMiss && !sc.missedInQuiz) return;

    const meta = findConceptMetaById(cid);
    if (!meta) return;
    const sub = SUBJECTS.find(s => s.id === meta.subjectId);
    const severity = (sc.missedInQuiz ? 40 : 0) + (wrong * 15) + (100 - accuracy);
    items.push({
      conceptId: cid,
      subjectId: meta.subjectId,
      subjectName: (sub && sub.name) || meta.subjectId,
      chapterNum: meta.chapterNum,
      title: meta.concept.title,
      right,
      wrong,
      attempts,
      accuracy,
      missedInQuiz: Boolean(sc.missedInQuiz),
      severity
    });
  });

  items.sort((a, b) => b.severity - a.severity || b.wrong - a.wrong);
  return items.slice(0, limit);
}

function recordMissedQuizToSpacedRepetition(q, subjectId, chapterNum) {
  const chN = q.chapterNum || chapterNum || 1;
  const sub = SUBJECTS.find(s => s.id === subjectId);
  const chTitle = (sub && sub.chapters[chN - 1]) || q.chapter || `Chapter ${chN}`;

  // 1. Demote exact matching concept to Box 1 (Due Today · Missed in Quiz)
  const resolvedConceptId = resolveConceptIdForQuestion(q, subjectId, chN);
  if (resolvedConceptId) {
    updateConceptSchedule(resolvedConceptId, false, true);
  }

  // 2. Also upsert the exact missed question into missedQuizCards so it appears at top of Revise
  const cardId = `mq_${subjectId}_${chN}_${(q.question || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 28)}`;
  const existingIdx = appState.missedQuizCards.findIndex(c => c.id === cardId);
  const cardObj = {
    id: cardId,
    conceptId: resolvedConceptId,
    subjectId,
    subjectName: (sub && sub.name) || subjectId,
    chapterNum: chN,
    chapterTitle: chTitle,
    question: q.question,
    options: q.options,
    correct: q.correct,
    explanation: q.explanation || '',
    box: 1,
    nextDue: Date.now(),
    misses: existingIdx >= 0 ? (appState.missedQuizCards[existingIdx].misses || 1) + 1 : 1
  };
  if (existingIdx >= 0) {
    appState.missedQuizCards[existingIdx] = cardObj;
  } else {
    appState.missedQuizCards.unshift(cardObj);
  }
  idbPutProgress('missed_quiz_cards', appState.missedQuizCards);
  return resolvedConceptId;
}

function answerMissedQuizCard(cardId, optIdx) {
  const idx = appState.missedQuizCards.findIndex(c => c.id === cardId);
  if (idx === -1) return;
  const card = appState.missedQuizCards[idx];
  if (optIdx === card.correct) {
    appState.missedQuizCards.splice(idx, 1);
    idbPutProgress('missed_quiz_cards', appState.missedQuizCards);
    appState.todayTasks.revise = true;
    saveTodayTasks();
    recordStudyActivity('revisions');
    showToast('Cleared from missed quiz queue! Scheduled for next review.');
  } else {
    card.misses = (card.misses || 1) + 1;
    card.lastWrongPick = optIdx;
    idbPutProgress('missed_quiz_cards', appState.missedQuizCards);
    showToast('Not quite — review the explanation and try again.');
  }
  renderConceptHub(appState.conceptCategory || 'ALL');
}

function saveTodayTasks() {
  const key = 'today_tasks_' + todayIsoKey();
  idbPutProgress(key, appState.todayTasks);
}

function saveLastStudied(subjectId, chapterNum) {
  appState.lastStudied = { subjectId, chapterNum };
  idbPutProgress('last_studied', appState.lastStudied);
}

// Interactive Lab postMessage Bridge (credits student streaks & quiz tasks from WEBAPPS/)
function handleLabPostMessage(event) {
  if (event.origin && event.origin !== 'null' && event.origin !== window.location.origin) return;
  const msg = event.data;
  if (!msg || msg.type !== 'DEVAM_LAB_PROGRESS') return;

  recordStudyActivity(msg.kind || 'quizzes');
  if (msg.labId && typeof recordLabCognitiveCompletion === 'function') {
    recordLabCognitiveCompletion(msg.labId);
  }
  if ((msg.subjectId || msg.labId) && appState.todayTasks && !appState.todayTasks.quiz) {
    appState.todayTasks.quiz = true;
    saveTodayTasks();
  }
  if (msg.event === 'complete' && typeof showToast === 'function') {
    showToast(`Lab completed${typeof msg.score === 'number' ? ` (${msg.score}/${msg.total})` : ''}! Progress saved to your study streak.`);
  }
  if (appState.activeTab === 'home') renderIveHome();
}

/* ============================================================================
 * COGNITIVE MIND-BUILDING ENGINE (8 Pillars Persistence + Profile Analytics)
 * ============================================================================ */
function ensureCognitiveLog() {
  if (!appState.cognitiveLog || typeof appState.cognitiveLog !== 'object') {
    appState.cognitiveLog = { pillarCounts: {}, completedLabs: {}, scaffoldedMissions: {} };
  }
  if (!appState.cognitiveLog.pillarCounts) appState.cognitiveLog.pillarCounts = {};
  if (!appState.cognitiveLog.completedLabs) appState.cognitiveLog.completedLabs = {};
  if (!appState.cognitiveLog.scaffoldedMissions) appState.cognitiveLog.scaffoldedMissions = {};
  return appState.cognitiveLog;
}

function recordCognitiveSignal(pillarId, weight = 1) {
  if (!pillarId || typeof COGNITIVE_PILLARS === 'undefined') return;
  if (!COGNITIVE_PILLARS.some(p => p.id === pillarId)) return;
  const log = ensureCognitiveLog();
  log.pillarCounts[pillarId] = (Number(log.pillarCounts[pillarId]) || 0) + Number(weight || 1);
  log.lastUpdated = Date.now();
  idbPutProgress('cognitive_log', log);
}

function recordLabCognitiveCompletion(labId) {
  if (!labId) return;
  const log = ensureCognitiveLog();
  log.completedLabs[labId] = (Number(log.completedLabs[labId]) || 0) + 1;
  const wa = Array.isArray(WEBAPPS_DATA) ? WEBAPPS_DATA.find(w => w.id === labId) : null;
  if (wa && wa.cognitive) {
    if (wa.cognitive.primary) recordCognitiveSignal(wa.cognitive.primary, 2);
    if (wa.cognitive.secondary) recordCognitiveSignal(wa.cognitive.secondary, 1);
  } else {
    idbPutProgress('cognitive_log', log);
  }
}

function computeCognitiveProfile() {
  const pillarsDef = (typeof COGNITIVE_PILLARS !== 'undefined' && Array.isArray(COGNITIVE_PILLARS)) ? COGNITIVE_PILLARS : [];
  const log = ensureCognitiveLog();
  const missions = (typeof DEEP_LEARNING_DATA !== 'undefined' && DEEP_LEARNING_DATA.missions) || [];
  const webapps = Array.isArray(WEBAPPS_DATA) ? WEBAPPS_DATA : [];
  const preds = appState.deepPredictions || {};
  const refls = appState.deepReflections || {};
  const masteredMap = appState.deepMastered || {};

  const pts = {};
  const ev = {};
  pillarsDef.forEach(p => { pts[p.id] = Number(log.pillarCounts[p.id]) || 0; ev[p.id] = []; });

  // Retroactive / organic signals so existing study activity is reflected fairly
  const masteredMissions = missions.filter(m => masteredMap[m.id]);
  masteredMissions.forEach(m => {
    if (m.cognitive && m.cognitive.primary && pts[m.cognitive.primary] !== undefined) {
      pts[m.cognitive.primary] = Math.max(pts[m.cognitive.primary], 3);
    }
    if (m.cognitive && m.cognitive.secondary && pts[m.cognitive.secondary] !== undefined) {
      pts[m.cognitive.secondary] = Math.max(pts[m.cognitive.secondary], 2);
    }
  });

  const predCount = Object.values(preds).filter(p => p && p.tested).length;
  const revisedCount = Object.values(preds).filter(p => p && p.revised).length;
  const reflEntries = Object.entries(refls)
    .filter(([, r]) => r && typeof r.text === 'string' && r.text.trim().length >= 5)
    .map(([mid, r]) => {
      const m = missions.find(x => x.id === mid);
      return { missionId: mid, missionTitle: m ? m.title : mid, text: r.text.trim(), updatedAt: Number(r.updatedAt) || 0 };
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const focusBlocks = Number(appState.focusSessions) || 0;
  const masteredConceptsCount = Object.keys(appState.mastery || {}).filter(k => appState.mastery[k]).length;

  if (focusBlocks > 0 && pts.deep_focus !== undefined) {
    pts.deep_focus += focusBlocks * 2;
    ev.deep_focus.push(`${focusBlocks} focus block${focusBlocks === 1 ? '' : 's'}`);
  }
  if (masteredConceptsCount > 0 && pts.logical_deduction !== undefined) {
    pts.logical_deduction += Math.min(8, Math.floor(masteredConceptsCount / 3));
    ev.logical_deduction.push(`${masteredConceptsCount} concepts mastered`);
  }
  if (predCount > 0 && ev.scientific_rationality) {
    ev.scientific_rationality.push(`${predCount} prediction${predCount === 1 ? '' : 's'} tested`);
  }
  if (revisedCount > 0 && ev.metacognition) {
    ev.metacognition.push(`${revisedCount} mental-model update${revisedCount === 1 ? '' : 's'}`);
  }
  if (reflEntries.length > 0 && ev.epistemic_curiosity) {
    ev.epistemic_curiosity.push(`${reflEntries.length} reflection${reflEntries.length === 1 ? '' : 's'} logged`);
  }
  const scaffoldCount = Object.keys(log.scaffoldedMissions || {}).length;
  if (scaffoldCount > 0 && ev.step_decomposition) {
    ev.step_decomposition.push(`${scaffoldCount} step-wise scaffold${scaffoldCount === 1 ? '' : 's'}`);
  }
  const labsDoneCount = Object.keys(log.completedLabs || {}).length;
  if (masteredMissions.length > 0 && ev.systems_thinking) {
    ev.systems_thinking.push(`${masteredMissions.length}/${missions.length} frontier missions`);
  }

  const tierFor = (pct) => {
    if (pct >= 75) return 'First-Principles';
    if (pct >= 45) return 'Transferring';
    if (pct >= 15) return 'Practicing';
    return 'Emerging';
  };

  const pillars = pillarsDef.map(p => {
    const raw = Math.round(pts[p.id] || 0);
    // Target ~14 points per pillar for 100% Class VI Mastery Band
    const pct = Math.min(100, Math.round((raw / 14) * 100));
    return {
      ...p,
      points: raw,
      pct,
      tier: tierFor(pct),
      evidence: ev[p.id].length ? ev[p.id].join(' · ') : (raw > 0 ? `${raw} mind-workout pts` : 'Ready to train')
    };
  });

  const sortedHigh = [...pillars].sort((a, b) => b.points - a.points || a.order - b.order);
  const strengths = sortedHigh.filter(p => p.points > 0).slice(0, 2);

  const sortedLow = [...pillars].sort((a, b) => a.points - b.points || a.order - b.order);
  const usedIds = new Set();
  const growthOps = sortedLow.slice(0, 2).map(p => {
    const recMission = missions.find(m => !masteredMap[m.id] && !usedIds.has(m.id) && m.cognitive && (m.cognitive.primary === p.id || m.cognitive.secondary === p.id))
      || missions.find(m => !usedIds.has(m.id) && m.cognitive && (m.cognitive.primary === p.id || m.cognitive.secondary === p.id));
    if (recMission) {
      usedIds.add(recMission.id);
      return { pillar: p, actionType: 'deep', id: recMission.id, title: recMission.title, subtitle: recMission.ncert.label };
    }
    const recLab = webapps.find(w => !usedIds.has(w.id) && w.cognitive && (w.cognitive.primary === p.id || w.cognitive.secondary === p.id));
    if (recLab) {
      usedIds.add(recLab.id);
      return { pillar: p, actionType: 'lab', id: recLab.id, title: recLab.title, path: recLab.path, subtitle: recLab.subject };
    }
    return { pillar: p, actionType: 'focus', id: 'focus', title: '25-Min Deep Focus Session', subtitle: 'Pomodoro Stamina Builder' };
  });

  return {
    pillars,
    strengths,
    growthOps,
    reflections: reflEntries.slice(0, 3),
    totals: { predCount, reflCount: reflEntries.length, labsDoneCount, masteredMissions: masteredMissions.length }
  };
}

/* ============================================================================
 * LOCAL STORAGE HARDENING — EXPORT / RESTORE BACKUP (JSON & .TXT NOTES)
 * ============================================================================ */
function getScratchpadText() {
  try {
    const k = classStorageKey('scratchpad', ACTIVE_CLASS.id);
    const val = localStorage.getItem(k);
    if (val !== null) return val;
    return localStorage.getItem('study_scratchpad_notes') || appState.scratchpad || '';
  } catch (e) {
    return appState.scratchpad || '';
  }
}

function saveScratchpadText(text) {
  const clean = String(text || '');
  appState.scratchpad = clean;
  try {
    localStorage.setItem(classStorageKey('scratchpad', ACTIVE_CLASS.id), clean);
    localStorage.setItem('study_scratchpad_notes', clean);
  } catch (e) {}
  idbPutProgress('scratchpad', clean);
  const mainPad = document.getElementById('scratchpadInput');
  if (mainPad && mainPad.value !== clean) mainPad.value = clean;
  const focusPad = document.getElementById('focusNotesArea');
  if (focusPad && focusPad.value !== clean) focusPad.value = clean;
  const countEl = document.getElementById('scratchpadCharCount');
  if (countEl) countEl.innerText = `${clean.length} characters`;
}

function triggerFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType || 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 200);
}

function exportDevamBackupJson() {
  const payload = {
    schema: 'devam-study-backup-v1',
    exportedAt: new Date().toISOString(),
    classId: ACTIVE_CLASS.id,
    data: {
      scratchpad: getScratchpadText(),
      completedChapters: appState.completedChapters || {},
      mastery: appState.mastery || {},
      conceptStats: appState.conceptStats || {},
      srSchedule: appState.srSchedule || {},
      missedQuizCards: appState.missedQuizCards || [],
      quizAttempts: appState.quizAttempts || [],
      activityLog: appState.activityLog || {},
      lastStudied: appState.lastStudied || null,
      notebookUrls: appState.notebookUrls || {},
      deepMastered: appState.deepMastered || {},
      deepPredictions: appState.deepPredictions || {},
      deepReflections: appState.deepReflections || {},
      cognitiveLog: appState.cognitiveLog || {},
      focusSessions: Number(appState.focusSessions) || 0,
      parentAssigned: appState.parentAssigned || null
    }
  };
  const dateTag = todayIsoKey();
  triggerFileDownload(`devam-class${ACTIVE_CLASS.id}-backup-${dateTag}.json`, JSON.stringify(payload, null, 2), 'application/json');
  if (typeof showToast === 'function') showToast('✓ Full study backup (.json) downloaded!');
}

function exportScratchpadTxt() {
  const notes = getScratchpadText().trim();
  const refls = Object.entries(appState.deepReflections || {})
    .filter(([, r]) => r && r.text && r.text.trim())
    .map(([mid, r]) => `- [${mid}] ${r.text.trim()}`);
  if (!notes && !refls.length) {
    if (typeof showToast === 'function') showToast('Scratchpad and reflections are empty.');
    return;
  }
  const lines = [
    `Devam Study — Class ${ACTIVE_CLASS.roman} Notes Export (${todayIsoKey()})`,
    '============================================================',
    '',
    '## Scratchpad Notes',
    notes || '(none)',
    ''
  ];
  if (refls.length) {
    lines.push('## Deep Learning Curiosity & Reflection Notes', ...refls, '');
  }
  triggerFileDownload(`devam-notes-${todayIsoKey()}.txt`, lines.join('\n'), 'text/plain;charset=utf-8');
  if (typeof showToast === 'function') showToast('✓ Study notes (.txt) downloaded!');
}

function triggerDevamBackupRestore() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || parsed.schema !== 'devam-study-backup-v1' || !parsed.data || typeof parsed.data !== 'object') {
          if (typeof showToast === 'function') showToast('Invalid backup file — please select a Devam .json backup.');
          return;
        }
        const d = parsed.data;
        const map = [
          ['completed', 'completedChapters', d.completedChapters],
          ['mastery', 'mastery', d.mastery],
          ['concept_stats', 'conceptStats', d.conceptStats],
          ['sr_schedule', 'srSchedule', d.srSchedule],
          ['missed_quiz_cards', 'missedQuizCards', d.missedQuizCards],
          ['quiz_attempts', 'quizAttempts', d.quizAttempts],
          ['activity_log', 'activityLog', d.activityLog],
          ['last_studied', 'lastStudied', d.lastStudied],
          ['notebook_urls', 'notebookUrls', d.notebookUrls],
          ['deep_mastered', 'deepMastered', d.deepMastered],
          ['deep_predictions', 'deepPredictions', d.deepPredictions],
          ['deep_reflections', 'deepReflections', d.deepReflections],
          ['cognitive_log', 'cognitiveLog', d.cognitiveLog],
          ['focus_sessions', 'focusSessions', d.focusSessions],
          ['parent_assigned', 'parentAssigned', d.parentAssigned]
        ];
        map.forEach(([shortKey, prop, val]) => {
          if (val !== undefined && val !== null) {
            appState[prop] = val;
            idbPutProgress(shortKey, val);
          }
        });
        if (typeof d.scratchpad === 'string') {
          saveScratchpadText(d.scratchpad);
        }
        if (typeof renderViewForTab === 'function' && appState.activeTab) {
          renderViewForTab(appState.activeTab, true);
        }
        if (typeof showToast === 'function') showToast('✓ Study notes & Revise mastery restored from backup!');
      } catch (err) {
        if (typeof showToast === 'function') showToast('Could not read backup file (invalid JSON).');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}


// Theme & Student Neon Skin Management
const STUDENT_SKINS = [
  { id: 'cyber', label: 'Cyber', fullName: 'Cyber Neon (Cyan → Violet)', theme: 'dark', themeColor: '#070914' },
  { id: 'aurora', label: 'Aurora', fullName: 'Aurora Neon (Emerald → Sky)', theme: 'dark', themeColor: '#061014' },
  { id: 'sunset', label: 'Sunset', fullName: 'Sunset Neon (Amber → Magenta)', theme: 'dark', themeColor: '#110914' },
  { id: 'slate', label: 'Slate Grey', fullName: 'Slate Grey (Soft Charcoal)', theme: 'dark', themeColor: '#181a1f' }
];

function isSnowfallActive() {
  try { return localStorage.getItem('devam_snowfall_on') === '1'; } catch (e) { return false; }
}

function applySnowfall(active) {
  let canvas = document.getElementById('devamSnowCanvas');
  if (!active) {
    if (canvas) canvas.remove();
    if (window._devamSnowRaf) { cancelAnimationFrame(window._devamSnowRaf); window._devamSnowRaf = null; }
    return;
  }
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'devamSnowCanvas';
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2;opacity:0.4;';
    document.body.appendChild(canvas);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize();
  const flakes = Array.from({ length: 30 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 0.7 + Math.random() * 1.1,
    vy: 0.35 + Math.random() * 0.65,
    vx: (Math.random() - 0.5) * 0.3
  }));
  if (window._devamSnowRaf) cancelAnimationFrame(window._devamSnowRaf);
  const tick = () => {
    if (!document.getElementById('devamSnowCanvas')) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
    ctx.beginPath();
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
      if (f.x > canvas.width) f.x = 0;
      if (f.x < 0) f.x = canvas.width;
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }
    ctx.fill();
    window._devamSnowRaf = requestAnimationFrame(tick);
  };
  tick();
}

function toggleSnowfall() {
  const next = !isSnowfallActive();
  try { localStorage.setItem('devam_snowfall_on', next ? '1' : '0'); } catch (e) {}
  applySnowfall(next);
  if (typeof renderIveHome === 'function' && appState.activeTab === 'home') renderIveHome();
  if (typeof showToast === 'function') showToast(next ? '❄️ Gentle snowfall enabled' : 'Snowfall turned off');
}

if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    if (isSnowfallActive()) applySnowfall(true);
  });
}

function applySkin(skinId, silent = false) {
  const valid = STUDENT_SKINS.find(s => s.id === skinId) || STUDENT_SKINS[0];
  appState.skin = valid.id;
  if (valid.id !== 'daylight') {
    try { localStorage.setItem('study_last_neon_skin', valid.id); } catch (e) {}
  }
  document.documentElement.setAttribute('data-skin', valid.id);
  try { localStorage.setItem('study_skin_ive_v2', valid.id); } catch (e) {}

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', valid.themeColor);

  applyTheme(valid.theme);
  if (!silent) {
    renderIveHome();
    if (typeof showToast === 'function') {
      showToast(`Theme switched to ${valid.fullName}`);
    }
  }
}

function applyTheme(theme) {
  appState.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('study_theme_ive_v2', theme);
  localStorage.setItem('study_theme_v6', theme);
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.innerHTML = `<span>${theme === 'dark' ? 'Light' : 'Dark'}</span>`;
  }
  renderIveMore();
}

function toggleTheme() {
  if (appState.skin === 'daylight') {
    const lastNeon = localStorage.getItem('study_last_neon_skin') || 'cyber';
    applySkin(lastNeon);
  } else {
    applySkin('daylight');
  }
}

function cycleSkin() {
  const idx = STUDENT_SKINS.findIndex(s => s.id === (appState.skin || 'cyber'));
  const next = STUDENT_SKINS[(idx + 1) % STUDENT_SKINS.length] || STUDENT_SKINS[0];
  applySkin(next.id);
}

// ---------------------------------------------------------------------------
// JONY IVE v2 5-DESTINATION ROUTER & FOCUS MODE (REAL PUSHSTATE DEEP LINKS)
// ---------------------------------------------------------------------------

let toastTimer = null;
function showToast(message) {
  let toast = document.getElementById('suaveToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'suaveToast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" stroke-width="2">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
    <span>${escapeHtml(message)}</span>
  `;

  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 3000);
}

// Utilities
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeJs(str) {
  if (!str) return '';
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}


// Class switcher & class-specific labels
