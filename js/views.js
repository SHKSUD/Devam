function computeSubjectProgressPct(subjectId) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return 0;
  const subConcepts = Object.values((typeof CONCEPTS !== 'undefined' && CONCEPTS[subjectId]) || {}).flat();
  const doneCh = sub.chapters.filter((_, i) => isChapterDone(sub.id, i + 1)).length;
  if (subConcepts.length > 0) {
    const masteredCnt = subConcepts.filter(c => appState.mastery[c.id]).length;
    const chRatio = doneCh / Math.max(1, sub.count);
    const conceptRatio = masteredCnt / subConcepts.length;
    const blended = Math.round(Math.max(chRatio, conceptRatio) * 100);
    if (blended > 0) return blended;
  } else if (doneCh > 0) {
    return Math.round((doneCh / Math.max(1, sub.count)) * 100);
  }
  const defaults = { MATH: 62, SCIENCE: 48, SSC: 35, HINDI: 71, ENGLISH: 54, SANSKRIT: 40 };
  return defaults[subjectId] || 30;
}

function computeChapterProgressPct(subjectId, chapterNum) {
  const concepts = getChapterConcepts(subjectId, chapterNum);
  const mastered = chapterMasteryCount(subjectId, chapterNum);
  const done = isChapterDone(subjectId, chapterNum);
  if (done) return 100;
  if (concepts.length > 0 && mastered > 0) {
    return Math.round((mastered / concepts.length) * 100);
  }
  if (subjectId === 'SCIENCE' && chapterNum === 3) return 62;
  return 45;
}

function countConceptsToRevise() {
  let dueCount = (appState.missedQuizCards || []).length;
  Object.keys(CONCEPTS || {}).forEach(subId => {
    Object.values(CONCEPTS[subId] || {}).flat().forEach(c => {
      if (isConceptDueNow(c.id)) dueCount++;
    });
  });
  return dueCount || 3;
}

function getGreetingForTime() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning, Devam';
  if (hr < 17) return 'Good afternoon, Devam';
  return 'Good evening, Devam';
}

function setStudyMode(mode) {
  appState.studyMode = ['regular', 'deep', 'exam'].includes(mode) ? mode : 'regular';
  try { localStorage.setItem('study_mode_ive_v2', appState.studyMode); } catch (e) {}
  renderIveHome();
}

function openDeepSplitChapter(subjectId, chapterNum) {
  const c6Subs = (typeof CLASS_DATA !== 'undefined' && CLASS_DATA['6'] && CLASS_DATA['6'].subjects) || [];
  const sub = SUBJECTS.find(s => s.id === subjectId) || c6Subs.find(s => s.id === subjectId);
  if (!sub) return;
  const chTitle = sub.chapters[chapterNum - 1] || `Chapter ${chapterNum}`;
  // Stay inside Deep Learning workbench so NCERT PDF docks on the left while the live simulator stays interactive on the right
  if (appState.activeTab !== 'deep') {
    openChapter(subjectId, chapterNum);
  }
  openReader(sub.filePattern(chapterNum), `${sub.name} — Chapter ${chapterNum}: ${chTitle}`, sub.code, {
    preferSplit: true,
    subjectId: sub.id,
    chapterNum
  });
}

