// ---------------------------------------------------------------------------
// STEP 3: FOCUS MODE (POMODORO + AMBIENT + SPLIT PDF) & PARENT COMMAND CENTER
// ---------------------------------------------------------------------------

const focusState = {
  presetMin: 25,
  remainingSec: 25 * 60,
  running: false,
  intervalId: null,
  zenMode: false,
  subjectId: 'SCIENCE',
  chapterNum: 1
};

function formatFocusClock(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playFocusChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.16;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.46);
    });
  } catch (e) {}
}

function stopFocusInterval() {
  if (focusState.intervalId) {
    clearInterval(focusState.intervalId);
    focusState.intervalId = null;
  }
}

function setFocusPreset(mins) {
  stopFocusInterval();
  focusState.running = false;
  focusState.presetMin = mins;
  focusState.remainingSec = mins * 60;
  renderFocusMode();
}

function toggleFocusTimer() {
  if (focusState.running) {
    stopFocusInterval();
    focusState.running = false;
    renderFocusMode();
    return;
  }
  focusState.running = true;
  focusState.intervalId = setInterval(() => {
    focusState.remainingSec = Math.max(0, focusState.remainingSec - 1);
    const digitsEl = document.getElementById('focusClockDigits');
    const ringEl = document.getElementById('focusRingFill');
    if (digitsEl) digitsEl.textContent = formatFocusClock(focusState.remainingSec);
    if (ringEl) {
      const total = Math.max(1, focusState.presetMin * 60);
      const circum = 2 * Math.PI * 92;
      const pctDone = 1 - focusState.remainingSec / total;
      ringEl.style.strokeDashoffset = String(circum * (1 - pctDone));
    }
    if (focusState.remainingSec <= 0) {
      stopFocusInterval();
      focusState.running = false;
      appState.focusSessions = (appState.focusSessions || 0) + 1;
      localStorage.setItem(classStorageKey('focus_sessions', ACTIVE_CLASS.id), String(appState.focusSessions));
      if (typeof idbPutProgress === 'function') idbPutProgress('focus_sessions', appState.focusSessions);
      recordStudyActivity('focus');
      playFocusChime();
      showToast(`Focus block complete! (${appState.focusSessions} total sessions)`);
      renderFocusMode();
    }
  }, 1000);
  renderFocusMode();
}

function resetFocusTimer() {
  stopFocusInterval();
  focusState.running = false;
  focusState.remainingSec = focusState.presetMin * 60;
  renderFocusMode();
}

function addFocusMinutes(delta) {
  focusState.remainingSec = Math.max(60, focusState.remainingSec + delta * 60);
  if (focusState.remainingSec > focusState.presetMin * 60) {
    focusState.presetMin = Math.ceil(focusState.remainingSec / 60);
  }
  renderFocusMode();
}

function toggleFocusZen() {
  focusState.zenMode = !focusState.zenMode;
  document.body.classList.toggle('focus-zen-active', focusState.zenMode);
  renderFocusMode();
}

function onFocusSubjectChange(subId) {
  focusState.subjectId = subId;
  focusState.chapterNum = 1;
  renderFocusMode();
}

function onFocusChapterChange(chNum) {
  focusState.chapterNum = Number(chNum) || 1;
}

function openFocusSplitPdf() {
  const sub = SUBJECTS.find(s => s.id === focusState.subjectId) || SUBJECTS[0];
  if (!sub) return;
  const chNum = Math.min(Math.max(1, focusState.chapterNum), sub.count);
  const pdfUrl = typeof sub.filePattern === 'function'
    ? sub.filePattern(chNum)
    : `${sub.folder}/ch${chNum}.pdf`;
  const chTitle = sub.chapters[chNum - 1] || `Chapter ${chNum}`;
  openReader(pdfUrl, `${sub.name} — Ch ${chNum}: ${chTitle}`, 'TEXTBOOK', { subjectId: sub.id, chapterNum: chNum });
  if (typeof toggleReaderSplitView === 'function') {
    toggleReaderSplitView(true);
  }
}

function onFocusNotesInput(val) {
  if (typeof saveScratchpadText === 'function') {
    saveScratchpadText(val);
  } else {
    localStorage.setItem(classStorageKey('scratchpad', ACTIVE_CLASS.id), val);
  }
}

function copyFocusNotes() {
  const notes = typeof getScratchpadText === 'function' ? getScratchpadText() : (localStorage.getItem('study_scratchpad_notes') || '');
  if (!notes.trim()) {
    showToast('Notes are empty.');
    return;
  }
  navigator.clipboard.writeText(notes).then(() => showToast('Focus notes copied!'));
}

