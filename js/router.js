const DEST_TO_TAB = {
  home: 'home',
  learn: 'learn',
  practice: 'practice',
  revise: 'concepts',
  more: 'more'
};

const TAB_TO_DEST = {
  home: 'home',
  learn: 'learn',
  chapter: 'learn',
  lessons: 'learn',
  curriculum: 'learn',
  videos: 'learn',
  practice: 'practice',
  quiz: 'practice',
  papers: 'practice',
  quest: 'practice',
  webapps: 'practice',
  deep: 'learn',
  concepts: 'revise',
  more: 'more',
  formulas: 'more',
  notebook: 'more',
  exams: 'more',
  focus: 'practice',
  parent: 'more'
};

const FOCUS_MODE_TABS = new Set(['quiz', 'papers']);
const renderedTabs = new Set();
let isHandlingRoutePop = false;
let lastRoutedHash = null;

function renderViewForTab(tabId, force = false) {
  if (!force && renderedTabs.has(tabId)) return;
  renderedTabs.add(tabId);

  if (tabId === 'home') renderIveHome();
  else if (tabId === 'learn') renderIveLearn();
  else if (tabId === 'practice') renderIvePractice();
  else if (tabId === 'more') renderIveMore();
  else if (tabId === 'concepts') renderConceptHub(appState.conceptCategory || 'ALL');
  else if (tabId === 'quest') renderQuest();
  else if (tabId === 'curriculum') {
    renderCurriculum();
    renderQuestBanner();
  } else if (tabId === 'videos') renderVideos(appState.videoCategory || 'ALL');
  else if (tabId === 'formulas') renderFormulas(appState.formulaCategory || 'ALL', appState.formulaSearchQuery || '');
  else if (tabId === 'notebook') renderNotebookStudio();
  else if (tabId === 'webapps') renderWebapps();
  else if (tabId === 'deep') renderDeepLearningLab();
  else if (tabId === 'exams') renderExamSchedule();
  else if (tabId === 'focus') renderFocusMode();
  else if (tabId === 'parent') renderParentMode();
  else if (tabId === 'papers') {
    if (!renderedTabs.has('samplePapers')) {
      renderSamplePapers();
      renderedTabs.add('samplePapers');
    }
    renderAnnualPaperStudio();
  } else if (tabId === 'chapter') renderChapterPage();
  else if (tabId === 'quiz' && !activeQuiz.questions.length) {
    startQuiz(activeQuiz.subjectId || 'SCIENCE', activeQuiz.chapterNum || null);
  }
}

function navigateToDestination(dest) {
  const targetTab = DEST_TO_TAB[dest] || 'home';
  appState.activeDest = dest;
  if (dest === 'more') appState.showCoverageReport = false;
  switchTab(targetTab);
}

function syncParentAndBackUI(tabId) {
  const isParentAuth = Boolean(typeof isParentModeUnlocked === 'function' && isParentModeUnlocked() && appState.parentMode);
  if (!isParentAuth && appState.parentMode) {
    appState.parentMode = false;
    document.body.classList.remove('parent-mode-active');
  }
  const mount = document.getElementById('parentContextMount');
  if (mount) {
    const shouldShowBanner = isParentAuth && tabId !== 'parent' && !FOCUS_MODE_TABS.has(tabId);
    if (shouldShowBanner) {
      if (!document.getElementById('parentContextBanner')) {
        mount.innerHTML = `
          <div id="parentContextBanner" class="parent-context-banner" role="region" aria-label="Parent view active">
            <div class="parent-context-left">
              <span class="parent-context-dot" aria-hidden="true"></span>
              <span><strong>Parent View Active</strong> · Inspecting student workspace</span>
            </div>
            <div class="parent-context-actions">
              <button class="btn-suave" style="padding:4px 10px;font-size:12px;" onclick="switchTab('parent')">← Command Center</button>
              <button class="btn-suave primary" style="padding:4px 10px;font-size:12px;" onclick="toggleParentMode(false)">Exit to Student</button>
            </div>
          </div>
        `;
      }
    } else if (mount.innerHTML) {
      mount.innerHTML = '';
    }
  }
  const railRoleBtn = document.getElementById('railParentToggleBtn');
  if (railRoleBtn) {
    railRoleBtn.classList.toggle('active', isParentAuth);
    railRoleBtn.setAttribute('aria-pressed', isParentAuth ? 'true' : 'false');
  }
  document.querySelectorAll('.ive-back-link[data-back-default]').forEach(btn => {
    if (isParentAuth && appState.previousTab === 'parent') {
      btn.textContent = '‹ Command Center';
    } else if (appState.previousTab === 'home') {
      btn.textContent = '‹ Home';
    } else {
      btn.textContent = `‹ ${btn.dataset.backDefault}`;
    }
  });
}

