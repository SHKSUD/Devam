/**
 * Devam Unified Step-by-Step Whiteboard Engine
 * Powers Math, English, Science, SSC, Hindi, and Sanskrit from one shell.
 */
(function () {
  const MANIFEST = window.DEVAM_WB_MANIFEST || {};
  const SHAPES = window.DEVAM_WB_SHAPES;
  const params = new URLSearchParams(window.location.search);

  const availableSubjects = Object.keys(MANIFEST).filter(
    sid => MANIFEST[sid] && Object.keys(MANIFEST[sid].chapters || {}).length > 0
  );
  const reqSub = (params.get('subject') || 'MATH').toUpperCase();
  const SUBJECT = availableSubjects.includes(reqSub) ? reqSub : (availableSubjects[0] || 'MATH');
  const subCfg = MANIFEST[SUBJECT];
  const chapterNums = Object.keys(subCfg.chapters).map(Number).sort((a, b) => a - b);
  const reqCh = Number(params.get('ch')) || chapterNums[0] || 1;
  const CH = subCfg.chapters[reqCh] ? String(reqCh) : String(chapterNums[0] || 1);
  const chCfg = subCfg.chapters[CH];

  // Apply subject theme & script typography
  document.documentElement.style.setProperty('--accent', subCfg.accent);
  document.documentElement.style.setProperty('--accent-soft', subCfg.accentSoft);
  document.documentElement.style.setProperty('--accent-border', subCfg.accentBorder);
  document.body.dataset.script = subCfg.script || 'latin';
  document.body.dataset.subject = SUBJECT;

  // Populate Subject Switcher & Chapter Pills
  const subSelect = document.getElementById('subjectSelect');
  subSelect.innerHTML = availableSubjects.map(sid =>
    `<option value="${sid}" ${sid === SUBJECT ? 'selected' : ''}>${MANIFEST[sid].shortLabel || MANIFEST[sid].label}</option>`
  ).join('');
  subSelect.addEventListener('change', () => {
    const nextSid = subSelect.value;
    const nextChs = Object.keys(MANIFEST[nextSid].chapters).map(Number).sort((a, b) => a - b);
    window.location.href = `whiteboard.html?subject=${encodeURIComponent(nextSid)}&ch=${nextChs[0] || 1}`;
  });

  const chStrip = document.getElementById('chapterStrip');
  chStrip.innerHTML = chapterNums.map(n => {
    const c = subCfg.chapters[n];
    return `<a class="ch-pill ${String(n) === CH ? 'active' : ''}" href="whiteboard.html?subject=${encodeURIComponent(SUBJECT)}&ch=${n}">${c.chip}</a>`;
  }).join('');
  const activePill = chStrip.querySelector('.ch-pill.active');
  if (activePill && activePill.scrollIntoView) {
    setTimeout(() => activePill.scrollIntoView({ inline: 'center', block: 'nearest' }), 0);
  }

  // Persistent Progress Store
  const PROG_KEY = 'devam_wb_progress_v1';
  const chProgId = `${SUBJECT}_${CH}`;
  function loadProgressMap() {
    try { return JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  const allProgress = loadProgressMap();
  const completedSet = Object.assign({}, allProgress[chProgId] || {});
  function markSolved(probId) {
    completedSet[probId] = true;
    allProgress[chProgId] = completedSet;
    try { localStorage.setItem(PROG_KEY, JSON.stringify(allProgress)); } catch (e) {}
  }

  // Font Size & Typing Speed Prefs (shared across all subjects)
  const WB_PREFS_KEY = 'devam_wb_prefs';
  const WB_SIZES = {
    sm: { wb: '1.2rem', q: '1.12rem' },
    md: { wb: '1.46rem', q: '1.26rem' },
    lg: { wb: '1.7rem', q: '1.4rem' },
    xl: { wb: '1.94rem', q: '1.54rem' }
  };
  const WB_SPEEDS = {
    slow:    { char: 52, pause: 135 },
    normal:  { char: 38, pause: 108 },
    fast:    { char: 22, pause: 62 },
    instant: { char: 0,  pause: 0 }
  };
  function loadWbPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(WB_PREFS_KEY) || '{}');
      return {
        size: WB_SIZES[raw.size] ? raw.size : 'md',
        speed: WB_SPEEDS[raw.speed] ? raw.speed : 'normal'
      };
    } catch (e) { return { size: 'md', speed: 'normal' }; }
  }
  const wbPrefs = loadWbPrefs();
  function applyWbPrefs() {
    const s = WB_SIZES[wbPrefs.size] || WB_SIZES.md;
    document.documentElement.style.setProperty('--wb-font-size', s.wb);
    document.documentElement.style.setProperty('--q-font-size', s.q);
    document.querySelectorAll('#aaSizeGroup .aa-opt').forEach(b => b.classList.toggle('active', b.dataset.size === wbPrefs.size));
    document.querySelectorAll('#aaSpeedGroup .aa-opt').forEach(b => b.classList.toggle('active', b.dataset.speed === wbPrefs.speed));
    try { localStorage.setItem(WB_PREFS_KEY, JSON.stringify(wbPrefs)); } catch (e) {}
  }
  applyWbPrefs();

  // State
  let PROBLEMS = [];
  const state = {
    level: 1, mode: 'guided', problemId: null, revealed: 1,
    showHint: false, jumblePool: [], jumblePicked: [],
    jumbleChecked: false, jumbleResult: null
  };
  let typeTimer = null;
  let lastTypedKey = '';

  function currentProblems() { return PROBLEMS.filter(p => p.level === state.level); }
  function currentProblem() { return PROBLEMS.find(p => p.id === state.problemId) || currentProblems()[0]; }
  function solvedCount() { return PROBLEMS.filter(p => completedSet[p.id]).length; }

  function shuffle(arr) {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function initJumble(prob) {
    if (!prob) return;
    const items = prob.steps.map((s, idx) => ({ id: 's_' + idx, text: s.text, correctIndex: idx, isDistractor: false }));
    (prob.distractors || []).forEach((d, idx) => items.push({ id: 'd_' + idx, text: d.text, correctIndex: -1, isDistractor: true, why: d.why }));
    state.jumblePool = shuffle(items);
    state.jumblePicked = [];
    state.jumbleChecked = false;
    state.jumbleResult = null;
  }

  function goQuestionDelta(delta) {
    const list = currentProblems();
    const idx = list.findIndex(p => p.id === state.problemId);
    const next = idx + delta;
    if (next >= 0 && next < list.length) {
      state.problemId = list[next].id;
      state.revealed = 1;
      state.showHint = false;
      lastTypedKey = '';
      initJumble(currentProblem());
      render();
    }
  }

  function setLevel(lvl) {
    if (state.level === lvl) return;
    const hasLevel = PROBLEMS.some(p => p.level === lvl);
    if (!hasLevel) return;
    state.level = lvl;
    const first = currentProblems()[0];
    state.problemId = first.id;
    state.revealed = 1;
    state.showHint = false;
    lastTypedKey = '';
    initJumble(first);
    render();
  }

  function typeWriteElement(el, text) {
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    const spd = WB_SPEEDS[wbPrefs.speed] || WB_SPEEDS.normal;
    if (spd.char === 0 || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      el.textContent = text; el.classList.remove('typing'); return;
    }
    const pauseChars = subCfg.pauseChars || ['.', ',', '='];
    el.textContent = ''; el.classList.add('typing');
    let idx = 0;
    function tick() {
      if (idx >= text.length) { el.classList.remove('typing'); typeTimer = null; return; }
      const ch = text[idx++];
      el.textContent += ch;
      typeTimer = setTimeout(tick, pauseChars.includes(ch) ? spd.pause : spd.char);
    }
    tick();
  }

  function renderNav() {
    const list = currentProblems();
    const idx = Math.max(0, list.findIndex(p => p.id === state.problemId));
    document.getElementById('qCounter').textContent = `Q ${idx + 1} / ${list.length}${completedSet[state.problemId] ? ' · Done ✓' : ''}`;
    const progPill = document.getElementById('chProgressPill');
    if (progPill) progPill.textContent = `✓ ${solvedCount()} / ${PROBLEMS.length}`;

    const atStart = idx <= 0, atEnd = idx >= list.length - 1;
    document.getElementById('prevQBtn').disabled = atStart;
    document.getElementById('nextQBtn').disabled = atEnd;
    document.getElementById('dockPrevBtn').disabled = atStart;
    document.getElementById('dockNextBtn').disabled = atEnd;

    const track = document.getElementById('dotsTrack');
    track.style.gridTemplateColumns = `repeat(${Math.max(1, list.length)}, minmax(0, 1fr))`;
    track.innerHTML = list.map((p, i) => {
      const cls = p.id === state.problemId ? 'active' : (completedSet[p.id] ? 'done' : '');
      return `<button class="dot-btn ${cls}" data-qidx="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
    }).join('');
    track.querySelectorAll('.dot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = list[Number(btn.dataset.qidx)];
        if (!target) return;
        state.problemId = target.id; state.revealed = 1; state.showHint = false; lastTypedKey = '';
        initJumble(target); render();
      });
    });
  }

  function renderQuestion(prob) {
    document.getElementById('questionCard').innerHTML = `
      <div class="q-meta">${prob.tag} · ${prob.steps.length} min steps</div>
      <p class="q-text">${prob.question}</p>`;
  }

  function checkJumble(prob) {
    state.jumbleChecked = true;
    let firstWrongIdx = -1, message = '';
    for (let i = 0; i < prob.steps.length; i++) {
      const picked = state.jumblePicked[i];
      if (!picked || picked.isDistractor) {
        firstWrongIdx = i;
        message = (picked && picked.why) || 'Distractor trap — remove it.';
        break;
      }
      if (picked.correctIndex !== i) {
        firstWrongIdx = i;
        message = `Expected a "${prob.steps[i].label}" step here.`;
        break;
      }
    }
    if (firstWrongIdx === -1) {
      markSolved(prob.id);
      state.jumbleResult = { ok: true };
    } else {
      state.jumbleResult = { ok: false, firstWrongIdx, message };
    }
    render();
  }

  function renderGuided(prob) {
    const area = document.getElementById('workArea');
    const total = prob.steps.length;
    const done = state.revealed >= total;
    const key = prob.id + ':' + state.revealed;
    const shouldType = key !== lastTypedKey;

    const stepsHtml = prob.steps.slice(0, state.revealed).map((s, i) => {
      const isLatest = i === state.revealed - 1 && shouldType;
      return `<div class="step-card ${i === total - 1 ? 'final' : ''}">
        <div class="step-num">${i + 1}</div>
        <div><div class="step-label">${s.label}</div><div class="step-body" ${isLatest ? 'id="typingStepBody"' : ''}>${isLatest ? '' : s.text}</div></div>
      </div>`;
    }).join('');

    area.innerHTML = `
      <div class="steps-list">
        <div class="wb-steps-col">${stepsHtml}</div>
        ${SHAPES.renderDiagram(prob, state.revealed, total, subCfg.sketchTitle)}
      </div>
      ${state.showHint ? `<div class="hint-box">💡 <strong>Hint:</strong> ${prob.hint}</div>` : ''}
      <div class="actions">
        ${!done ? `<button class="btn primary" id="nextStepBtn">Next Step ›</button>` : `<button class="btn primary" id="bottomNextQBtn">Next Q ›</button>`}
        <button class="btn" id="hintBtn">${state.showHint ? 'Hide Hint' : '💡 Hint'}</button>
        <button class="btn" id="resetBtn">↺ Reset</button>
      </div>`;

    if (shouldType) {
      lastTypedKey = key;
      const el = document.getElementById('typingStepBody');
      if (el) typeWriteElement(el, prob.steps[state.revealed - 1].text);
    }

    const advance = () => {
      state.revealed = Math.min(total, state.revealed + 1);
      if (state.revealed === total) markSolved(prob.id);
      render();
    };
    const nextBtn = document.getElementById('nextStepBtn');
    if (nextBtn) nextBtn.addEventListener('click', advance);
    const bottomNext = document.getElementById('bottomNextQBtn');
    if (bottomNext) {
      const list = currentProblems();
      bottomNext.disabled = list.findIndex(p => p.id === state.problemId) >= list.length - 1;
      bottomNext.addEventListener('click', () => goQuestionDelta(1));
    }
    document.getElementById('hintBtn').addEventListener('click', () => { state.showHint = !state.showHint; render(); });
    document.getElementById('resetBtn').addEventListener('click', () => { state.revealed = 1; state.showHint = false; lastTypedKey = ''; render(); });

    const dockPrimary = document.getElementById('dockPrimaryBtn');
    dockPrimary.textContent = !done ? 'Next Step ›' : 'Next Q ›';
    dockPrimary.disabled = done && currentProblems().findIndex(p => p.id === state.problemId) >= currentProblems().length - 1;
    dockPrimary.onclick = () => { if (!done) advance(); else goQuestionDelta(1); };
  }

  function renderJumble(prob) {
    const area = document.getElementById('workArea');
    const needed = prob.steps.length;
    const pickedHtml = state.jumblePicked.length === 0
      ? `<div class="empty-hint">Tap steps below in the exact minimum order (${needed} steps needed).</div>`
      : state.jumblePicked.map((item, idx) => {
          let cls = '';
          if (state.jumbleChecked && state.jumbleResult) {
            if (state.jumbleResult.ok || idx < state.jumbleResult.firstWrongIdx) cls = 'correct';
            else if (idx === state.jumbleResult.firstWrongIdx) cls = 'wrong';
          }
          return `<button class="tile ${cls}" data-remove="${idx}"><span><strong>${idx + 1}.</strong> ${item.text}</span><span class="tile-badge">✕</span></button>`;
        }).join('');
    const poolHtml = state.jumblePool.map((item, idx) =>
      `<button class="tile" data-pick="${idx}"><span>${item.text}</span><span class="tile-badge">+ Add</span></button>`
    ).join('');
    let fb = '';
    if (state.jumbleChecked && state.jumbleResult) {
      fb = state.jumbleResult.ok
        ? `<div class="feedback ok">✅ <strong>Perfect order!</strong> All ${needed} minimum steps nailed.</div>`
        : `<div class="feedback err">❌ <strong>Check Step ${state.jumbleResult.firstWrongIdx + 1}:</strong> ${state.jumbleResult.message}</div>`;
    }
    area.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.95rem;">Order the Steps</strong><span style="font-size:0.82rem;color:var(--muted);">Picked ${state.jumblePicked.length} / ${needed}</span></div>
      <div class="jumble-zone-label">Your Step Order (tap to remove)</div>
      <div class="answer-slots">${pickedHtml}</div>${fb}
      ${state.showHint ? `<div class="hint-box">💡 <strong>Hint:</strong> ${prob.hint}</div>` : ''}
      <div class="jumble-zone-label">Shuffled Steps + Traps (tap to add)</div>
      <div class="pool">${poolHtml}</div>
      <div class="actions">
        <button class="btn primary" id="checkOrderBtn" ${state.jumblePicked.length !== needed ? 'disabled' : ''}>Check Answer</button>
        <button class="btn" id="hintBtn">${state.showHint ? 'Hide Hint' : '💡 Hint'}</button>
        <button class="btn" id="reshuffleBtn">↻ Reshuffle</button>
      </div>`;
    area.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
      state.jumblePicked.push(state.jumblePool.splice(Number(b.dataset.pick), 1)[0]);
      state.jumbleChecked = false; state.jumbleResult = null; render();
    }));
    area.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
      state.jumblePool.push(state.jumblePicked.splice(Number(b.dataset.remove), 1)[0]);
      state.jumbleChecked = false; state.jumbleResult = null; render();
    }));
    document.getElementById('checkOrderBtn').addEventListener('click', () => checkJumble(prob));
    document.getElementById('hintBtn').addEventListener('click', () => { state.showHint = !state.showHint; render(); });
    document.getElementById('reshuffleBtn').addEventListener('click', () => { initJumble(prob); render(); });

    const dockPrimary = document.getElementById('dockPrimaryBtn');
    dockPrimary.textContent = 'Check Answer';
    dockPrimary.disabled = state.jumblePicked.length !== needed;
    dockPrimary.onclick = () => checkJumble(prob);
  }

  function render() {
    document.querySelectorAll('.tier-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.level) === state.level));
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
    document.getElementById('modeHint').textContent = state.mode === 'guided' ? 'Step-by-step on board' : 'Order shuffled steps';
    const prob = currentProblem();
    if (!prob) return;
    renderNav();
    renderQuestion(prob);
    if (state.mode === 'guided') renderGuided(prob);
    else renderJumble(prob);
  }

  // Bind controls
  document.querySelectorAll('.tier-btn').forEach(btn => btn.addEventListener('click', () => setLevel(Number(btn.dataset.level))));
  document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    if (state.mode === 'jumble') initJumble(currentProblem());
    render();
  }));
  document.getElementById('prevQBtn').addEventListener('click', () => goQuestionDelta(-1));
  document.getElementById('nextQBtn').addEventListener('click', () => goQuestionDelta(1));
  document.getElementById('dockPrevBtn').addEventListener('click', () => goQuestionDelta(-1));
  document.getElementById('dockNextBtn').addEventListener('click', () => goQuestionDelta(1));
  document.getElementById('dockHintBtn').addEventListener('click', () => { state.showHint = !state.showHint; render(); });

  function setFocusMode(enabled) {
    document.body.classList.toggle('focus-mode', enabled);
    const btn = document.getElementById('focusModeBtn');
    if (btn) btn.setAttribute('aria-pressed', String(enabled));
  }
  document.getElementById('focusModeBtn').addEventListener('click', () => setFocusMode(!document.body.classList.contains('focus-mode')));
  document.getElementById('focusExitBtn').addEventListener('click', () => setFocusMode(false));

  const aaBtn = document.getElementById('aaBtn');
  const aaPopover = document.getElementById('aaPopover');
  function closeAaMenu() { aaPopover.hidden = true; aaBtn.setAttribute('aria-expanded', 'false'); }
  aaBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = aaPopover.hidden;
    aaPopover.hidden = !next;
    aaBtn.setAttribute('aria-expanded', String(next));
  });
  document.querySelectorAll('#aaSizeGroup .aa-opt').forEach(b => b.addEventListener('click', () => { wbPrefs.size = b.dataset.size; applyWbPrefs(); }));
  document.querySelectorAll('#aaSpeedGroup .aa-opt').forEach(b => b.addEventListener('click', () => { wbPrefs.speed = b.dataset.speed; applyWbPrefs(); }));
  document.addEventListener('click', (e) => { if (!aaPopover.hidden && !e.target.closest('.aa-wrap')) closeAaMenu(); });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowLeft') goQuestionDelta(-1);
    else if (e.key === 'ArrowRight') goQuestionDelta(1);
    else if (e.key === '1') setLevel(1);
    else if (e.key === '2') setLevel(2);
    else if (e.key === '3') setLevel(3);
    else if (e.key === 'f' || e.key === 'F') setFocusMode(!document.body.classList.contains('focus-mode'));
    else if (e.key === 'Escape') {
      if (!aaPopover.hidden) closeAaMenu();
      else if (document.body.classList.contains('focus-mode')) setFocusMode(false);
    }
  });

  // Load Chapter Data Pack
  function resolvePackage() {
    if (chCfg.global === 'DEVAM_WB_DATA') {
      return ((window.DEVAM_WB_DATA || {})[SUBJECT] || {})[CH] || null;
    }
    return ((window[chCfg.global] || {})[CH]) || null;
  }

  function showLoadError() {
    document.getElementById('questionCard').innerHTML = '';
    document.getElementById('workArea').innerHTML = `
      <div class="offline-card">
        <h2>Could not load this chapter board</h2>
        <p>Connect once online to cache <strong>${chCfg.chip}</strong>, then it works 100% offline.</p>
      </div>`;
  }

  if (!chCfg) { showLoadError(); return; }
  const script = document.createElement('script');
  script.src = chCfg.file;
  script.onload = () => {
    const pkg = resolvePackage();
    if (!pkg || !Array.isArray(pkg.problems) || !pkg.problems.length) { showLoadError(); return; }
    document.title = `${pkg.title || chCfg.title} · Devam`;
    PROBLEMS = pkg.problems;
    // Pick first level that exists
    if (!PROBLEMS.some(p => p.level === state.level)) state.level = PROBLEMS[0].level || 1;
    state.problemId = currentProblems()[0].id;
    initJumble(currentProblem());
    render();
  };
  script.onerror = showLoadError;
  document.body.appendChild(script);
})();