function renderFocusMode() {
  const el = document.getElementById('iveFocusPage');
  if (!el) return;

  const totalSec = Math.max(1, focusState.presetMin * 60);
  const pctDone = Math.min(1, Math.max(0, 1 - focusState.remainingSec / totalSec));
  const radius = 92;
  const circum = 2 * Math.PI * radius;
  const dashOffset = circum * (1 - pctDone);

  const sub = SUBJECTS.find(s => s.id === focusState.subjectId) || SUBJECTS[0];
  const chOptions = sub ? sub.chapters.map((c, idx) => {
    const num = idx + 1;
    return `<option value="${num}" ${num === focusState.chapterNum ? 'selected' : ''}>Ch ${num}: ${escapeHtml(c)}</option>`;
  }).join('') : '';

  const savedNotes = typeof getScratchpadText === 'function' ? getScratchpadText() : (localStorage.getItem('study_scratchpad_notes') || '');
  const activeChannel = (typeof musicState !== 'undefined' && musicState.currentChannel) ? musicState.currentChannel : 'lofi';
  const isPlayingMusic = typeof musicState !== 'undefined' && musicState.isPlaying;

  el.innerHTML = `
    <div class="focus-wrap">
      <div class="focus-topbar">
        <div class="focus-title-group">
          <div class="focus-kicker">Distraction-Free Study Cockpit</div>
          <h1 class="focus-title">Focus Mode</h1>
        </div>
        <div class="focus-actions-row">
          <span class="ive-streak-pill">⏱ ${appState.focusSessions || 0} Sessions Done</span>
          <button class="btn-suave" onclick="toggleFocusZen()">${focusState.zenMode ? 'Show Rail' : 'Zen Fullscreen'}</button>
          <button class="btn-suave" onclick="navigateToDestination('home')">← Home</button>
        </div>
      </div>

      <div class="focus-grid">
        <div class="focus-card">
          <div class="focus-preset-row">
            ${[25, 50, 5, 15].map(m => `
              <button class="focus-preset-btn ${focusState.presetMin === m ? 'active' : ''}" onclick="setFocusPreset(${m})">
                ${m === 5 ? '5m Break' : m === 15 ? '15m Rest' : `${m}m Focus`}
              </button>
            `).join('')}
          </div>

          <div class="focus-ring-wrap">
            <svg class="focus-ring-svg" viewBox="0 0 210 210" aria-hidden="true">
              <circle class="focus-ring-bg" cx="105" cy="105" r="${radius}"></circle>
              <circle class="focus-ring-fill" id="focusRingFill" cx="105" cy="105" r="${radius}"
                stroke-dasharray="${circum}" stroke-dashoffset="${dashOffset}"></circle>
            </svg>
            <div class="focus-ring-center">
              <div class="focus-clock-digits" id="focusClockDigits">${formatFocusClock(focusState.remainingSec)}</div>
              <div class="focus-clock-sub">${focusState.running ? 'Focusing now…' : 'Ready to start'}</div>
            </div>
          </div>

          <div class="focus-controls-row">
            <button class="ive-btn-primary-pill" style="padding:10px 22px;" onclick="toggleFocusTimer()">
              ${focusState.running ? 'Pause' : 'Start Focus'}
            </button>
            <button class="btn-suave" onclick="resetFocusTimer()">Reset</button>
            <button class="btn-suave" onclick="addFocusMinutes(5)">+5m</button>
          </div>

          <div class="focus-ambient-box">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">Ambient Sound</span>
              <button class="btn-suave" style="padding:4px 10px;font-size:12px;" aria-label="${isPlayingMusic ? 'Mute ambient focus audio' : 'Play ambient focus audio'}" onclick="toggleMusicPlayback(); renderFocusMode();">
                ${isPlayingMusic ? '❚❚ Mute Audio' : '▶ Play Audio'}
              </button>
            </div>
            <div class="focus-ambient-pills">
              ${Object.entries(typeof FOCUS_CHANNELS !== 'undefined' ? FOCUS_CHANNELS : {}).map(([cid, ch]) => `
                <button class="focus-preset-btn ${activeChannel === cid ? 'active' : ''}" aria-label="Select ${escapeHtml(ch.name)} ambient sound" onclick="selectMusicChannel('${cid}'); renderFocusMode();">
                  ${escapeHtml(ch.name.split(' ')[0])}
                </button>
              `).join('')}
              <button class="focus-preset-btn ${window._focusYtOpen ? 'active' : ''}" aria-label="Toggle relaxing study piano player" onclick="window._focusYtOpen = !window._focusYtOpen; renderFocusMode();" title="Stream relaxing study piano from YouTube (requires internet)">
                🎵 YT Relaxing
              </button>
            </div>
            ${window._focusYtOpen ? `
              <div style="margin-top:10px;border-radius:10px;overflow:hidden;border:1px solid var(--border-subtle);">
                ${navigator.onLine === false
                  ? '<div style="padding:10px;font-size:12px;color:var(--text-secondary);">You are offline — use Brown Noise, Soft Rain, or Warm Tone above (100% offline).</div>'
                  : '<iframe width="100%" height="152" src="https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?rel=0" title="Relaxing Study Music" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>'}
              </div>
            ` : ''}
          </div>
        </div>

        <div class="focus-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--text-primary);">Textbook + Quick Notes</div>
              <div style="font-size:12px;color:var(--text-tertiary);">Dock your NCERT PDF on the left and capture key notes here.</div>
            </div>
            <button class="ive-btn-primary-pill" style="padding:8px 16px;font-size:13px;" onclick="openFocusSplitPdf()">
              ◫ Open Split PDF
            </button>
          </div>

          <div class="focus-study-selectors">
            <select class="focus-select" aria-label="Select Subject" onchange="onFocusSubjectChange(this.value)">
              ${SUBJECTS.map(s => `<option value="${s.id}" ${s.id === focusState.subjectId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
            </select>
            <select class="focus-select" aria-label="Select Chapter" onchange="onFocusChapterChange(this.value)">
              ${chOptions}
            </select>
          </div>

          <textarea class="focus-notes-area" id="focusNotesArea" placeholder="Write key definitions, formulas, or questions as you read..." oninput="onFocusNotesInput(this.value)">${escapeHtml(savedNotes)}</textarea>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;color:var(--text-tertiary);">Auto-saved offline to Scratchpad</span>
            <div style="display:flex;gap:8px;">
              <button class="btn-suave" onclick="copyFocusNotes()">Copy Notes</button>
              <button class="btn-suave" onclick="switchTab('quiz')">Quick Quiz →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// PARENT MODE: ACADEMIC COMMAND CENTER
// ---------------------------------------------------------------------------
const parentPaperState = {
  subjectId: 'SCIENCE',
  termMode: 'ANNUAL'
};

function toggleParentMode(forceState) {
  const next = typeof forceState === 'boolean' ? forceState : !appState.parentMode;
  if (next && typeof isParentModeUnlocked === 'function' && !isParentModeUnlocked()) {
    if (typeof promptDevamLock === 'function') {
      promptDevamLock({
        title: 'Parent Command Center Locked',
        subtitle: 'Enter the Parent passcode to switch into Parent View.',
        placeholder: 'Enter parent passcode',
        inputMode: 'text',
        expectedCode: typeof PARENT_MODE_PASSCODE !== 'undefined' ? PARENT_MODE_PASSCODE : 'Madhav_99',
        storageKey: 'devam_parent_unlocked',
        onUnlock: () => toggleParentMode(true),
        onCancel: () => {
          appState.parentMode = false;
          document.body.classList.remove('parent-mode-active');
          if (typeof syncAvatarSwipeSwitcher === 'function') syncAvatarSwipeSwitcher(0);
        }
      });
    }
    return;
  }

  appState.parentMode = next;
  try { localStorage.setItem('study_parent_mode', String(next)); } catch (e) {}
  document.body.classList.toggle('parent-mode-active', next);
  if (typeof syncAvatarSwipeSwitcher === 'function') syncAvatarSwipeSwitcher(next ? 1 : 0);
  if (next) {
    switchTab('parent');
    showToast('Parent Command Center enabled');
  } else {
    try { sessionStorage.removeItem('devam_parent_unlocked'); } catch (e) {}
    const parentMount = document.getElementById('parentContextMount');
    if (parentMount) parentMount.innerHTML = '';
    const parentPage = document.getElementById('iveParentPage');
    if (parentPage) parentPage.innerHTML = '';
    navigateToDestination('home');
    showToast('Switched back to Student Mode');
  }
}

/* ============================================================================
 * AvatarSwipeSwitcher — Vertical Swipe-to-Switch Account Avatar (Student ↔ Parent)
 * ============================================================================ */
const AVATAR_SWIPE_PROFILES = [
  {
    id: 'student',
    name: 'Devam (Class VI)',
    src: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' +
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>' +
      '<circle cx="40" cy="40" r="40" fill="url(#g1)"/>' +
      '<text x="40" y="51" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="34" font-weight="800" fill="#ffffff">D</text>' +
      '</svg>'
    )
  },
  {
    id: 'class10',
    name: 'Class X (Board Exam Mode)',
    src: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' +
      '<defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>' +
      '<circle cx="40" cy="40" r="40" fill="url(#g3)"/>' +
      '<text x="40" y="51" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="32" font-weight="800" fill="#ffffff">X</text>' +
      '</svg>'
    )
  },
  {
    id: 'parent',
    name: 'Parent (Command Center)',
    src: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' +
      '<defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>' +
      '<circle cx="40" cy="40" r="40" fill="url(#g2)"/>' +
      '<text x="40" y="51" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="34" font-weight="800" fill="#ffffff">P</text>' +
      '</svg>'
    )
  }
];