function goBackSmart(fallbackDest) {
  if (appState.previousTab === 'parent') {
    switchTab('parent');
    return;
  }
  if (appState.previousTab === 'home') {
    switchTab('home');
    return;
  }
  if (appState.previousTab === 'chapter' && appState.currentChapter) {
    switchTab('chapter');
    return;
  }
  navigateToDestination(fallbackDest || 'home');
}

function exitFocusView(fallbackDest) {
  if (appState.previousTab === 'parent') {
    switchTab('parent');
    return;
  }
  if (appState.previousTab === 'home') {
    switchTab('home');
    return;
  }
  if (appState.previousTab === 'focus') {
    switchTab('focus');
    return;
  }
  const dest = fallbackDest || appState.previousDest || 'home';
  if (appState.previousTab === 'chapter' || appState.activeTab === 'chapter' || (dest === 'learn' && appState.currentChapter)) {
    switchTab('chapter');
    return;
  }
  navigateToDestination(dest);
}

function openSubjectInLearn(subjectId) {
  appState.learnSubjectId = subjectId;
  renderIveLearn();
  switchTab('learn');
}

function openCoverageReportInMore() {
  appState.showCoverageReport = true;
  switchTab('more');
}

function handleHashRoute() {
  const currentHash = window.location.hash || '';
  const raw = currentHash.replace(/^#\/?/, '').trim();
  if (!raw) return;
  if (currentHash === lastRoutedHash) return;
  lastRoutedHash = currentHash;
  isHandlingRoutePop = true;
  try {
    const parts = raw.split('/');
    const head = (parts[0] || '').toLowerCase();
    const arg1 = (parts[1] || '').toUpperCase();
    const arg2 = (parts[2] || '').toLowerCase();

    if (head === 'home') {
      switchTab('home', true);
    } else if (head === 'learn') {
      if (arg1 && SUBJECTS.some(s => s.id === arg1)) {
        appState.learnSubjectId = arg1;
        if (arg2.startsWith('ch')) {
          const chNum = parseInt(arg2.replace('ch', ''), 10) || 1;
          openChapter(arg1, chNum);
          return;
        }
      }
      renderIveLearn();
      switchTab('learn', true);
    } else if (head === 'practice') {
      switchTab('practice', true);
    } else if (head === 'quiz') {
      const qSub = (arg1 && SUBJECTS.some(s => s.id === arg1)) ? arg1 : (activeQuiz.subjectId || 'SCIENCE');
      const qCh = arg2.startsWith('ch') ? (parseInt(arg2.replace('ch', ''), 10) || null) : (['PA1', 'PA2', 'MIDTERM', 'ANNUAL'].includes(arg2.toUpperCase()) ? arg2.toUpperCase() : null);
      if (!activeQuiz.questions.length || activeQuiz.subjectId !== qSub || activeQuiz.chapterNum !== qCh) {
        startQuiz(qSub, qCh);
      } else {
        switchTab('quiz', true);
      }
    } else if (head === 'exam') {
      const eSub = (arg1 && EXAM_BLUEPRINTS[arg1]) ? arg1 : 'SCIENCE';
      openAnnualPaperStudio(eSub);
    } else if (head === 'revise') {
      if (arg1 && (arg1 === 'ALL' || SUBJECTS.some(s => s.id === arg1))) {
        appState.conceptCategory = arg1;
      }
      switchTab('concepts', true);
    } else if (head === 'more') {
      appState.showCoverageReport = (parts[1] || '').toLowerCase() === 'coverage';
      switchTab('more', true);
    } else if (head === 'formulas') {
      switchTab('formulas', true);
    } else if (head === 'quest') {
      switchTab('quest', true);
    } else if (head === 'labs') {
      switchTab('webapps', true);
    } else if (head === 'deep') {
      const mid = (parts[1] || '').trim();
      if (mid && DEEP_LEARNING_DATA.missions && DEEP_LEARNING_DATA.missions.some(m => m.id === mid)) {
        appState.activeDeepMissionId = mid;
      }
      switchTab('deep', true);
    } else if (head === 'exams') {
      switchTab('exams', true);
    } else if (head === 'focus') {
      switchTab('focus', true);
    } else if (head === 'parent') {
      switchTab('parent', true);
    } else if (head === 'curriculum') {
      switchTab('curriculum', true);
    } else if (head === 'videos') {
      switchTab('videos', true);
    } else if (head === 'notebook') {
      switchTab('notebook', true);
    }
  } finally {
    isHandlingRoutePop = false;
  }
}

function buildRouteHashForState(tabId) {
  const dest = TAB_TO_DEST[tabId] || 'home';
  if (tabId === 'chapter' && appState.currentChapter) {
    return `#/learn/${appState.currentChapter.subjectId.toLowerCase()}/ch${appState.currentChapter.chapterNum}`;
  }
  if (tabId === 'learn' && appState.learnSubjectId) {
    return `#/learn/${appState.learnSubjectId.toLowerCase()}`;
  }
  if (tabId === 'deep') {
    return appState.activeDeepMissionId ? `#/deep/${appState.activeDeepMissionId}` : '#/deep';
  }
  if (tabId === 'quiz') {
    const s = (activeQuiz.subjectId || 'science').toLowerCase();
    const chVal = activeQuiz.chapterNum;
    if (!chVal) return `#/quiz/${s}`;
    const upper = String(chVal).toUpperCase();
    if (['PA1', 'PA2', 'MIDTERM', 'ANNUAL'].includes(upper)) {
      return `#/quiz/${s}/${upper.toLowerCase()}`;
    }
    return `#/quiz/${s}/ch${chVal}`;
  }
  if (tabId === 'papers') {
    return `#/exam/${(annualPaperState.subjectId || 'science').toLowerCase()}`;
  }
  if (tabId === 'more' && appState.showCoverageReport) {
    return '#/more/coverage';
  }
  if (tabId === 'formulas') return '#/formulas';
  if (tabId === 'quest') return '#/quest';
  if (tabId === 'webapps') return '#/labs';
  if (tabId === 'exams') return '#/exams';
  if (tabId === 'focus') return '#/focus';
  if (tabId === 'parent') return '#/parent';
  if (tabId === 'curriculum') return '#/curriculum';
  if (tabId === 'videos') return '#/videos';
  if (tabId === 'notebook') return '#/notebook';
  return `#/${dest}`;
}

const DEVAM_LOCKS_ENABLED = false;
const SECTION_ACCESS_PASSCODE = '7799';
const DEEP_LEARNING_PASSCODE = 'Madhav_99';
const PARENT_MODE_PASSCODE = 'Madhav_99';

function isSectionAccessUnlocked() {
  if (!DEVAM_LOCKS_ENABLED) return true;
  try { return sessionStorage.getItem('devam_section_unlocked') === '1'; } catch (e) { return false; }
}

function isDeepLearningUnlocked() {
  if (!DEVAM_LOCKS_ENABLED) return true;
  try { return sessionStorage.getItem('devam_deep_unlocked') === '1'; } catch (e) { return false; }
}

function isParentModeUnlocked() {
  if (!DEVAM_LOCKS_ENABLED) return true;
  try { return sessionStorage.getItem('devam_parent_unlocked') === '1'; } catch (e) { return false; }
}

function lockDevamSections() {
  try {
    sessionStorage.removeItem('devam_section_unlocked');
    sessionStorage.removeItem('devam_deep_unlocked');
    sessionStorage.removeItem('devam_parent_unlocked');
    localStorage.setItem('study_parent_mode', 'false');
  } catch (e) {}
  appState.parentMode = false;
  document.body.classList.remove('parent-mode-active');
  const parentMount = document.getElementById('parentContextMount');
  if (parentMount) parentMount.innerHTML = '';
  const parentPage = document.getElementById('iveParentPage');
  if (parentPage) parentPage.innerHTML = '';
  if (typeof syncAvatarSwipeSwitcher === 'function') syncAvatarSwipeSwitcher(0);
  if (appState.activeTab !== 'home') {
    switchTab('home');
  } else {
    renderViewForTab('home', true);
  }
  if (typeof showToast === 'function') showToast('🔒 App locked — passcode required to enter sections');
}

const VIEW_UNMOUNT_TARGETS = {
  home: ['iveHomePage'],
  learn: ['iveLearnPage'],
  practice: ['ivePracticePage'],
  deep: ['deepLearningPage'],
  more: ['iveMorePage'],
  focus: ['iveFocusPage'],
  parent: ['iveParentPage'],
  curriculum: ['subjectsContainer'],
  lessons: ['lessonsGrid'],
  quest: ['questPage'],
  chapter: ['chapterPage'],
  videos: ['videosContainer'],
  formulas: ['formulasMasterContainer'],
  papers: ['annualPaperStudioWrap', 'samplePapersContainer'],
  webapps: ['webappsContainer'],
  exams: ['examScheduleContainer'],
  quiz: ['quizCardContainer'],
  concepts: ['conceptCardsGrid', 'conceptPdfMount', 'conceptVideoContent']
};

function unmountInactiveViews(activeTabId) {
  if (typeof stopStudySpeech === 'function') stopStudySpeech();
  if (activeTabId !== 'focus') {
    window._focusYtOpen = false;
  }
  if (activeTabId !== 'chapter') {
    appState.chapterVideoPlaying = false;
  }
  if (activeTabId !== 'concepts') {
    const panel = document.getElementById('conceptDetailPanel');
    if (panel) panel.style.display = 'none';
    appState.activeConceptDetail = null;
  }
  Object.keys(VIEW_UNMOUNT_TARGETS).forEach(tabKey => {
    if (tabKey === activeTabId) return;
    renderedTabs.delete(tabKey);
    if (tabKey === 'papers') renderedTabs.delete('samplePapers');
    VIEW_UNMOUNT_TARGETS[tabKey].forEach(elId => {
      const node = document.getElementById(elId);
      if (!node || !node.innerHTML) return;
      // Pause any embedded HTML5 media before removing nodes
      node.querySelectorAll('video, audio').forEach(m => { try { m.pause(); m.removeAttribute('src'); m.load(); } catch (_) {} });
      node.innerHTML = '';
    });
  });
}

function promptDevamLock({ title, subtitle, placeholder, inputMode, expectedCode, storageKey, onUnlock, onCancel }) {
  const existing = document.getElementById('devamLockBackdrop');
  if (existing) existing.remove();

  const backdrop = document.createElement('div');
  backdrop.id = 'devamLockBackdrop';
  backdrop.className = 'devam-lock-backdrop';
  backdrop.innerHTML = `
    <div class="devam-lock-modal" role="dialog" aria-modal="true" aria-labelledby="devamLockTitle">
      <div class="devam-lock-icon">🔒</div>
      <h3 class="devam-lock-title" id="devamLockTitle">${escapeHtml(title)}</h3>
      <p class="devam-lock-sub">${escapeHtml(subtitle)}</p>
      <input type="password" class="devam-lock-input" id="devamLockInput" autocomplete="off" inputmode="${inputMode || 'text'}" placeholder="${escapeHtml(placeholder || 'Enter passcode')}" />
      <div class="devam-lock-err" id="devamLockErr"></div>
      <div class="devam-lock-actions">
        <button type="button" class="btn-suave" id="devamLockCancelBtn">Cancel</button>
        <button type="button" class="btn-suave primary" id="devamLockSubmitBtn">Unlock ›</button>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const modal = backdrop.querySelector('.devam-lock-modal');
  const input = document.getElementById('devamLockInput');
  const errEl = document.getElementById('devamLockErr');

  const closeModal = (cancelled) => {
    backdrop.remove();
    if (cancelled && typeof onCancel === 'function') onCancel();
  };

  const tryUnlock = () => {
    const val = (input.value || '').trim();
    if (val === expectedCode) {
      try { sessionStorage.setItem(storageKey, '1'); } catch (e) {}
      closeModal(false);
      if (typeof onUnlock === 'function') onUnlock();
    } else {
      errEl.textContent = 'Incorrect passcode. Please try again.';
      modal.classList.remove('shake');
      void modal.offsetWidth;
      modal.classList.add('shake');
      input.select();
    }
  };

  document.getElementById('devamLockSubmitBtn').addEventListener('click', tryUnlock);
  document.getElementById('devamLockCancelBtn').addEventListener('click', () => closeModal(true));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal(true);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      tryUnlock();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(true);
    }
  });
  setTimeout(() => { if (input) input.focus(); }, 30);
}

function switchTab(tabId, skipHashUpdate = false) {
  if (tabId !== 'home' && !isSectionAccessUnlocked()) {
    if (!appState.activeTab) {
      appState.activeTab = 'home';
      document.getElementById('view-home')?.classList.add('active');
      renderViewForTab('home', true);
    }
    promptDevamLock({
      title: 'Section Access Locked',
      subtitle: 'Enter the 4-digit access PIN to leave Home and open this section.',
      placeholder: 'Enter PIN',
      inputMode: 'numeric',
      expectedCode: SECTION_ACCESS_PASSCODE,
      storageKey: 'devam_section_unlocked',
      onUnlock: () => switchTab(tabId, skipHashUpdate),
      onCancel: () => {
        if (!appState.activeTab || appState.activeTab !== 'home') {
          switchTab('home', true);
        }
      }
    });
    return;
  }

  if (tabId === 'deep' && !isDeepLearningUnlocked()) {
    if (!appState.activeTab) {
      appState.activeTab = 'home';
      document.getElementById('view-home')?.classList.add('active');
      renderViewForTab('home', true);
    }
    promptDevamLock({
      title: 'Deep Learning Lab Locked',
      subtitle: 'Enter the Deep Learning passcode to access advanced aerospace & AI missions.',
      placeholder: 'Enter passcode',
      inputMode: 'text',
      expectedCode: DEEP_LEARNING_PASSCODE,
      storageKey: 'devam_deep_unlocked',
      onUnlock: () => switchTab(tabId, skipHashUpdate),
      onCancel: () => {
        if (!appState.activeTab || appState.activeTab === 'deep') {
          switchTab('home', true);
        }
      }
    });
    return;
  }

  if (tabId === 'parent' && !isParentModeUnlocked()) {
    if (!appState.activeTab) {
      appState.activeTab = 'home';
      const homeSec = document.getElementById('view-home');
      if (homeSec) { homeSec.hidden = false; homeSec.classList.add('active'); }
      renderViewForTab('home', true);
    }
    promptDevamLock({
      title: 'Parent Command Center Locked',
      subtitle: 'Enter the Parent passcode to access academic diagnostics and controls.',
      placeholder: 'Enter parent passcode',
      inputMode: 'text',
      expectedCode: PARENT_MODE_PASSCODE,
      storageKey: 'devam_parent_unlocked',
      onUnlock: () => {
        appState.parentMode = true;
        try { localStorage.setItem('study_parent_mode', 'true'); } catch (e) {}
        document.body.classList.add('parent-mode-active');
        if (typeof syncAvatarSwipeSwitcher === 'function') syncAvatarSwipeSwitcher(1);
        switchTab('parent', skipHashUpdate);
      },
      onCancel: () => {
        appState.parentMode = false;
        document.body.classList.remove('parent-mode-active');
        if (typeof syncAvatarSwipeSwitcher === 'function') syncAvatarSwipeSwitcher(0);
        if (!appState.activeTab || appState.activeTab === 'parent') {
          switchTab('home', true);
        }
      }
    });
    return;
  }

  if (appState.activeTab && appState.activeTab !== tabId && !FOCUS_MODE_TABS.has(tabId)) {
    appState.previousTab = appState.activeTab;
    appState.previousDest = TAB_TO_DEST[appState.activeTab] || 'home';
  }
  appState.activeTab = tabId;
  const dest = TAB_TO_DEST[tabId] || 'home';
  appState.activeDest = dest;

  // Unmount inactive views, iframes & media embeds to save memory and prevent background playback
  unmountInactiveViews(tabId);

  // Auto-clear Zen fullscreen whenever leaving Focus Mode or Deep Lab so navigation rail never gets stuck hidden
  if (tabId !== 'focus') {
    document.body.classList.remove('focus-zen-active');
    if (typeof focusState !== 'undefined') focusState.zenMode = false;
  }
  if (tabId !== 'deep') {
    document.body.classList.remove('deep-focus-active');
    appState.deepFocusMode = false;
  }

  // Toggle Focus Mode (hides left rail / bottom bar during Quiz & Exam Paper sessions)
  document.body.classList.toggle('ive-focus-mode', FOCUS_MODE_TABS.has(tabId));
  syncParentAndBackUI(tabId);

  // Highlight active destination in 5-item rail
  document.querySelectorAll('.ive-rail-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.dest === dest);
  });

  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.view-section').forEach(s => {
    s.classList.remove('active');
    s.hidden = true;
  });

  const tabBtn = document.getElementById(`nav-tab-${tabId}`);
  const viewSec = document.getElementById(`view-${tabId}`);
  if (tabBtn) tabBtn.classList.add('active');
  if (viewSec) {
    viewSec.hidden = false;
    viewSec.classList.add('active');
  }

  renderViewForTab(tabId, true);

  if (!skipHashUpdate && !isHandlingRoutePop) {
    const newHash = buildRouteHashForState(tabId);
    lastRoutedHash = newHash;
    if (window.location.hash !== newHash) {
      history.pushState({ tabId, hash: newHash }, '', newHash);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initNavigation() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabTarget = tab.getAttribute('data-tab');
      if (tabTarget) switchTab(tabTarget);
    });
  });
}

// ---------------------------------------------------------------------------
// JONY IVE v2 SCREEN RENDERERS: HOME · LEARN · PRACTICE · MORE
// ---------------------------------------------------------------------------

// GLOBAL SEARCH & FILTER
// ---------------------------------------------------------------------------
function initSearch() {
  const input = document.getElementById('globalSearchInput');
  if (!input) return;

  input.addEventListener('input', (e) => {
    appState.searchQuery = e.target.value;
    renderedTabs.delete('curriculum');
    renderedTabs.delete('samplePapers');
    renderedTabs.delete('concepts');
    if (appState.activeTab === 'curriculum') renderViewForTab('curriculum', true);
    else if (appState.activeTab === 'papers') {
      renderSamplePapers();
      renderedTabs.add('samplePapers');
    } else if (appState.activeTab === 'concepts') {
      renderViewForTab('concepts', true);
    }
  });
}

// ---------------------------------------------------------------------------
// TOAST NOTIFICATIONS
// ---------------------------------------------------------------------------

function initClassSwitcher() {
  const cls = ACTIVE_CLASS;
  document.title = `Master Study App — ${cls.label} Academic Suite`;
  document.querySelectorAll('[data-class-roman]').forEach(el => { el.textContent = el.dataset.classRoman.replace('{roman}', cls.roman); });
  document.querySelectorAll('[data-class-text]').forEach(el => {
    el.textContent = el.dataset.classText.replace('{label}', cls.label).replace('{session}', cls.session);
  });

  const select = document.getElementById('classSelect');
  if (!select) return;
  select.innerHTML = CLASS_REGISTRY.map(c => {
    const ready = c.available && CLASS_DATA[c.id];
    return `<option value="${c.id}" ${c.id === cls.id ? 'selected' : ''} ${ready ? '' : 'disabled'}>${c.label}${ready ? '' : ' (coming soon)'}</option>`;
  }).join('');
  select.addEventListener('change', () => setActiveClass(select.value));
}

// ---------------------------------------------------------------------------
// Concepts: key ideas per chapter, with self-checks and mastery tracking

// GLOBAL SWIPE ENGINE (Touch Swipe + Drag + Keyboard ← / →)
// ---------------------------------------------------------------------------
function handleGlobalSwipeStep(delta) {
  const readerOpen = document.getElementById('readerModal')?.classList.contains('active');
  const videoOpen = document.getElementById('geminiVideoModal')?.classList.contains('active');
  if (readerOpen || videoOpen) return;

  if (appState.activeTab === 'curriculum' && appState.subjectViewMode === 'swipe') {
    stepSubjectSwipe(delta);
  } else if (appState.activeTab === 'concepts' && appState.conceptViewMode === 'swipe' && !appState.activeConceptDetail) {
    stepConceptSwipe(delta);
  } else if (appState.activeTab === 'chapter' && appState.currentChapter) {
    const sub = SUBJECTS.find(s => s.id === appState.currentChapter.subjectId);
    if (!sub) return;
    const nextCh = appState.currentChapter.chapterNum + delta;
    if (nextCh >= 1 && nextCh <= sub.count) {
      openChapter(sub.id, nextCh);
    }
  }
}

function initTouchSwipeNavigation() {
  let startX = 0;
  let startY = 0;
  let tracking = false;

  document.addEventListener('touchstart', (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    if (e.target.closest('.subject-scroll-snap-track, .chapter-swipe-rail, .swipe-pill-strip, .nav-tabs, input, textarea, select')) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      handleGlobalSwipeStep(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

// ---------------------------------------------------------------------------
// UX P1: Single-Row Minimalist Segmented Navigation + Chapter Study + Quest
// ---------------------------------------------------------------------------
const NAV_GROUPS = [
  { id: 'study', label: 'Study', icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>', tabs: ['curriculum', 'videos', 'notebook'], also: ['lessons', 'chapter'] },
  { id: 'practice', label: 'Practice', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>', tabs: ['concepts', 'quiz', 'quest', 'papers'], also: [] },
  { id: 'tools', label: 'Reference & Labs', icon: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="9" y1="9" x2="15" y2="15"></line><line x1="15" y1="9" x2="9" y2="15"></line>', tabs: ['formulas', 'webapps'], also: [] },
  { id: 'exams', label: 'Exams', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>', tabs: ['exams'], also: [] }
];

function navGroupFor(tabId) {
  return NAV_GROUPS.find(g => g.tabs.includes(tabId) || g.also.includes(tabId)) || NAV_GROUPS[0];
}

function buildGroupNav() {
  const tabs = document.querySelector('.nav-tabs');
  if (!tabs || document.getElementById('navGroups')) return;
  const bar = document.createElement('div');
  bar.id = 'navGroups';
  bar.className = 'nav-groups';
  bar.setAttribute('role', 'tablist');
  bar.innerHTML = NAV_GROUPS.map(g => `
    <button class="nav-group-btn" id="nav-group-${g.id}" data-group="${g.id}" role="tab">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${g.icon}</svg>
      <span>${g.label}</span>
    </button>`).join('');
  tabs.parentNode.insertBefore(bar, tabs);
  bar.querySelectorAll('.nav-group-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = NAV_GROUPS.find(x => x.id === btn.dataset.group);
      switchTab(g.tabs[0]);
    });
  });
  document.querySelectorAll('.nav-tab').forEach(t => {
    t.dataset.group = navGroupFor(t.dataset.tab).id;
  });
  NAV_GROUPS.forEach(g => g.tabs.forEach(id => {
    const t = document.getElementById(`nav-tab-${id}`);
    if (t) tabs.appendChild(t);
  }));
}

function updateGroupNav(tabId) {
  const group = navGroupFor(tabId);
  document.body.dataset.navGroup = group.id;
  document.querySelectorAll('.nav-group-btn').forEach(b => b.classList.toggle('active', b.dataset.group === group.id));
  document.querySelectorAll('.nav-tab').forEach(t => { t.hidden = t.dataset.group !== group.id; });
  const tabsRow = document.querySelector('.nav-tabs');
  if (tabsRow) tabsRow.hidden = group.tabs.length < 2;
  // Inside a subject or chapter, keep "Subjects" highlighted
  if (group.also.includes(tabId)) {
    const home = document.getElementById(`nav-tab-${group.tabs[0]}`);
    if (home) home.classList.add('active');
  }
}