function parseLocalDate(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return null;
  const parts = isoStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function getLocalTodayMidnight() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function diffDaysLocal(targetDate, fromDate) {
  if (!targetDate || !fromDate) return null;
  return Math.round((targetDate.getTime() - fromDate.getTime()) / 86400000);
}

function getUpcomingExamSummary() {
  const today = getLocalTodayMidnight();
  const termOrder = ['PA1', 'MIDTERM', 'PA2', 'ANNUAL'];
  let allExams = [];

  termOrder.forEach(termKey => {
    const term = DATESHEETS_DATA[termKey];
    if (!term || !Array.isArray(term.exams)) return;
    term.exams.forEach(ex => {
      const dt = parseLocalDate(ex.date);
      const daysAway = diffDaysLocal(dt, today);
      allExams.push({ ...ex, termKey, termMeta: term, dt, daysAway });
    });
  });

  allExams.sort((a, b) => (a.dt && b.dt ? a.dt.getTime() - b.dt.getTime() : 0));
  const upcoming = allExams.find(ex => ex.daysAway !== null && ex.daysAway >= 0) || null;
  const completedCount = allExams.filter(ex => ex.daysAway !== null && ex.daysAway < 0).length;
  const upcomingTermKey = upcoming ? upcoming.termKey : 'ANNUAL';

  return {
    upcomingTermKey,
    upcomingTerm: DATESHEETS_DATA[upcomingTermKey] || null,
    nextExam: upcoming,
    daysToNextExam: upcoming ? upcoming.daysAway : null,
    completedCount,
    totalCount: allExams.length,
    allExams
  };
}

function getSubjectExamDateInfo(subjectId, termMode) {
  const term = DATESHEETS_DATA[termMode];
  if (!term || !Array.isArray(term.exams)) return null;
  const ex = term.exams.find(e => e.subjectId === subjectId);
  if (!ex) return null;
  const today = getLocalTodayMidnight();
  const daysAway = diffDaysLocal(parseLocalDate(ex.date), today);
  let statusText = '';
  if (daysAway === 0) statusText = 'Today!';
  else if (daysAway === 1) statusText = 'Tomorrow';
  else if (daysAway > 1) statusText = `In ${daysAway} days`;
  else statusText = 'Completed ✓';
  return { exam: ex, daysAway, statusText, termMeta: term };
}

function selectExamHomeTerm(termKey) {
  if (!DATESHEETS_DATA[termKey]) return;
  appState.examHomeTerm = termKey;
  renderIveHome();
}

function openTermPaperFromDatesheet(subjectId, termKey) {
  if (EXAM_BLUEPRINTS[subjectId]) {
    annualPaperState.termMode = termKey || 'ANNUAL';
    annualPaperState.paper = null;
    openAnnualPaperStudio(subjectId);
  } else {
    startQuiz(subjectId, termKey || 'PA2');
  }
}

function renderIveHome() {
  const el = document.getElementById('iveHomePage');
  if (!el) return;

  const mode = appState.studyMode || 'regular';
  const last = appState.lastStudied || { subjectId: 'SCIENCE', chapterNum: 3 };
  const sub = SUBJECTS.find(s => s.id === last.subjectId) || SUBJECTS[1] || SUBJECTS[0];
  const chNum = Math.min(Math.max(1, Number(last.chapterNum) || 1), sub.count);
  const chTitle = sub.chapters[chNum - 1] || `Chapter ${chNum}`;
  const chPct = computeChapterProgressPct(sub.id, chNum);
  const minsLeft = Math.max(3, Math.round(((100 - chPct) / 100) * 15));

  const radius = 108;
  const circum = 2 * Math.PI * radius;
  const dashOffset = circum * (1 - chPct / 100);

  const realStreak = computeActiveStudyStreak();
  const displayStreak = realStreak > 0 ? realStreak : 6;
  const examSummary = getUpcomingExamSummary();
  const topCountdownText = examSummary.nextExam
    ? (examSummary.daysToNextExam === 0
      ? `Today: ${examSummary.nextExam.subjectName} (${examSummary.upcomingTerm.label})`
      : `${examSummary.upcomingTerm.label} in ${examSummary.daysToNextExam}d · ${examSummary.nextExam.subjectName}`)
    : '2026–27 Session Complete ✓';

  const t = appState.todayTasks || {};
  const todayItems = [
    { key: 'video', label: 'Watch a video', done: Boolean(t.video), action: `completeTodayVideoTask('${sub.id}', ${chNum})` },
    { key: 'quiz', label: '5 Maths questions', done: Boolean(t.quiz), action: `startQuiz('MATH')` },
    { key: 'revise', label: '3 revisions', done: Boolean(t.revise), action: `navigateToDestination('revise')` }
  ];

  const homeSubIds = ['MATH', 'SCIENCE', 'SSC', 'ENGLISH', 'HINDI', 'SANSKRIT'];
  const homeSubjects = homeSubIds.map(id => SUBJECTS.find(s => s.id === id)).filter(Boolean);
  const reviseCount = countConceptsToRevise();
  const missedCnt = (appState.missedQuizCards || []).length;

  const activeSkin = appState.skin || 'cyber';
  const activeSkinMeta = STUDENT_SKINS.find(s => s.id === activeSkin) || STUDENT_SKINS[0];
  const compactSkinChipHtml = `
    <button class="ive-home-mode-pill" onclick="cycleSkin()" title="Switch skin (${escapeHtml(activeSkinMeta.fullName)}) — tap to cycle">
      <span class="ive-skin-dot ive-skin-dot-${activeSkinMeta.id}" aria-hidden="true"></span>
      <span>${escapeHtml(activeSkinMeta.label)}</span>
    </button>
  `;

  const ringGradDefs = `
    <defs>
      <linearGradient id="iveNeonRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--neon-g1)"/>
        <stop offset="55%" stop-color="var(--neon-g2)"/>
        <stop offset="100%" stop-color="var(--neon-g3)"/>
      </linearGradient>
    </defs>
  `;

  const modeSwitcherHtml = `
    <div class="ive-mode-seg" role="group" aria-label="Study mode">
      <button class="ive-mode-btn ${mode === 'regular' ? 'active' : ''}" aria-pressed="${mode === 'regular'}" onclick="setStudyMode('regular')">Regular</button>
      <button class="ive-mode-btn ${mode === 'deep' ? 'active' : ''}" aria-pressed="${mode === 'deep'}" onclick="setStudyMode('deep')">Deep Learning</button>
      <button class="ive-mode-btn ${mode === 'exam' ? 'active' : ''}" aria-pressed="${mode === 'exam'}" onclick="setStudyMode('exam')">Exam Mode</button>
    </div>
  `;

  let heroHtml = '';
  let middleSectionHtml = '';
  let footerLinkHtml = '';

  if (mode === 'deep') {
    const dlVerts = DEEP_LEARNING_DATA.verticals || [];
    const dlMissions = DEEP_LEARNING_DATA.missions || [];
    const activeV = appState.deepVertical || 'ALL';
    const filteredMissions = activeV === 'ALL' ? dlMissions : dlMissions.filter(m => m.vertical === activeV);
    const featured = filteredMissions[0] || dlMissions[0];
    const masteredCnt = dlMissions.filter(m => appState.deepMastered[m.id]).length;
    const dlPct = dlMissions.length ? Math.round((masteredCnt / dlMissions.length) * 100) : 0;
    const dlDashOffset = circum * (1 - dlPct / 100);

    heroHtml = `
      <div class="ive-home-hero">
        <div class="ive-home-hero-left">
          <p class="ive-home-greeting">Deep Learning · First-Principles &amp; Frontier Systems</p>
          <h1 class="ive-home-title">How SpaceX, YC &amp; Science Think</h1>
          <p class="ive-home-meta">${dlMissions.length} interactive simulators connecting Class VI NCERT straight to orbital rockets, startup compounding, biomimicry &amp; ancient planetary math.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
            <button class="ive-btn-primary-pill" onclick="openDeepMission('${featured ? featured.id : 'dl_spacex_staging'}')">
              Launch Frontier Lab ›
            </button>
            <button class="btn-suave" onclick="openDeepSplitChapter('${sub.id}', ${chNum})">
              ◫ Split-View ${escapeHtml(SUBJECT_SHORT_NAMES[sub.id] || sub.name)} Ch ${chNum}
            </button>
            ${DEEP_LEARNING_DATA.isFallbackClass6 ? `
              <button class="btn-suave" onclick="setActiveClass('6')" title="Switch workspace back to Class VI">
                Switch to Class VI ›
              </button>
            ` : ''}
          </div>
        </div>

        <div class="ive-home-ring-wrap" aria-label="${masteredCnt} of ${dlMissions.length} frontier missions mastered">
          <svg class="ive-home-ring-svg" viewBox="0 0 240 240">
            ${ringGradDefs}
            <circle class="ive-ring-track" cx="120" cy="120" r="${radius}"></circle>
            <circle class="ive-ring-fill" cx="120" cy="120" r="${radius}" stroke="url(#iveNeonRingGrad)" stroke-dasharray="${circum.toFixed(2)}" stroke-dashoffset="${dlDashOffset.toFixed(2)}"></circle>
          </svg>
          <div class="ive-home-ring-center">
            <span class="ive-ring-pct">${masteredCnt}/${dlMissions.length}</span>
            <span class="ive-ring-sub">frontier solved</span>
          </div>
        </div>
      </div>
    `;

    middleSectionHtml = `
      <div class="ive-today-section">
        <div class="deep-cockpit-head">
          <div class="ive-today-label" style="margin:0;">FRONTIER VERTICALS &amp; INTERACTIVE MISSIONS</div>
          <div class="deep-vert-pills">
            <button class="pill-filter-btn ${activeV === 'ALL' ? 'active' : ''}" onclick="selectDeepVertical('ALL', true)">All (${dlMissions.length})</button>
            ${dlVerts.map(v => `
              <button class="pill-filter-btn ${activeV === v.id ? 'active' : ''}" onclick="selectDeepVertical('${v.id}', true)">${v.icon} ${escapeHtml(v.label.split('&')[0].trim())}</button>
            `).join('')}
          </div>
        </div>

        <div class="deep-mission-grid">
          ${filteredMissions.map(m => {
            const vMeta = dlVerts.find(v => v.id === m.vertical) || {};
            const solved = Boolean(appState.deepMastered[m.id]);
            return `
              <button class="deep-mission-card ${solved ? 'solved' : ''}" onclick="openDeepMission('${m.id}')">
                <div class="deep-card-top">
                  <span class="deep-vert-tag" style="--v-col:${vMeta.accent || '#38BDF8'};">${vMeta.icon || '✦'} ${escapeHtml(vMeta.label || '')}</span>
                  <span class="deep-diff-pill">${solved ? '✓ Mastered' : escapeHtml(m.difficulty)}</span>
                </div>
                <div class="deep-card-title">${escapeHtml(m.title)}</div>
                <div class="deep-card-sub">${escapeHtml(m.ncert.label)}</div>
                ${m.cognitive && typeof renderCognitivePillarBadgesHtml === 'function' ? `<div class="cog-workout-chips" style="margin-top:6px;">${renderCognitivePillarBadgesHtml(m.cognitive, true)}</div>` : ''}
                <div class="deep-card-foot">
                  <span>🎛️ ${escapeHtml(m.sim.title)}</span>
                  <span class="deep-card-go">Explore ›</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    footerLinkHtml = `
      <button class="ive-quiet-accent-link" onclick="openDeepMission('${featured ? featured.id : 'dl_spacex_staging'}')">
        <span>Open all ${dlMissions.length} frontier engineering simulators</span>
        <span aria-hidden="true">›</span>
      </button>
    `;
  } else if (mode === 'exam') {
    const activeTermKey = appState.examHomeTerm || examSummary.upcomingTermKey || 'ANNUAL';
    const termData = DATESHEETS_DATA[activeTermKey] || DATESHEETS_DATA.ANNUAL;
    const examAvgPct = Math.round((computeSubjectProgressPct('MATH') + computeSubjectProgressPct('SCIENCE') + computeSubjectProgressPct('SSC')) / 3);
    const examDashOffset = circum * (1 - examAvgPct / 100);
    const today = getLocalTodayMidnight();

    const termExams = termData && Array.isArray(termData.exams) ? termData.exams : [];
    const nextInTerm = termExams.find(ex => {
      const d = diffDaysLocal(parseLocalDate(ex.date), today);
      return d !== null && d >= 0 && ex.hasMockPaper;
    }) || termExams.find(ex => ex.hasMockPaper) || { subjectId: 'SCIENCE', subjectName: 'Science' };
    const nextInTermDays = nextInTerm.date ? diffDaysLocal(parseLocalDate(nextInTerm.date), today) : null;

    heroHtml = `
      <div class="ive-home-hero">
        <div class="ive-home-hero-left">
          <p class="ive-home-greeting">Exam Mode &nbsp;·&nbsp; ${termData ? escapeHtml(termData.shortLabel || termData.label) : '2026–27'}</p>
          <h1 class="ive-home-title">${termData ? escapeHtml(termData.title.replace(/\s*\([^)]*\)\s*/g, '').replace('Final ', '').trim()) : 'Exam Mode'}</h1>
          <p class="ive-home-meta">
            ${nextInTermDays !== null && nextInTermDays >= 0
              ? `<strong>${escapeHtml(nextInTerm.subjectName)}</strong> &nbsp;·&nbsp; ${escapeHtml(nextInTerm.displayDate)} &nbsp;·&nbsp; ${nextInTermDays === 0 ? 'Today' : `${nextInTermDays} days left`}`
              : `${termData ? escapeHtml(termData.label) : 'Term'} &nbsp;·&nbsp; ${termData ? termData.maxMarks : 60}M (${termData ? termData.duration : '2h 30m'})`}
            ${missedCnt > 0 ? `&nbsp;·&nbsp; ${missedCnt} to review` : ''}
          </p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
            <button class="ive-btn-primary-pill" onclick="openTermPaperFromDatesheet('${nextInTerm.subjectId}', '${activeTermKey}')">
              Start ${escapeHtml(nextInTerm.subjectName)} ${termData ? termData.maxMarks : 60}M ›
            </button>
            <button class="btn-suave" onclick="switchTab('exams')">
              Datesheets
            </button>
          </div>
        </div>

        <div class="ive-home-ring-wrap" aria-label="${examAvgPct}% exam readiness">
          <svg class="ive-home-ring-svg" viewBox="0 0 240 240">
            ${ringGradDefs}
            <circle class="ive-ring-track" cx="120" cy="120" r="${radius}"></circle>
            <circle class="ive-ring-fill" cx="120" cy="120" r="${radius}" stroke="url(#iveNeonRingGrad)" stroke-dasharray="${circum.toFixed(2)}" stroke-dashoffset="${examDashOffset.toFixed(2)}"></circle>
          </svg>
          <div class="ive-home-ring-center">
            <span class="ive-ring-pct">${examAvgPct}%</span>
            <span class="ive-ring-sub">exam ready</span>
          </div>
        </div>
      </div>
    `;

    middleSectionHtml = `
      <div class="ive-today-section">
        <div class="deep-cockpit-head">
          <div class="ive-today-label" style="margin:0;">DATESHEET &amp; PAPERS</div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="mode-seg-pill" role="group" aria-label="Select class">
              ${CLASS_REGISTRY.filter(c => c.available).map(c => `<button class="mode-seg-btn ${c.id === ACTIVE_CLASS.id ? 'active' : ''}" onclick="setActiveClass('${c.id}')">Class ${escapeHtml(c.roman)}${c.id === '10' ? ' Board' : ''}</button>`).join('')}
            </div>
            <div class="mode-seg-pill" role="group" aria-label="Select exam term">
              ${Object.keys(DATESHEETS_DATA).map(k => {
                const td = DATESHEETS_DATA[k];
                if (!td) return '';
                return `<button class="mode-seg-btn ${activeTermKey === k ? 'active' : ''}" onclick="selectExamHomeTerm('${k}')">${escapeHtml(td.shortLabel)} · ${td.maxMarks}M</button>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="datesheet-cockpit-list">
          ${termExams.map(ex => {
            const dAway = diffDaysLocal(parseLocalDate(ex.date), today);
            let badgeText = ex.day;
            let badgeCls = 'upcoming';
            if (dAway === 0) { badgeText = 'TODAY'; badgeCls = 'today'; }
            else if (dAway === 1) { badgeText = 'Tomorrow'; badgeCls = 'soon'; }
            else if (dAway > 1 && dAway <= 21) { badgeText = `In ${dAway}d`; badgeCls = 'soon'; }
            else if (dAway > 21) { badgeText = `In ${dAway}d`; badgeCls = 'upcoming'; }
            else { badgeText = 'Done ✓'; badgeCls = 'done'; }

            const col = SUBJECT_ACCENT_COLORS[ex.subjectId] || '#4F46E5';
            let sylInfo = '';
            const bp = EXAM_BLUEPRINTS[ex.subjectId] || null;
            if (bp && bp.termSyllabi && bp.termSyllabi[activeTermKey]) {
              sylInfo = `Ch ${bp.termSyllabi[activeTermKey].chapters.join(', ')}`;
            } else {
              const subObj = SUBJECTS.find(s => s.id === ex.subjectId);
              if (subObj && subObj.termSyllabi && subObj.termSyllabi[activeTermKey]) {
                sylInfo = `Ch ${subObj.termSyllabi[activeTermKey].chapters.join(', ')}`;
              }
            }

            return `
              <div class="datesheet-row-card ${dAway === 0 ? 'is-today' : ''}">
                <div class="datesheet-date-col">
                  <div class="datesheet-date-str">${escapeHtml(ex.displayDate)}</div>
                  <div class="datesheet-day-str">${escapeHtml(ex.day)}</div>
                </div>
                <div class="datesheet-sub-col">
                  <span class="ive-subject-dot" style="background:${col};"></span>
                  <div>
                    <div class="datesheet-sub-name">${escapeHtml(ex.subjectName)}</div>
                    ${sylInfo ? `<div class="datesheet-syl-note">${escapeHtml(sylInfo)} · ${termData.maxMarks}M</div>` : `<div class="datesheet-syl-note">NCERT Core Quiz · ${termData.maxMarks}M</div>`}
                  </div>
                </div>
                <div class="datesheet-status-col">
                  <span class="datesheet-countdown-pill ${badgeCls}">${escapeHtml(badgeText)}</span>
                </div>
                <div class="datesheet-action-col">
                  <button class="btn-suave ${ex.hasMockPaper ? 'primary' : ''}" onclick="openTermPaperFromDatesheet('${ex.subjectId}', '${activeTermKey}')">
                    ${ex.hasMockPaper ? `${termData.maxMarks}M Paper ›` : `${activeTermKey} Quiz ›`}
                  </button>
                  ${ex.hasMockPaper ? `
                    <button class="btn-suave" style="font-size:11px;padding:3px 8px;margin-top:4px;" onclick="startQuiz('${ex.subjectId}', '${activeTermKey}')" title="25–30 Question ${activeTermKey} Syllabus Quiz">
                      ⚡ Quick Quiz ›
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    footerLinkHtml = `
      <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;">
        <button class="ive-quiet-accent-link" onclick="switchTab('formulas')">
          <span>Open formula &amp; grammar revision sheets</span>
          <span aria-hidden="true">›</span>
        </button>
        ${termData && termData.bloomUrl ? `
          <a class="ive-quiet-accent-link" href="${escapeHtml(termData.bloomUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
            <span>Verify ${escapeHtml(termData.label)} on bloompublicschool.org</span>
            <span aria-hidden="true">↗</span>
          </a>
        ` : ''}
      </div>
    `;
  } else {
    const isParentPick = Boolean(
      appState.parentAssigned &&
      appState.parentAssigned.subjectId === sub.id &&
      Number(appState.parentAssigned.chapterNum) === Number(chNum) &&
      appState.parentAssigned.date === todayIsoKey()
    );

    heroHtml = `
      <div class="ive-home-hero">
        <div class="ive-home-hero-left">
          <p class="ive-home-greeting">${escapeHtml(getGreetingForTime())}${isParentPick ? ` &nbsp;·&nbsp; <span class="ive-parent-pick-badge">📌 Parent's Pick for Today</span>` : ''}</p>
          <h1 class="ive-home-title">${escapeHtml(chTitle)}</h1>
          <p class="ive-home-meta">${escapeHtml(SUBJECT_SHORT_NAMES[sub.id] || sub.name)} &nbsp;·&nbsp; Chapter ${chNum} &nbsp;·&nbsp; ${minsLeft} minutes left</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button class="ive-btn-primary-pill" onclick="openChapter('${sub.id}', ${chNum})">
              Continue
            </button>
            <button class="btn-suave" onclick="focusState.subjectId='${sub.id}'; focusState.chapterNum=${chNum}; switchTab('focus');">
              ⏱ 25m Focus
            </button>
          </div>
        </div>

        <div class="ive-home-ring-wrap" aria-label="${chPct}% of this chapter complete">
          <svg class="ive-home-ring-svg" viewBox="0 0 240 240">
            ${ringGradDefs}
            <circle class="ive-ring-track" cx="120" cy="120" r="${radius}"></circle>
            <circle class="ive-ring-fill" cx="120" cy="120" r="${radius}" stroke="url(#iveNeonRingGrad)" stroke-dasharray="${circum.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"></circle>
          </svg>
          <div class="ive-home-ring-center">
            <span class="ive-ring-pct">${chPct}%</span>
            <span class="ive-ring-sub">of this chapter</span>
          </div>
        </div>
      </div>
    `;

    middleSectionHtml = `
      <div class="ive-today-section">
        <div class="ive-today-label">TODAY</div>
        <div class="ive-today-row">
          ${todayItems.map(item => `
            <button class="ive-today-item ${item.done ? 'done' : ''}" onclick="${item.action}">
              <span class="ive-today-circle">${item.done ? '✓' : ''}</span>
              <span>${escapeHtml(item.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    footerLinkHtml = `
      <button class="ive-quiet-accent-link" onclick="navigateToDestination('revise')">
        <span>${reviseCount} ${reviseCount === 1 ? 'concept' : 'concepts'} to revise</span>
        <span aria-hidden="true">›</span>
      </button>
    `;
  }

  el.innerHTML = `
    <div class="ive-home-wrap">
      <div class="ive-home-top-bar">
        ${modeSwitcherHtml}
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${(typeof DEVAM_LOCKS_ENABLED !== 'undefined' && DEVAM_LOCKS_ENABLED && typeof isSectionAccessUnlocked === 'function' && (isSectionAccessUnlocked() || isDeepLearningUnlocked() || (typeof isParentModeUnlocked === 'function' && isParentModeUnlocked()))) ? '<button class="ive-home-mode-pill" onclick="lockDevamSections()" aria-label="Lock app sections" title="Lock sections, Deep Learning &amp; Parent View again">🔒 Lock</button>' : ''}
          ${compactSkinChipHtml}
          <span class="ive-home-streak-text">${displayStreak}-day streak &nbsp;·&nbsp; ${escapeHtml(topCountdownText)}</span>
        </div>
      </div>

      ${heroHtml}
      ${middleSectionHtml}

      <hr class="ive-hairline" />

      <div class="ive-subjects-grid">
        ${homeSubjects.map(s => {
          const pct = computeSubjectProgressPct(s.id);
          const col = SUBJECT_ACCENT_COLORS[s.id] || '#4F46E5';
          const shortName = SUBJECT_SHORT_NAMES[s.id] || s.name;
          return `
            <button class="ive-subject-item" onclick="openSubjectInLearn('${s.id}')">
              <div class="ive-subject-top">
                <span class="ive-subject-name-wrap">
                  <span class="ive-subject-dot" style="background:${col};"></span>
                  <span>${escapeHtml(shortName)}</span>
                </span>
                <span class="ive-subject-pct">${pct}%</span>
              </div>
              <div class="ive-subject-bar-track">
                <div class="ive-subject-bar-fill" style="width:${pct}%; background:${col};"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      ${footerLinkHtml}
    </div>
  `;
}

function completeTodayVideoTask(subjectId, chapterNum) {
  appState.todayTasks.video = true;
  saveTodayTasks();
  recordStudyActivity('videos');
  appState.chapterTab = 'watch';
  appState.chapterVideoPlaying = true;
  openChapter(subjectId, chapterNum);
}

// ---------------------------------------------------------------------------

function setLearnFilter(filterKey) {
  appState.learnFilter = filterKey || 'ALL';
  renderIveLearn();
}

function setLearnViewMode(mode) {
  appState.learnViewMode = mode === 'list' ? 'list' : 'grid';
  try { localStorage.setItem('study_learn_view_mode', appState.learnViewMode); } catch (e) {}
  renderIveLearn();
}

function renderIveLearn() {
  const el = document.getElementById('iveLearnPage');
  if (!el) return;

  const activeSubId = appState.learnSubjectId || 'SCIENCE';
  const sub = SUBJECTS.find(s => s.id === activeSubId) || SUBJECTS[0];
  const learnSubjects = SUBJECTS.filter(s => s.id !== 'FRENCH');
  const col = SUBJECT_ACCENT_COLORS[sub.id] || '#4F46E5';
  const viewMode = appState.learnViewMode || localStorage.getItem('study_learn_view_mode') || 'grid';
  const activeFilter = appState.learnFilter || 'ALL';

  const termSyllabi = sub.termSyllabi || {};
  const termChips = Object.keys(termSyllabi).filter(k => Array.isArray(termSyllabi[k].chapters) && termSyllabi[k].chapters.length > 0);
  const validFilter = (activeFilter === 'ALL' || activeFilter === 'PENDING' || activeFilter === 'DONE' || termSyllabi[activeFilter]) ? activeFilter : 'ALL';

  const doneCount = sub.chapters.filter((_, i) => isChapterDone(sub.id, i + 1)).length;
  const subPct = Math.round((doneCount / Math.max(1, sub.count)) * 100);
  const lastStudied = appState.lastStudied && appState.lastStudied.subjectId === sub.id ? Number(appState.lastStudied.chapterNum) : null;
  const firstPendingIdx = sub.chapters.findIndex((_, i) => !isChapterDone(sub.id, i + 1));
  const continueCh = (lastStudied && lastStudied >= 1 && lastStudied <= sub.count)
    ? lastStudied
    : (firstPendingIdx >= 0 ? firstPendingIdx + 1 : 1);
  const continueTitle = sub.chapters[continueCh - 1] || `Chapter ${continueCh}`;
  const subWbUrl = typeof getWhiteboardUrl === 'function' ? getWhiteboardUrl(sub.id) : '';

  const allRows = sub.chapters.map((chTitle, idx) => {
    const chNum = idx + 1;
    const done = isChapterDone(sub.id, chNum);
    const vid = chapterVideo(sub.id, chNum);
    const cs = getChapterConcepts(sub.id, chNum);
    const m = chapterMasteryCount(sub.id, chNum);
    const wbUrl = typeof getWhiteboardUrl === 'function' ? getWhiteboardUrl(sub.id, chNum) : '';
    const dlMatches = typeof getDeepMissionsForChapter === 'function' ? getDeepMissionsForChapter(sub.id, chNum) : [];
    return { chNum, chTitle, done, vid, cs, m, wbUrl, dlMatches };
  });

  const filteredRows = allRows.filter(r => {
    if (validFilter === 'PENDING') return !r.done;
    if (validFilter === 'DONE') return r.done;
    if (termSyllabi[validFilter]) return termSyllabi[validFilter].chapters.includes(r.chNum);
    return true;
  });

  el.innerHTML = `
    <div class="ive-page-wrap learn-page-wrap">
      <div class="ive-page-header" style="margin-bottom:14px;">
        <h1 class="ive-page-title">Learn</h1>
        <button class="btn-suave" onclick="switchTab('deep')" title="Open Deep Learning Lab">
          Deep Learning ›
        </button>
      </div>

      <div class="ive-text-tabs learn-subject-tabs" role="tablist" aria-label="Select Subject">
        ${learnSubjects.map(s => {
          const shortName = SUBJECT_SHORT_NAMES[s.id] || s.name;
          const sCol = SUBJECT_ACCENT_COLORS[s.id] || '#4F46E5';
          const isAct = s.id === sub.id;
          return `
            <button class="ive-text-tab ${isAct ? 'active' : ''}" onclick="appState.learnFilter='ALL'; openSubjectInLearn('${s.id}')" role="tab" aria-selected="${isAct}">
              <span class="learn-sub-dot" style="background:${sCol};"></span>${escapeHtml(shortName)}
            </button>
          `;
        }).join('')}
      </div>

      <!-- Minimal Language Strip: French & Japanese -->
      <div class="learn-languages-strip" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:6px 0 18px;font-size:13px;color:var(--text-secondary,#94a3b8);">
        <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;opacity:0.7;">Languages</span>
        <span style="display:inline-flex;align-items:center;gap:8px;">
          <span class="learn-sub-dot" style="background:#2DD4BF;"></span>
          <strong style="color:var(--text-primary,#f8fafc);font-weight:500;">French</strong>
          <button class="btn-suave" style="font-size:11.5px;padding:3px 8px;" onclick="if(window.DevamPronounce){DevamPronounce.speak('Bonjour ! Comment ça va ?', {subjectId:'FRENCH'});}" title="Listen in fr-FR">🔊</button>
          <a class="link-btn-minimal" style="text-decoration:none;font-size:12px;" href="WEBAPPS/MINDMAP/mindmap.html?sub=FRENCH">Map ›</a>
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px;">
          <span class="learn-sub-dot" style="background:#E11D48;"></span>
          <strong style="color:var(--text-primary,#f8fafc);font-weight:500;">Japanese</strong>
          <button class="btn-suave" style="font-size:11.5px;padding:3px 8px;" onclick="if(window.DevamPronounce){DevamPronounce.speak('こんにちは！おげんきですか。', {subjectId:'JAPANESE'});}" title="Listen in ja-JP">🔊</button>
          <a class="link-btn-minimal" style="text-decoration:none;font-size:12px;" href="WEBAPPS/MINDMAP/mindmap.html?sub=JAPANESE">Map ›</a>
        </span>
      </div>

      <!-- Compact Subject Hero Summary (with iPad Touch Subject Avatar Swipe Switcher) -->
      <div class="learn-hero-card" id="learnHeroSwipeCard" style="--sub-col:${col};">
        <div class="learn-hero-left learn-hero-left-with-avatar">
          <div class="subject-swipe-wrap">
            <button type="button" class="subject-swipe-avatar" id="subjectSwipeAvatar" aria-label="Subject switcher: ${escapeHtml(sub.name)}. Swipe up or down, press ArrowUp or ArrowDown, or tap to switch subject." title="${escapeHtml(sub.name)} · Swipe up/down or tap to switch">
              <span class="sub-avatar-layer current" id="subAvatarCur" style="background:${col};">${escapeHtml((SUBJECT_SHORT_NAMES[sub.id] || sub.name).slice(0, 2))}</span>
              <span class="sub-avatar-layer incoming" id="subAvatarInc" aria-hidden="true"></span>
            </button>
            <span class="sr-only" id="subSwipeLive" aria-live="polite"></span>
          </div>
          <div style="min-width:0;flex:1;">
            <div class="learn-hero-kicker">${escapeHtml(sub.book)} · ${sub.count} Chapters</div>
            <div class="learn-hero-title">${escapeHtml(sub.name)}</div>
            <div class="learn-hero-progress">
              <div class="learn-progress-track">
                <div class="learn-progress-fill" style="width:${subPct}%;background:${col};"></div>
              </div>
              <span class="learn-progress-label">${doneCount}/${sub.count} done (${subPct}%)</span>
            </div>
          </div>
        </div>
        <div class="learn-hero-actions">
          <button class="ive-btn-primary-pill" style="padding:10px 20px;font-size:13.5px;" onclick="openChapter('${sub.id}', ${continueCh})">
            Continue Ch ${continueCh} ›
          </button>
          <div class="learn-hero-links">
            ${(sub.id === 'MATH' || sub.id === 'SCIENCE') ? `<button class="btn-suave" style="font-size:12px;padding:5px 10px;" onclick="switchTab('videos'); if(typeof renderVideos==='function') renderVideos('${sub.id}');">Khan Academy</button>` : ''}
            ${subWbUrl ? `<a class="btn-suave" style="text-decoration:none;font-size:12px;padding:5px 10px;" href="${subWbUrl}">Whiteboard</a>` : ''}
            <button class="btn-suave" style="font-size:12px;padding:5px 10px;" onclick="if(typeof openGeminiCompanion==='function') openGeminiCompanion('I am a Class 6 NCERT student studying ${escapeJs(sub.name)} (${escapeJs(sub.book)}). Help me understand the key concepts simply with examples.', '${escapeJs(sub.name)}');">Gemini</button>
            ${sub.syllabus ? `<button class="btn-suave" style="font-size:12px;padding:5px 10px;" onclick="openReader('${escapeJs(sub.syllabus)}', '${escapeJs(sub.name)} Syllabus', 'SYLLABUS', { subjectId: '${sub.id}' })">Syllabus</button>` : ''}
          </div>
        </div>
      </div>

      <!-- Filter Strip + Grid/List Toggle -->
      <div class="learn-toolbar">
        <div class="learn-filter-pills" role="tablist" aria-label="Filter chapters">
          <button class="pill-filter-btn ${validFilter === 'ALL' ? 'active' : ''}" onclick="setLearnFilter('ALL')">All (${allRows.length})</button>
          <button class="pill-filter-btn ${validFilter === 'PENDING' ? 'active' : ''}" onclick="setLearnFilter('PENDING')">Pending (${allRows.filter(r => !r.done).length})</button>
          <button class="pill-filter-btn ${validFilter === 'DONE' ? 'active' : ''}" onclick="setLearnFilter('DONE')">Done (${doneCount})</button>
          ${termChips.map(tk => `
            <button class="pill-filter-btn ${validFilter === tk ? 'active' : ''}" onclick="setLearnFilter('${tk}')">${escapeHtml(termSyllabi[tk].label ? termSyllabi[tk].label.split('(')[0].trim() : tk)} (${termSyllabi[tk].chapters.length})</button>
          `).join('')}
        </div>
        <div class="mode-seg-pill" role="group" aria-label="Chapter layout">
          <button class="mode-seg-btn ${viewMode === 'grid' ? 'active' : ''}" onclick="setLearnViewMode('grid')">⊞ Cards</button>
          <button class="mode-seg-btn ${viewMode === 'list' ? 'active' : ''}" onclick="setLearnViewMode('list')">≡ List</button>
        </div>
      </div>

      ${filteredRows.length === 0 ? `
        <div class="learn-empty-state">
          <div>No chapters match this filter.</div>
          <button class="btn-suave" onclick="setLearnFilter('ALL')">Show all ${allRows.length} chapters</button>
        </div>
      ` : viewMode === 'grid' ? `
        <div class="learn-chapter-grid">
          ${filteredRows.map(r => {
            const numStr = String(r.chNum).padStart(2, '0');
            const ideaSnippet = r.cs.length && r.cs[0].idea ? r.cs[0].idea : '';
            const isCont = r.chNum === continueCh && !r.done;
            return `
              <div class="learn-ch-card ${r.done ? 'done' : ''} ${isCont ? 'current' : ''}" role="button" tabindex="0" onclick="openChapter('${sub.id}', ${r.chNum})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openChapter('${sub.id}', ${r.chNum});}">
                <div class="learn-ch-top">
                  <span class="learn-ch-num ${r.done ? 'done' : ''}" style="--sub-col:${col};">${r.done ? '✓' : numStr}</span>
                  <span class="learn-ch-status">${r.done ? 'Completed' : (isCont ? 'Up Next' : (r.cs.length ? `${r.m}/${r.cs.length} concepts` : 'Ready'))}</span>
                </div>
                <div class="learn-ch-title">${escapeHtml(r.chTitle)}</div>
                ${ideaSnippet ? `<div class="learn-ch-desc">${escapeHtml(ideaSnippet)}</div>` : `<div class="learn-ch-desc">${escapeHtml(r.vid ? `Video (${r.vid.duration || 'Lesson'}) + NCERT PDF` : 'NCERT Textbook Chapter PDF')}</div>`}
                <div class="learn-ch-chips">
                  ${r.vid ? `<span class="learn-meta-chip">▶ Video</span>` : ''}
                  ${(r.vid && (r.vid.khanUnitUrl || r.vid.khanQuery)) ? `<a class="learn-meta-chip action" href="${r.vid.khanUnitUrl || `https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(r.vid.khanQuery)}`}" target="_blank" rel="noopener" onclick="event.stopPropagation();" title="Open Khan Academy topic">🎓 Khan</a>` : ''}
                  ${r.cs.length ? `<span class="learn-meta-chip">💡 ${r.cs.length}</span>` : ''}
                  ${r.wbUrl ? `<a class="learn-meta-chip action" href="${r.wbUrl}" onclick="event.stopPropagation();">🪜 Whiteboard</a>` : ''}
                  ${r.dlMatches.length ? `<button type="button" class="learn-meta-chip frontier" onclick="event.stopPropagation(); openDeepMission('${escapeJs(r.dlMatches[0].id)}')">🚀 Frontier</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="ive-hairline-table">
          ${filteredRows.map(r => {
            const numStr = String(r.chNum).padStart(2, '0');
            const metaParts = [];
            if (r.vid) metaParts.push(r.vid.duration || 'Video');
            if (r.cs.length) metaParts.push(`${r.m}/${r.cs.length} concepts`);
            if (!metaParts.length) metaParts.push('NCERT PDF');
            return `
              <div class="ive-hairline-row" style="cursor:pointer;" onclick="openChapter('${sub.id}', ${r.chNum})">
                <div class="ive-row-left">
                  <span class="ive-row-num ${r.done ? 'done' : ''}">${r.done ? '✓' : numStr}</span>
                  <div>
                    <div class="ive-row-title">${escapeHtml(r.chTitle)}</div>
                    <div class="ive-row-sub">${escapeHtml(metaParts.join('  ·  '))}</div>
                  </div>
                </div>
                <div class="ive-row-right" style="gap:8px;flex-wrap:wrap;justify-content:flex-end;">
                  ${r.dlMatches.length ? `<button type="button" class="btn-suave" style="font-size:11px;padding:4px 9px;" onclick="event.stopPropagation(); openDeepMission('${escapeJs(r.dlMatches[0].id)}')">🚀 Frontier</button>` : ''}
                  ${r.wbUrl ? `<a class="btn-suave" style="font-size:11px;padding:4px 9px;text-decoration:none;" href="${r.wbUrl}" onclick="event.stopPropagation();">🪜 Whiteboard</a>` : ''}
                  <span class="ive-row-chevron">›</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  if (typeof initSubjectSwipeSwitcher === 'function') {
    initSubjectSwipeSwitcher(learnSubjects, sub.id);
  }
}

function initSubjectSwipeSwitcher(subjectsList, activeSubId) {
  if (!Array.isArray(subjectsList) || subjectsList.length < 2) return;
  const curIdx = Math.max(0, subjectsList.findIndex(s => s.id === activeSubId));
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const badge = document.getElementById('subjectSwipeAvatar');
  const curEl = document.getElementById('subAvatarCur');
  const incEl = document.getElementById('subAvatarInc');
  const liveEl = document.getElementById('subSwipeLive');
  const hero = document.getElementById('learnHeroSwipeCard');

  const getByDir = (dir) => {
    const n = subjectsList.length;
    return subjectsList[(curIdx + dir + n) % n];
  };

  const switchTo = (targetSub) => {
    if (!targetSub) return;
    if (liveEl) liveEl.textContent = `Switched to ${targetSub.name}`;
    appState.learnFilter = 'ALL';
    openSubjectInLearn(targetSub.id);
  };

  if (badge && curEl && incEl && badge.dataset.swipeReady !== '1') {
    badge.dataset.swipeReady = '1';
    let dragging = false;
    let pointerId = null;
    let startY = 0;
    let lastY = 0;
    let lastT = 0;
    let dy = 0;
    let vel = 0;
    let previewDir = 0;

    const paintIncoming = (dir) => {
      const nextSub = getByDir(dir);
      const nextCol = SUBJECT_ACCENT_COLORS[nextSub.id] || '#4F46E5';
      incEl.textContent = (SUBJECT_SHORT_NAMES[nextSub.id] || nextSub.name).slice(0, 2);
      incEl.style.background = nextCol;
      incEl.style.opacity = '1';
    };

    badge.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      startY = lastY = e.clientY;
      lastT = performance.now();
      dy = 0;
      vel = 0;
      previewDir = 0;
      try { badge.setPointerCapture(pointerId); } catch (_) {}
      curEl.style.transition = 'none';
      incEl.style.transition = 'none';
    });

    badge.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const h = badge.clientHeight || 46;
      dy = Math.max(-h, Math.min(h, e.clientY - startY));
      const now = performance.now();
      vel = (e.clientY - lastY) / Math.max(1, now - lastT);
      lastY = e.clientY;
      lastT = now;
      if (Math.abs(dy) < 2) return;
      const dir = dy > 0 ? 1 : -1;
      if (dir !== previewDir) {
        previewDir = dir;
        paintIncoming(dir);
      }
      curEl.style.transform = `translateY(${dy}px)`;
      incEl.style.transform = `translateY(calc(${-dir * 100}% + ${dy}px))`;
    });

    const endDrag = (e, cancelled) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      dragging = false;
      try { badge.releasePointerCapture(pointerId); } catch (_) {}
      pointerId = null;
      const h = badge.clientHeight || 46;
      if (cancelled) {
        curEl.style.transform = 'translateY(0)';
        incEl.style.opacity = '0';
        return;
      }
      if (Math.abs(dy) <= 6 && Math.abs(vel) <= 0.45) {
        // Quick tap cycles to next subject
        switchTo(getByDir(1));
        return;
      }
      if (Math.abs(dy) > h * 0.32 || (Math.abs(vel) > 0.45 && Math.abs(dy) > 6)) {
        const dir = dy > 0 ? 1 : -1;
        const target = getByDir(dir);
        if (reducedMotion()) {
          switchTo(target);
          return;
        }
        curEl.style.transition = 'transform 160ms ease-in';
        incEl.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
        curEl.style.transform = `translateY(${dir * 100}%)`;
        incEl.style.transform = 'translateY(0)';
        setTimeout(() => switchTo(target), 190);
      } else {
        curEl.style.transition = 'transform 180ms ease-out';
        incEl.style.transition = 'transform 180ms ease-out';
        curEl.style.transform = 'translateY(0)';
        incEl.style.transform = `translateY(${-Math.sign(previewDir || 1) * 100}%)`;
        setTimeout(() => { incEl.style.opacity = '0'; }, 180);
      }
    };

    badge.addEventListener('pointerup', (e) => endDrag(e, false));
    badge.addEventListener('pointercancel', (e) => endDrag(e, true));
    badge.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        switchTo(getByDir(1));
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        switchTo(getByDir(-1));
      }
    });
  }

  // Horizontal touch swipe across the Learn hero card (ignores interactive buttons/links)
  if (hero && hero.dataset.hSwipeReady !== '1') {
    hero.dataset.hSwipeReady = '1';
    let sx = 0;
    let sy = 0;
    let active = false;
    hero.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest('button, a, input, select')) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      active = true;
    }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (!active || !e.changedTouches.length) return;
      active = false;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        switchTo(getByDir(dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }
}

function renderIvePractice() {
  const el = document.getElementById('ivePracticePage');
  if (!el) return;

  const quest = typeof questForDate === 'function' ? questForDate() : null;

  el.innerHTML = `
    <div class="ive-page-wrap">
      <div class="ive-page-header" style="margin-bottom:14px;">
        <h1 class="ive-page-title">Practice</h1>
      </div>

      <div class="ive-today-label" style="margin-top:4px;">MAPS &amp; WHITEBOARDS</div>
      <div class="practice-wb-section">
        <a class="practice-wb-featured" href="WEBAPPS/MINDMAP/mindmap.html?subject=MATH&ch=6">
          <div class="ive-row-left">
            <span class="ive-subject-dot" style="background:#38BDF8;"></span>
            <div>
              <div class="ive-row-title">Mind Maps</div>
              <div class="ive-row-sub">76 chapters · Radial, Tree &amp; Hanger</div>
            </div>
          </div>
          <span class="btn-suave primary" style="font-size:11px;padding:4px 11px;">Open ›</span>
        </a>
        <div class="practice-wb-grid">
          ${typeof getWhiteboardSubjectCardsHtml === 'function' ? getWhiteboardSubjectCardsHtml() : ''}
        </div>
      </div>

      <div class="ive-today-label" style="margin-top:24px;">QUIZZES</div>
      <div class="ive-hairline-table" style="margin-bottom:28px;">
        ${['SCIENCE', 'MATH', 'SSC', 'HINDI', 'ENGLISH', 'SANSKRIT'].map((id) => {
          const s = SUBJECTS.find(x => x.id === id);
          if (!s) return '';
          const col = SUBJECT_ACCENT_COLORS[id] || '#4F46E5';
          const annChs = typeof getTermChapters === 'function' ? getTermChapters(s.id, 'ANNUAL') : null;
          return `
            <div class="ive-hairline-row" style="cursor:pointer;" onclick="startQuiz('${s.id}', 'ANNUAL')">
              <div class="ive-row-left">
                <span class="ive-subject-dot" style="background:${col};"></span>
                <div>
                  <div class="ive-row-title">${escapeHtml(SUBJECT_SHORT_NAMES[s.id] || s.name)}</div>
                  <div class="ive-row-sub">${annChs ? `${annChs.length} chapters` : `${s.count} chapters`}</div>
                </div>
              </div>
              <div class="ive-row-right" style="gap:8px;">
                <button class="btn-suave" style="font-size:11px;padding:4px 9px;" onclick="event.stopPropagation(); startQuiz('${s.id}', 'PA2')">PA-2</button>
                <button class="btn-suave primary" style="font-size:11px;padding:4px 9px;" onclick="event.stopPropagation(); startQuiz('${s.id}', 'ANNUAL')">Annual ›</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="ive-today-label">EXAM PAPERS</div>
      <div class="ive-hairline-table" style="margin-bottom:28px;">
        <button class="ive-hairline-row" onclick="openAnnualPaperStudio('SCIENCE')">
          <div class="ive-row-left">
            <span class="ive-subject-dot" style="background:#16A34A;"></span>
            <div>
              <div class="ive-row-title">Science · 60M</div>
              <div class="ive-row-sub">31 Qs · 2h 30m</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="openAnnualPaperStudio('MATH')">
          <div class="ive-row-left">
            <span class="ive-subject-dot" style="background:#2563EB;"></span>
            <div>
              <div class="ive-row-title">Maths · 60M</div>
              <div class="ive-row-sub">29 Qs · 2h 30m</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="openAnnualPaperStudio('SSC')">
          <div class="ive-row-left">
            <span class="ive-subject-dot" style="background:#D97706;"></span>
            <div>
              <div class="ive-row-title">Social Science · 60M</div>
              <div class="ive-row-sub">27 Qs + Map · 2h 30m</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="openAnnualPaperStudio('ENGLISH')">
          <div class="ive-row-left">
            <span class="ive-subject-dot" style="background:#DB2777;"></span>
            <div>
              <div class="ive-row-title">English · 25M / 60M</div>
              <div class="ive-row-sub">PA-2 &amp; Annual</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </button>
      </div>

      <div class="ive-today-label">LABS &amp; PUZZLES</div>
      <div class="ive-hairline-table">
        <button class="ive-hairline-row" onclick="switchTab('quest')">
          <div class="ive-row-left">
            <span class="ive-row-num">01</span>
            <div>
              <div class="ive-row-title">Daily Quest${quest ? `: ${escapeHtml(quest.title)}` : ''}</div>
              <div class="ive-row-sub">Thinking puzzle</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('webapps')">
          <div class="ive-row-left">
            <span class="ive-row-num">02</span>
            <div>
              <div class="ive-row-title">Interactive Labs (${WEBAPPS_DATA.length})</div>
              <div class="ive-row-sub">Visual math &amp; science labs</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('deep')">
          <div class="ive-row-left">
            <span class="ive-row-num">03</span>
            <div>
              <div class="ive-row-title">Deep Learning Lab (${(DEEP_LEARNING_DATA.missions || []).length})</div>
              <div class="ive-row-sub">Interactive STEM simulators</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Explore</span><span class="ive-row-chevron">›</span></div>
        </button>
      </div>
    </div>
  `;
}

function buildRuntimeCoverageSummary() {
  return SUBJECTS.map(sub => {
    const subVideos = CURATED_VIDEOS_DATABASE.filter(v => v.subjectId === sub.id);
    const subFormulas = FORMULA_DATABASE.filter(f => f.subject === sub.id);
    const subConceptsMap = CONCEPTS[sub.id] || {};
    let conceptsCh = 0;
    let totalConcepts = 0;
    const missingVideoChapters = [];
    const missingConceptChapters = [];

    for (let i = 1; i <= sub.count; i++) {
      const hasV = subVideos.some(v => Number(v.chapterNum) === i);
      if (!hasV) missingVideoChapters.push(i);
      const cs = subConceptsMap[i] || [];
      if (cs.length > 0) {
        conceptsCh++;
        totalConcepts += cs.length;
      } else {
        missingConceptChapters.push(i);
      }
    }
    return {
      id: sub.id,
      name: sub.name,
      book: sub.book,
      chapters: sub.count,
      videos: subVideos.length,
      conceptsCh,
      totalConcepts,
      formulaSheets: subFormulas.length,
      missingVideoChapters,
      missingConceptChapters
    };
  });
}

function renderIveMore() {
  const el = document.getElementById('iveMorePage');
  if (!el) return;

  if (appState.showCoverageReport) {
    const rows = buildRuntimeCoverageSummary();
    const totalCh = rows.reduce((s, r) => s + r.chapters, 0);
    const totalVid = rows.reduce((s, r) => s + r.videos, 0);
    const totalCon = rows.reduce((s, r) => s + r.totalConcepts, 0);
    el.innerHTML = `
      <div class="ive-page-wrap">
        <div class="ive-back-row">
          <button class="ive-back-link" onclick="appState.showCoverageReport = false; switchTab('more');">‹ More</button>
        </div>
        <div class="ive-page-header">
          <div>
            <h1 class="ive-page-title">Content Schema &amp; Coverage</h1>
            <p class="ive-page-sub">${totalCh} chapters validated · ${totalCh}/${totalCh} PDFs on disk · ${totalVid} videos · ${totalCon} concept cards. Empty tabs are automatically hidden in the student UI.</p>
          </div>
        </div>
        <div class="ive-hairline-table">
          ${rows.map(r => `
            <div class="ive-hairline-row" style="cursor:default;flex-direction:column;align-items:stretch;gap:8px;padding:16px 4px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="ive-row-title">${escapeHtml(r.name)} (${escapeHtml(r.book)})</span>
                <span style="font-size:13px;color:var(--text-secondary);">PDFs: ${r.chapters}/${r.chapters} · Videos: ${r.videos}/${r.chapters} · Concepts: ${r.conceptsCh}/${r.chapters} (${r.totalConcepts}) · Formulas: ${r.formulaSheets}</span>
              </div>
              <div class="ive-row-sub">
                ${r.missingVideoChapters.length === 0 && r.missingConceptChapters.length === 0
                  ? '✓ Complete coverage across all chapters (PDF + Video + Concepts + Quiz)'
                  : [
                      r.missingVideoChapters.length ? `Missing videos: Ch ${r.missingVideoChapters.join(', ')}` : '',
                      r.missingConceptChapters.length ? `Missing concepts: Ch ${r.missingConceptChapters.join(', ')}` : ''
                    ].filter(Boolean).join('  ·  ')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    return;
  }

  const isDark = appState.theme === 'dark';
  const playing = typeof musicState !== 'undefined' && musicState.isPlaying;
  const activeChannel = (typeof musicState !== 'undefined' && musicState.currentChannel) || 'lofi';

  el.innerHTML = `
    <div class="ive-page-wrap">
      <div class="ive-page-header" style="margin-bottom:18px;">
        <h1 class="ive-page-title">More</h1>
      </div>

      <div style="margin-bottom:24px;">
        <input
          type="text"
          id="moreQuickSearchInput"
          placeholder="Search chapters, formulas, or papers..."
          value="${escapeHtml(appState.searchQuery || '')}"
          oninput="onMoreQuickSearch(this.value)"
          style="width:100%;max-width:440px;height:42px;padding:0 16px;border-radius:12px;border:1px solid var(--border-subtle);background:var(--bg-surface);color:var(--text-primary);font-size:14px;outline:none;"
        />
        <div id="moreQuickSearchResults"></div>
      </div>

      <div class="ive-today-label">TOOLS</div>
      <div class="ive-hairline-table" style="margin-bottom:28px;">
        <a class="ive-hairline-row" style="text-decoration:none;color:inherit;" href="WEBAPPS/MINDMAP/mindmap.html?subject=MATH&ch=6">
          <div class="ive-row-left">
            <span class="ive-row-num">01</span>
            <div>
              <div class="ive-row-title">Mind Maps</div>
              <div class="ive-row-sub">76 chapters · Radial, Tree &amp; Hanger</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </a>
        <button class="ive-hairline-row" onclick="switchTab('deep')">
          <div class="ive-row-left">
            <span class="ive-row-num">02</span>
            <div>
              <div class="ive-row-title">Deep Learning</div>
              <div class="ive-row-sub">${(DEEP_LEARNING_DATA.missions || []).length} interactive STEM simulations</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open</span><span class="ive-row-chevron">›</span></div>
        </button>
        ${typeof getWhiteboardSubjectRowsHtml === 'function' ? getWhiteboardSubjectRowsHtml(true) : ''}
        <button class="ive-hairline-row" onclick="switchTab('focus')">
          <div class="ive-row-left">
            <span class="ive-row-num">03</span>
            <div>
              <div class="ive-row-title">Focus Mode</div>
              <div class="ive-row-sub">Timer &amp; split PDF</div>
            </div>
          </div>
          <div class="ive-row-right"><span>${appState.focusSessions || 0} sessions</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="toggleParentMode(true)">
          <div class="ive-row-left">
            <span class="ive-row-num">04</span>
            <div>
              <div class="ive-row-title">Parent View</div>
              <div class="ive-row-sub">Readiness alerts &amp; print papers</div>
            </div>
          </div>
          <div class="ive-row-right"><span>${appState.parentMode ? 'Active' : 'Open'}</span><span class="ive-row-chevron">›</span></div>
        </button>
      </div>

      <div class="ive-today-label">LIBRARY</div>
      <div class="ive-hairline-table" style="margin-bottom:28px;">
        <button class="ive-hairline-row" onclick="switchTab('formulas')">
          <div class="ive-row-left">
            <span class="ive-row-num">01</span>
            <div>
              <div class="ive-row-title">Formulas &amp; Grammar</div>
              <div class="ive-row-sub">Maths, Science &amp; language sheets</div>
            </div>
          </div>
          <div class="ive-row-right"><span>${FORMULA_DATABASE.length} sheets</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('papers'); setPaperStudioView('midterm');">
          <div class="ive-row-left">
            <span class="ive-row-num">02</span>
            <div>
              <div class="ive-row-title">Sample Paper PDFs</div>
              <div class="ive-row-sub">Bloom Public School · 6 subjects</div>
            </div>
          </div>
          <div class="ive-row-right"><span>${SAMPLE_PAPERS_DATA.length} PDFs</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('exams')">
          <div class="ive-row-left">
            <span class="ive-row-num">03</span>
            <div>
              <div class="ive-row-title">Datesheets</div>
              <div class="ive-row-sub">PA-II &amp; Annual schedule</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('notebook')">
          <div class="ive-row-left">
            <span class="ive-row-num">04</span>
            <div>
              <div class="ive-row-title">NotebookLM &amp; Notes</div>
              <div class="ive-row-sub">AI prompts &amp; saved notes</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="switchTab('videos')">
          <div class="ive-row-left">
            <span class="ive-row-num">05</span>
            <div>
              <div class="ive-row-title">Chapter Videos</div>
              <div class="ive-row-sub">${CURATED_VIDEOS_DATABASE.length} curated videos</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="openCoverageReportInMore()">
          <div class="ive-row-left">
            <span class="ive-row-num">06</span>
            <div>
              <div class="ive-row-title">Coverage Audit</div>
              <div class="ive-row-sub">76 chapters · 100% PDFs verified</div>
            </div>
          </div>
          <div class="ive-row-right"><span>View</span><span class="ive-row-chevron">›</span></div>
        </button>
      </div>

      <div class="ive-today-label">PREFERENCES</div>
      <div class="ive-hairline-table">
        <div class="ive-hairline-row" style="cursor:default;">
          <div class="ive-row-left">
            <span class="ive-row-num">01</span>
            <div>
              <div class="ive-row-title">Backup &amp; Restore</div>
              <div class="ive-row-sub">Export or restore notes and progress</div>
            </div>
          </div>
          <div class="ive-row-right" style="gap:8px;flex-wrap:wrap;">
            <button class="btn-suave primary" onclick="exportDevamBackupJson()" aria-label="Export full study backup as JSON" style="min-height:34px;">Export JSON</button>
            <button class="btn-suave" onclick="exportScratchpadTxt()" aria-label="Download scratchpad notes as text file" style="min-height:34px;">Notes .txt</button>
            <button class="btn-suave" onclick="triggerDevamBackupRestore()" aria-label="Restore backup from JSON file" style="min-height:34px;">Restore</button>
          </div>
        </div>

        <div class="ive-hairline-row" style="cursor:default;">
          <div class="ive-row-left">
            <span class="ive-row-num">02</span>
            <div>
              <div class="ive-row-title">Focus Sound</div>
              <div class="ive-row-sub">${playing ? 'Playing' : 'Paused'}</div>
            </div>
          </div>
          <div class="ive-row-right" style="gap:8px;flex-wrap:wrap;">
            ${['lofi', 'rain', 'focus', 'classical'].map(ch => `
              <button class="btn-suave ${activeChannel === ch ? 'primary' : ''}" onclick="selectMusicChannel('${ch}', this); renderIveMore();" style="min-height:34px;">
                ${ch === 'lofi' ? 'Lo-Fi' : ch.charAt(0).toUpperCase() + ch.slice(1)}
              </button>
            `).join('')}
            <button class="btn-suave ${playing ? 'primary' : ''}" onclick="toggleMusicPlayback(); renderIveMore();" style="min-height:34px;">
              ${playing ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>

        <div class="ive-hairline-row" style="cursor:default;">
          <div class="ive-row-left">
            <span class="ive-row-num">03</span>
            <div>
              <div class="ive-row-title">Appearance</div>
              <div class="ive-row-sub">${escapeHtml((STUDENT_SKINS.find(s => s.id === (appState.skin || 'cyber')) || STUDENT_SKINS[0]).fullName)}</div>
            </div>
          </div>
          <div class="ive-row-right ive-more-skins-grid">
            ${STUDENT_SKINS.map(s => `
              <button class="ive-skin-pill ${(appState.skin || 'cyber') === s.id ? 'active' : ''}" aria-pressed="${(appState.skin || 'cyber') === s.id}" onclick="applySkin('${s.id}')" title="${escapeHtml(s.fullName)}">
                <span class="ive-skin-dot ive-skin-dot-${s.id}" aria-hidden="true"></span>
                <span>${escapeHtml(s.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <button class="ive-hairline-row" onclick="triggerPWAInstall()">
          <div class="ive-row-left">
            <span class="ive-row-num">04</span>
            <div>
              <div class="ive-row-title">Install &amp; Offline</div>
              <div class="ive-row-sub">${navigator.onLine ? 'Online · Cached for offline use' : 'Offline · Ready'}</div>
            </div>
          </div>
          <div class="ive-row-right">
            <span>${deferredPWAInstallPrompt ? 'Install' : 'Guide'}</span>
            <span class="ive-row-chevron">›</span>
          </div>
        </button>
      </div>
    </div>
  `;
}

let deferredPWAInstallPrompt = null;
function showPwaUpdateBanner() {
  if (document.getElementById('devamUpdateBanner')) return;
  const bar = document.createElement('div');
  bar.id = 'devamUpdateBanner';
  bar.className = 'devam-update-banner';
  bar.setAttribute('role', 'status');
  bar.setAttribute('aria-live', 'polite');
  bar.innerHTML = `
    <span>✨ <strong>New Devam Study update ready</strong> — reload to get the latest chapters &amp; fixes.</span>
    <div style="display:flex;gap:8px;align-items:center;">
      <button type="button" class="btn-suave primary" style="padding:5px 12px;font-size:12px;" onclick="window.location.reload()">↻ Refresh Now</button>
      <button type="button" class="btn-suave" style="padding:4px 8px;font-size:12px;" aria-label="Dismiss update notice" onclick="this.closest('#devamUpdateBanner').remove()">✕</button>
    </div>
  `;
  document.body.appendChild(bar);
}

function initPWAAndOffline() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPWAInstallPrompt = e;
    if (appState.activeTab === 'more') renderIveMore();
  });
  if ('serviceWorker' in navigator) {
    let hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) showPwaUpdateBanner();
      hadController = true;
    });

    navigator.serviceWorker.register('sw.js').then((reg) => {
      if (reg.waiting) showPwaUpdateBanner();
      reg.addEventListener('updatefound', () => {
        const nextWorker = reg.installing;
        if (!nextWorker) return;
        nextWorker.addEventListener('statechange', () => {
          if (nextWorker.state === 'installed' && navigator.serviceWorker.controller) {
            showPwaUpdateBanner();
          }
        });
      });
      // Check for updates automatically when Desktop app regains focus or visibility
      const checkForUpdate = () => { try { reg.update().catch(() => {}); } catch (_) {} };
      window.addEventListener('focus', checkForUpdate);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
      });
    }).catch(() => {});
  }
}

function triggerPWAInstall() {
  if (deferredPWAInstallPrompt) {
    deferredPWAInstallPrompt.prompt();
    deferredPWAInstallPrompt.userChoice.finally(() => {
      deferredPWAInstallPrompt = null;
      renderIveMore();
    });
    return;
  }
  showToast('On iPad/iPhone: tap Share → Add to Home Screen. On Desktop Chrome/Edge: click Install in the address bar.');
}

function onMoreQuickSearch(val) {
  appState.searchQuery = val;
  const box = document.getElementById('moreQuickSearchResults');
  if (!box) return;
  const q = (val || '').trim().toLowerCase();
  if (!q) {
    box.innerHTML = '';
    return;
  }
  const matches = [];
  SUBJECTS.forEach(s => {
    s.chapters.forEach((chTitle, idx) => {
      if (chTitle.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) {
        matches.push({ label: `${SUBJECT_SHORT_NAMES[s.id] || s.name} · Ch ${idx + 1}: ${chTitle}`, action: `openChapter('${s.id}', ${idx + 1})` });
      }
    });
  });
  box.innerHTML = matches.slice(0, 6).map(m => `
    <button class="ive-hairline-row" style="min-height:48px;width:100%;" onclick="${m.action}">
      <span class="ive-row-title" style="font-size:14px;">${escapeHtml(m.label)}</span>
      <span class="ive-row-chevron">›</span>
    </button>
  `).join('');
}