let _avatarActiveIdx = 0;

function syncAvatarSwipeSwitcher(idx) {
  const el = document.getElementById('avatarSwipeSwitcher');
  const curImg = document.getElementById('avatarLayerCurrent');
  const incImg = document.getElementById('avatarLayerIncoming');
  if (!el || !curImg || !incImg) return;
  const safeIdx = ((idx % AVATAR_SWIPE_PROFILES.length) + AVATAR_SWIPE_PROFILES.length) % AVATAR_SWIPE_PROFILES.length;
  _avatarActiveIdx = safeIdx;
  const prof = AVATAR_SWIPE_PROFILES[safeIdx];
  const altProf = AVATAR_SWIPE_PROFILES[(safeIdx + 1) % AVATAR_SWIPE_PROFILES.length];
  curImg.style.transition = 'none';
  incImg.style.transition = 'none';
  curImg.src = prof.src;
  curImg.alt = prof.name;
  incImg.src = altProf.src;
  incImg.alt = altProf.name;
  curImg.style.transform = 'translateY(0)';
  incImg.style.transform = 'translateY(-100%)';
  incImg.style.opacity = '0';
  el.setAttribute('aria-label', `Account switcher: ${prof.name}. Swipe up or down, or press ArrowUp / ArrowDown to switch. Press Enter for More & Settings.`);
  el.setAttribute('title', `${prof.name} · Swipe up/down to switch · Tap for More`);
}

function initAvatarSwipeSwitcher() {
  const el = document.getElementById('avatarSwipeSwitcher');
  const curImg = document.getElementById('avatarLayerCurrent');
  const incImg = document.getElementById('avatarLayerIncoming');
  const liveEl = document.getElementById('avatarSwitcherLive');
  if (!el || !curImg || !incImg || el.dataset.swipeReady === '1') return;
  el.dataset.swipeReady = '1';

  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dragging = false;
  let settling = false;
  let startY = 0;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;
  let currentDy = 0;
  let previewDir = 0;
  let pointerId = null;

  const getNextIdx = (dir) => {
    const n = AVATAR_SWIPE_PROFILES.length;
    return dir > 0 ? (_avatarActiveIdx + 1) % n : (_avatarActiveIdx - 1 + n) % n;
  };

  const announce = (profile) => {
    if (liveEl) liveEl.textContent = `Switched to ${profile.name}`;
  };

  const onProfileChange = (nextIdx, profile) => {
    announce(profile);
    if (profile.id === 'class10') {
      if (ACTIVE_CLASS.id !== '10') {
        try { localStorage.setItem('study_parent_mode', 'false'); } catch (e) {}
        setActiveClass('10');
        return;
      }
      if (appState.parentMode) toggleParentMode(false);
      if (typeof openAnnualPaperStudio === 'function') openAnnualPaperStudio('MATH');
      return;
    }
    if (profile.id === 'student') {
      if (ACTIVE_CLASS.id !== '6') {
        try { localStorage.setItem('study_parent_mode', 'false'); } catch (e) {}
        setActiveClass('6');
        return;
      }
      if (Boolean(appState.parentMode)) toggleParentMode(false);
      return;
    }
    if (profile.id === 'parent') {
      if (!Boolean(appState.parentMode)) toggleParentMode(true);
    }
  };

  const commitSwitch = (dir, fromDy = 0) => {
    if (settling) return;
    settling = true;
    const nextIdx = getNextIdx(dir);
    const nextProf = AVATAR_SWIPE_PROFILES[nextIdx];
    incImg.src = nextProf.src;
    incImg.style.opacity = '1';

    if (reducedMotion()) {
      syncAvatarSwipeSwitcher(nextIdx);
      settling = false;
      onProfileChange(nextIdx, nextProf);
      return;
    }

    // Place layers at current dragged positions before animating settle
    curImg.style.transition = 'none';
    incImg.style.transition = 'none';
    curImg.style.transform = `translateY(${fromDy}px)`;
    incImg.style.transform = `translateY(calc(${-dir * 100}% + ${fromDy}px))`;
    void curImg.offsetHeight; // force reflow

    curImg.style.transition = 'transform 0.2s ease-in';
    incImg.style.transition = 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
    curImg.style.transform = `translateY(${dir * 100}%)`;
    incImg.style.transform = 'translateY(0)';

    setTimeout(() => {
      syncAvatarSwipeSwitcher(nextIdx);
      settling = false;
      onProfileChange(nextIdx, nextProf);
    }, 350);
  };

  const snapBack = () => {
    if (reducedMotion()) {
      syncAvatarSwipeSwitcher(_avatarActiveIdx);
      return;
    }
    const dir = previewDir || 1;
    curImg.style.transition = 'transform 0.2s ease-out';
    incImg.style.transition = 'transform 0.2s ease-out';
    curImg.style.transform = 'translateY(0)';
    incImg.style.transform = `translateY(${-dir * 100}%)`;
    setTimeout(() => {
      if (!dragging && !settling) {
        incImg.style.opacity = '0';
      }
    }, 210);
  };

  el.addEventListener('pointerdown', (e) => {
    if (settling || (e.pointerType === 'mouse' && e.button !== 0)) return;
    dragging = true;
    pointerId = e.pointerId;
    startY = e.clientY;
    lastY = e.clientY;
    lastT = performance.now();
    velocity = 0;
    currentDy = 0;
    previewDir = 0;
    try { el.setPointerCapture(pointerId); } catch (_) {}
    curImg.style.transition = 'none';
    incImg.style.transition = 'none';
  });

  el.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    const h = el.clientHeight || 38;
    const rawDy = e.clientY - startY;
    const dy = Math.max(-h, Math.min(h, rawDy));
    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    velocity = (e.clientY - lastY) / dt; // px/ms
    lastY = e.clientY;
    lastT = now;
    currentDy = dy;

    if (Math.abs(dy) < 2) return;
    const dir = dy > 0 ? 1 : -1;
    if (dir !== previewDir) {
      previewDir = dir;
      incImg.src = AVATAR_SWIPE_PROFILES[getNextIdx(dir)].src;
      incImg.style.opacity = '1';
    }
    curImg.style.transform = `translateY(${dy}px)`;
    incImg.style.transform = `translateY(calc(${-dir * 100}% + ${dy}px))`;
  });

  const finishDrag = (e, cancelled = false) => {
    if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
    dragging = false;
    try { el.releasePointerCapture(pointerId); } catch (_) {}
    pointerId = null;

    if (cancelled) {
      snapBack();
      return;
    }

    const h = el.clientHeight || 38;
    const absDy = Math.abs(currentDy);
    const absV = Math.abs(velocity);

    if (absDy <= 6 && absV <= 0.5) {
      // Plain tap / click → open Settings & More
      snapBack();
      if (typeof navigateToDestination === 'function') navigateToDestination('more');
      return;
    }

    if (absDy > h * 0.35 || (absV > 0.5 && absDy > 6)) {
      const dir = currentDy > 0 ? 1 : -1;
      commitSwitch(dir, currentDy);
    } else {
      snapBack();
    }
  };

  el.addEventListener('pointerup', (e) => finishDrag(e, false));
  el.addEventListener('pointercancel', (e) => finishDrag(e, true));

  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      commitSwitch(1, 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      commitSwitch(-1, 0);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (typeof navigateToDestination === 'function') navigateToDestination('more');
    }
  });

  const initIdx = (appState && appState.parentMode && typeof isParentModeUnlocked === 'function' && isParentModeUnlocked())
    ? 2
    : (ACTIVE_CLASS.id === '10' ? 1 : 0);
  syncAvatarSwipeSwitcher(initIdx);
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAvatarSwipeSwitcher);
  } else {
    initAvatarSwipeSwitcher();
  }
}

function assignWeakChapterToToday(subjectId, chapterNum) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return;
  saveLastStudied(subjectId, chapterNum);
  const assignedObj = { subjectId, chapterNum: Number(chapterNum), date: todayIsoKey() };
  appState.parentAssigned = assignedObj;
  try {
    localStorage.setItem(classStorageKey('parent_assigned', ACTIVE_CLASS.id), JSON.stringify(assignedObj));
  } catch (e) {}
  if (typeof idbPutProgress === 'function') idbPutProgress('parent_assigned', assignedObj);
  renderParentMode();
  showToast(`Pinned ${SUBJECT_SHORT_NAMES[subjectId] || sub.name} Ch ${chapterNum} as Parent's Pick on Home!`);
}

function parentLaunchPaper(printNow = false) {
  const subId = parentPaperState.subjectId || 'SCIENCE';
  const term = parentPaperState.termMode || 'ANNUAL';
  if (!EXAM_BLUEPRINTS[subId]) {
    const sub = SUBJECTS.find(s => s.id === subId);
    if (sub && sub.samplePaper) {
      openReader(sub.samplePaper, `${sub.name} — Official School Sample Paper`, 'SAMPLE PAPER', { subjectId: sub.id });
    } else {
      startQuiz(subId, term);
    }
    return;
  }
  annualPaperState.subjectId = subId;
  annualPaperState.termMode = term;
  annualPaperState.replicaMode = true;
  annualPaperState.paper = buildAnnualPaper(subId, annualPaperState.setMode || 'A', term);
  switchTab('papers');
  renderAnnualPaperStudio();
  if (printNow) {
    setTimeout(() => {
      if (typeof printAnnualPaper === 'function') printAnnualPaper();
    }, 250);
  }
}

function renderCognitiveRadarSvg(pillars) {
  if (!pillars || !pillars.length) return '';
  const cx = 120, cy = 120, maxR = 74;
  const n = pillars.length;
  const pt = (idx, r) => {
    const a = (Math.PI * 2 * idx) / n - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  const rings = [0.33, 0.66, 1].map(f => {
    const pts = pillars.map((_, i) => pt(i, maxR * f).map(v => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
  }).join('');
  const axes = pillars.map((_, i) => {
    const [x, y] = pt(i, maxR);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
  }).join('');
  const dataPts = pillars.map((p, i) => {
    const r = maxR * Math.max(0.14, (Number(p.pct) || 0) / 100);
    return pt(i, r).map(v => v.toFixed(1)).join(',');
  }).join(' ');
  const dots = pillars.map((p, i) => {
    const r = maxR * Math.max(0.14, (Number(p.pct) || 0) / 100);
    const [x, y] = pt(i, r);
    const [lx, ly] = pt(i, maxR + 22);
    return `
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${p.accent || '#38bdf8'}" stroke="#0f172a" stroke-width="1.2"/>
      <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="700" fill="currentColor" opacity="0.88">${escapeHtml(p.shortLabel)}</text>
    `;
  }).join('');
  return `
    <svg viewBox="0 0 240 240" width="230" height="230" role="img" aria-label="8 Cognitive Pillars Radar Chart" style="max-width:100%;height:auto;color:var(--text-secondary);">
      ${rings}
      ${axes}
      <polygon points="${dataPts}" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
      ${dots}
    </svg>
  `;
}

function renderParentCognitivePanelHtml() {
  if (typeof computeCognitiveProfile !== 'function') return '';
  const prof = computeCognitiveProfile();
  if (!prof || !prof.pillars || !prof.pillars.length) return '';

  const strengthsHtml = prof.strengths.length
    ? prof.strengths.map(s => `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:9px;background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.24);margin-top:6px;">
          <div>
            <div style="font-size:12.5px;font-weight:700;color:var(--text-primary);">${s.icon} ${escapeHtml(s.label)}</div>
            <div style="font-size:11px;color:var(--text-tertiary);">${escapeHtml(s.evidence)}</div>
          </div>
          <span class="parent-cog-tier" style="color:#34d399;">${escapeHtml(s.tier)}</span>
        </div>
      `).join('')
    : '<div style="font-size:12.5px;color:var(--text-tertiary);margin-top:6px;">Complete a Deep Learning prediction or Interactive Lab to populate strengths.</div>';

  const growthHtml = prof.growthOps.map(g => {
    const onclickCode = g.actionType === 'deep'
      ? `openDeepMission('${escapeJs(g.id)}')`
      : (g.actionType === 'lab'
        ? `openReader('${escapeJs(g.path)}', '${escapeJs(g.title)}', 'INTERACTIVE')`
        : `switchTab('focus')`);
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;border-radius:9px;background:rgba(168,85,247,0.08);border:1px solid rgba(168,85,247,0.24);margin-top:6px;">
        <div style="min-width:150px;flex:1;">
          <div style="font-size:12px;font-weight:700;color:var(--text-primary);">${g.pillar.icon} Build ${escapeHtml(g.pillar.label)}</div>
          <div style="font-size:11px;color:var(--text-tertiary);">Next Lab: ${escapeHtml(g.title)}</div>
        </div>
        <button class="btn-suave primary" style="font-size:11px;padding:4px 9px;" onclick="${onclickCode}">Launch Lab ›</button>
      </div>
    `;
  }).join('');

  const reflHtml = prof.reflections.length
    ? prof.reflections.map(r => `
        <div class="parent-cog-refl-item">
          <div style="font-size:11px;font-weight:700;color:#fbbf24;">🔭 ${escapeHtml(r.missionTitle)}</div>
          <div style="color:var(--text-primary);margin-top:2px;">“${escapeHtml(r.text)}”</div>
        </div>
      `).join('')
    : '<div style="font-size:12px;color:var(--text-tertiary);margin-top:6px;">No curiosity reflections saved yet — Devam’s 1-line lab takeaways will appear here automatically.</div>';

  return `
    <div class="parent-panel" style="margin-bottom:18px;">
      <div class="parent-panel-title">
        <span>🧠 Cognitive Mind-Building Profile (8 Thinking Pillars)</span>
        <span style="font-size:11px;color:var(--text-tertiary);">${prof.totals.predCount} predictions · ${prof.totals.reflCount} reflections · ${prof.totals.masteredMissions} frontier labs</span>
      </div>

      <div class="parent-cog-grid">
        <div class="parent-cog-radar-wrap">
          ${renderCognitiveRadarSvg(prof.pillars)}
          <div style="font-size:11px;color:var(--text-tertiary);text-align:center;">Transferable thinking muscles across Deep Learning &amp; Labs</div>
        </div>

        <div class="parent-cog-bars">
          ${prof.pillars.map(p => `
            <div class="parent-cog-bar-item">
              <div class="parent-cog-bar-top">
                <span style="color:var(--text-primary);">${p.icon} ${escapeHtml(p.label)}</span>
                <span class="parent-cog-tier">${escapeHtml(p.tier)}</span>
              </div>
              <div class="parent-bar-track" style="height:6px;margin-bottom:4px;">
                <div class="parent-bar-fill" style="width:${Math.max(4, p.pct)}%;background:${p.accent};"></div>
              </div>
              <div style="font-size:10.5px;color:var(--text-tertiary);">${escapeHtml(p.evidence)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="parent-cog-insights-row">
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#34d399;">Top Thinking Strengths</div>
          ${strengthsHtml}
        </div>
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#c084fc;">Actionable Next-Step Labs</div>
          ${growthHtml}
        </div>
        <div>
          <div style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#fbbf24;">Recent Curiosity &amp; Reflection Notes</div>
          ${reflHtml}
        </div>
      </div>
    </div>
  `;
}

function renderParentMode() {
  const el = document.getElementById('iveParentPage');
  if (!el) return;

  const totalChapters = SUBJECTS.reduce((acc, s) => acc + s.count, 0) || 1;
  const completedChapters = SUBJECTS.reduce((acc, s) => {
    return acc + s.chapters.filter((_, idx) => isChapterDone(s.id, idx + 1)).length;
  }, 0);
  const overallPct = Math.round((completedChapters / totalChapters) * 100);
  const streak = computeActiveStudyStreak();
  const dueConcepts = countConceptsToRevise();
  const missedCards = appState.missedQuizCards || [];
  const deepTotal = (DEEP_LEARNING_DATA.missions || []).length || 9;
  const deepDone = Object.keys(appState.deepMastered || {}).filter(k => appState.deepMastered[k]).length;
  const examSummary = getUpcomingExamSummary();

  // Identify up to 5 priority chapters (missed quiz items or incomplete core chapters)
  const priorityChapters = [];
  const seenKey = new Set();
  missedCards.forEach(c => {
    const key = `${c.subjectId}_${c.chapterNum}`;
    if (!seenKey.has(key) && c.subjectId && c.chapterNum) {
      seenKey.add(key);
      const sub = SUBJECTS.find(s => s.id === c.subjectId);
      if (sub) {
        priorityChapters.push({
          subjectId: sub.id,
          subjectName: SUBJECT_SHORT_NAMES[sub.id] || sub.name,
          chapterNum: c.chapterNum,
          title: sub.chapters[c.chapterNum - 1] || `Chapter ${c.chapterNum}`,
          reason: 'Missed quiz concept'
        });
      }
    }
  });

  ['SCIENCE', 'MATH', 'SSC', 'ENGLISH'].forEach(sid => {
    const sub = SUBJECTS.find(s => s.id === sid);
    if (!sub) return;
    for (let i = 1; i <= sub.count && priorityChapters.length < 6; i++) {
      const key = `${sid}_${i}`;
      if (!seenKey.has(key) && !isChapterDone(sid, i)) {
        seenKey.add(key);
        priorityChapters.push({
          subjectId: sid,
          subjectName: SUBJECT_SHORT_NAMES[sid] || sub.name,
          chapterNum: i,
          title: sub.chapters[i - 1] || `Chapter ${i}`,
          reason: 'Pending chapter'
        });
        break;
      }
    }
  });

  el.innerHTML = `
    <div class="parent-wrap">
      <div class="parent-banner">
        <div>
          <div class="focus-kicker">Parent Command Center · ${escapeHtml(ACTIVE_CLASS.label)}</div>
          <h1 class="focus-title">Academic Readiness &amp; Diagnostics</h1>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;">
            ${examSummary.nextExam
              ? `Next Exam: <strong>${escapeHtml(examSummary.nextExam.subjectName)}</strong> (${escapeHtml(examSummary.upcomingTerm.label)}) in ${examSummary.daysToNextExam} day(s)`
              : 'All 2026–27 scheduled exams reviewed ✓'}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-suave" onclick="switchTab('exams')">Exam Datesheets</button>
          <button class="ive-btn-primary-pill" style="padding:8px 18px;font-size:13px;" onclick="toggleParentMode(false)">
            Return to Student View
          </button>
        </div>
      </div>

      <div class="parent-kpi-grid">
        <div class="parent-kpi-card">
          <span class="parent-kpi-label">Syllabus Completion</span>
          <span class="parent-kpi-val">${overallPct}%</span>
          <span class="parent-kpi-sub">${completedChapters} of ${totalChapters} chapters done</span>
        </div>
        <div class="parent-kpi-card">
          <span class="parent-kpi-label">Active Streak</span>
          <span class="parent-kpi-val">${streak}d</span>
          <span class="parent-kpi-sub">${appState.focusSessions || 0} focus blocks logged</span>
        </div>
        <div class="parent-kpi-card">
          <span class="parent-kpi-label">Revision Queue</span>
          <span class="parent-kpi-val">${dueConcepts + missedCards.length}</span>
          <span class="parent-kpi-sub">${missedCards.length} missed quiz · ${dueConcepts} due cards</span>
        </div>
        <div class="parent-kpi-card">
          <span class="parent-kpi-label">Deep Learning Lab</span>
          <span class="parent-kpi-val">${deepDone}/${deepTotal}</span>
          <span class="parent-kpi-sub">Frontier missions mastered</span>
        </div>
      </div>

      ${renderParentCognitivePanelHtml()}

      <div class="parent-two-col">
        <div class="parent-panel">
          <div class="parent-panel-title">
            <span>Subject Readiness Breakdown</span>
            <button class="btn-suave" style="font-size:12px;padding:4px 10px;" onclick="switchTab('curriculum')">Full Matrix →</button>
          </div>
          ${SUBJECTS.map(sub => {
            const pct = computeSubjectProgressPct(sub.id);
            const done = sub.chapters.filter((_, idx) => isChapterDone(sub.id, idx + 1)).length;
            const mc = subjectMasteryCounts(sub.id);
            return `
              <div class="parent-sub-row">
                <div class="parent-sub-head">
                  <span>${escapeHtml(sub.name)} <span style="color:var(--text-tertiary);font-weight:500;">(${done}/${sub.count} ch)</span></span>
                  <span style="display:inline-flex;align-items:center;gap:8px;">
                    <span>${pct}%${mc.total ? ` · ${mc.mastered}/${mc.total} concepts` : ''}</span>
                    ${sub.id !== 'FRENCH' ? `<button class="btn-suave" style="font-size:11px;padding:2px 8px;" onclick="startQuiz('${sub.id}', 'ANNUAL')">Annual Quiz ›</button>` : ''}
                  </span>
                </div>
                <div class="parent-bar-track">
                  <div class="parent-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:18px;">
          <div class="parent-panel">
            <div class="parent-panel-title">
              <span>1-Click School Paper &amp; Print</span>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);">
              ${EXAM_BLUEPRINTS[parentPaperState.subjectId]
                ? 'Generate and print an official Bloom Public School replica paper (white paper, term-specific syllabus).'
                : 'Open the official Bloom Public School sample paper PDF, syllabus PDF, or launch a 5-question term quiz.'}
            </div>
            <div class="focus-study-selectors">
              <select class="focus-select" aria-label="Paper Subject" onchange="parentPaperState.subjectId = this.value; renderParentMode();">
                <option value="SCIENCE" ${parentPaperState.subjectId === 'SCIENCE' ? 'selected' : ''}>Science</option>
                <option value="MATH" ${parentPaperState.subjectId === 'MATH' ? 'selected' : ''}>Mathematics</option>
                <option value="SSC" ${parentPaperState.subjectId === 'SSC' ? 'selected' : ''}>Social Science</option>
                <option value="ENGLISH" ${parentPaperState.subjectId === 'ENGLISH' ? 'selected' : ''}>English</option>
                <option value="HINDI" ${parentPaperState.subjectId === 'HINDI' ? 'selected' : ''}>Hindi</option>
                <option value="SANSKRIT" ${parentPaperState.subjectId === 'SANSKRIT' ? 'selected' : ''}>Sanskrit</option>
              </select>
              <select class="focus-select" aria-label="Paper Term" onchange="parentPaperState.termMode = this.value; renderParentMode();">
                <option value="PA1" ${parentPaperState.termMode === 'PA1' ? 'selected' : ''}>PA-1 (25M · 1h)</option>
                <option value="MIDTERM" ${parentPaperState.termMode === 'MIDTERM' ? 'selected' : ''}>Mid-Term (60M · 2.5h)</option>
                <option value="PA2" ${parentPaperState.termMode === 'PA2' ? 'selected' : ''}>PA-2 (25M · 1h)</option>
                <option value="ANNUAL" ${parentPaperState.termMode === 'ANNUAL' ? 'selected' : ''}>Annual (60M · 2.5h)</option>
              </select>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${EXAM_BLUEPRINTS[parentPaperState.subjectId] ? `
                <button class="ive-btn-primary-pill" style="padding:9px 18px;font-size:13px;" onclick="parentLaunchPaper(true)">
                  🖨 1-Click Print Replica
                </button>
                <button class="btn-suave" onclick="parentLaunchPaper(false)">Preview Paper</button>
              ` : `
                <button class="ive-btn-primary-pill" style="padding:9px 18px;font-size:13px;" onclick="parentLaunchPaper(false)">
                  📄 Open School Sample PDF
                </button>
                <button class="btn-suave" onclick="startQuiz('${parentPaperState.subjectId}', '${parentPaperState.termMode}')">
                  ⚡ ${parentPaperState.termMode} Quiz ›
                </button>
              `}
            </div>
          </div>

          ${(() => {
            const weakConcepts = typeof getWeakConceptsList === 'function' ? getWeakConceptsList(6) : [];
            return `
          <div class="parent-panel">
            <div class="parent-panel-title">
              <span>🎯 Weak Concepts (Concept-Level Diagnostics)</span>
              <span style="font-size:11px;color:var(--text-tertiary);">${weakConcepts.length} flagged</span>
            </div>
            ${weakConcepts.length ? weakConcepts.map(wc => {
              const sb = typeof findSandboxForConcept === 'function' ? findSandboxForConcept(wc.subjectId, wc.chapterNum, wc.conceptId) : null;
              const isPinned = Boolean(
                appState.parentAssigned &&
                appState.parentAssigned.subjectId === wc.subjectId &&
                Number(appState.parentAssigned.chapterNum) === Number(wc.chapterNum) &&
                appState.parentAssigned.date === todayIsoKey()
              );
              const statLine = wc.attempts > 0
                ? `${wc.right}/${wc.attempts} right (${wc.accuracy}%)${wc.missedInQuiz ? ' · Due in Revise' : ''}`
                : 'Missed in quiz · Due in Revise';
              return `
              <div class="parent-weak-item">
                <div>
                  <div style="font-size:13px;font-weight:600;color:var(--text-primary);">${escapeHtml(wc.title)}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${escapeHtml(wc.subjectName)} · Ch ${wc.chapterNum} · ${statLine}</div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="btn-suave primary" style="font-size:11px;padding:4px 9px;" onclick="jumpToConceptRevise('${wc.subjectId}', ${wc.chapterNum}, '${escapeJs(wc.conceptId)}')">Revise Concept ›</button>
                  ${sb ? `<button class="btn-suave gemini-btn" style="font-size:11px;padding:4px 9px;" onclick="openReader('${escapeJs(sb.path)}', '${escapeJs(sb.title)}', 'INTERACTIVE', { subjectId: '${wc.subjectId}', chapterNum: ${wc.chapterNum} })">🧪 Sandbox ›</button>` : ''}
                  <button class="btn-suave ${isPinned ? 'primary' : ''}" style="font-size:11px;padding:4px 9px;" onclick="assignWeakChapterToToday('${wc.subjectId}', ${wc.chapterNum})">${isPinned ? '✓ Pinned' : 'Pin Today'}</button>
                </div>
              </div>
              `;
            }).join('') : '<div style="font-size:13px;color:var(--text-tertiary);">No weak concepts flagged yet — take a quiz or mock exam to populate concept diagnostics.</div>'}
          </div>`;
          })()}

          <div class="parent-panel">
            <div class="parent-panel-title">
              <span>Priority Weaknesses &amp; Next Actions</span>
            </div>
            ${priorityChapters.length ? priorityChapters.map(item => {
              const isPinned = Boolean(
                appState.parentAssigned &&
                appState.parentAssigned.subjectId === item.subjectId &&
                Number(appState.parentAssigned.chapterNum) === Number(item.chapterNum) &&
                appState.parentAssigned.date === todayIsoKey()
              );
              return `
              <div class="parent-weak-item">
                <div>
                  <div style="font-size:13px;font-weight:600;color:var(--text-primary);">${escapeHtml(item.subjectName)} · Ch ${item.chapterNum}: ${escapeHtml(item.title)}</div>
                  <div style="font-size:11px;color:var(--text-tertiary);">${escapeHtml(item.reason)}</div>
                </div>
                <div style="display:flex;gap:6px;">
                  <button class="btn-suave ${isPinned ? 'primary' : ''}" style="font-size:11px;padding:4px 9px;" onclick="assignWeakChapterToToday('${item.subjectId}', ${item.chapterNum})">${isPinned ? '✓ Pinned Today' : 'Pin for Today'}</button>
                  <button class="btn-suave" style="font-size:11px;padding:4px 9px;" onclick="openChapter('${item.subjectId}', ${item.chapterNum})">Open</button>
                </div>
              </div>
              `;
            }).join('') : '<div style="font-size:13px;color:var(--text-tertiary);">No weak chapters flagged right now.</div>'}
          </div>
        </div>
      </div>

      <div class="parent-panel">
        <div class="parent-panel-title"><span>Full Multi-Tab Command Shortcuts</span></div>
        <div class="parent-quick-tabs">
          <button class="btn-suave" onclick="switchTab('curriculum')">Subjects Matrix</button>
          <button class="btn-suave" onclick="switchTab('papers')">Exam Paper Studio</button>
          <button class="btn-suave" onclick="switchTab('exams')">Bloom 2026–27 Datesheets</button>
          <button class="btn-suave" onclick="switchTab('quiz')">Chapter Quiz</button>
          <button class="btn-suave" onclick="switchTab('concepts')">Spaced Repetition Hub</button>
          <button class="btn-suave" onclick="switchTab('formulas')">Formulas &amp; Grammar</button>
          <button class="btn-suave" onclick="switchTab('deep')">Deep Learning Lab</button>
          <button class="btn-suave" onclick="switchTab('focus')">Focus Mode</button>
        </div>
      </div>
    </div>
  `;
}
