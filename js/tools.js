// ---------------------------------------------------------------------------
// VIEW 1: FULL-SPACE CONNECTED SUBJECT STUDIO (iPadOS / macOS Scroll-Snap)
// ---------------------------------------------------------------------------
function setSubjectViewMode(mode) {
  appState.subjectViewMode = mode === 'grid' ? 'grid' : 'swipe';
  localStorage.setItem('study_subject_view_mode', appState.subjectViewMode);
  renderCurriculum();
}

function stepSubjectSwipe(delta) {
  const query = appState.searchQuery.toLowerCase().trim();
  const filtered = SUBJECTS.filter(s => !query || s.name.toLowerCase().includes(query) || s.book.toLowerCase().includes(query) || s.chapters.some(c => c.toLowerCase().includes(query)));
  if (!filtered.length) return;
  const nextIdx = ((appState.subjectSwipeIndex + delta) % filtered.length + filtered.length) % filtered.length;
  selectSubjectSwipeIndex(nextIdx);
}

function selectSubjectSwipeIndex(idx) {
  appState.subjectSwipeIndex = idx;
  const track = document.getElementById('subjectScrollSnapTrack');
  const slide = document.getElementById(`subject-slide-${idx}`);
  if (track && slide) {
    track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    updateSubjectSwipeIndicators(idx);
  } else {
    renderCurriculum();
  }
}

function updateSubjectSwipeIndicators(idx) {
  appState.subjectSwipeIndex = idx;
  document.querySelectorAll('.swipe-subject-pill[data-sub-idx]').forEach(btn => {
    const active = Number(btn.dataset.subIdx) === idx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.swipe-dot[data-sub-idx]').forEach(dot => {
    dot.classList.toggle('active', Number(dot.dataset.subIdx) === idx);
  });
}

function openSubjectFormulaSheet(subjectId) {
  switchTab('formulas');
  const pillBtn = document.querySelector(`#formulaSubjectPills button[onclick*="'${subjectId}'"]`);
  filterFormulaCategory(subjectId, pillBtn);
}

function renderCurriculum() {
  const container = document.getElementById('subjectsContainer');
  if (!container) return;

  const btnSwipe = document.getElementById('modeBtnSwipe');
  const btnGrid = document.getElementById('modeBtnGrid');
  if (btnSwipe) btnSwipe.classList.toggle('active', appState.subjectViewMode === 'swipe');
  if (btnGrid) btnGrid.classList.toggle('active', appState.subjectViewMode === 'grid');

  const query = appState.searchQuery.toLowerCase().trim();
  const filtered = SUBJECTS.filter(s => {
    if (!query) return true;
    return (
      s.name.toLowerCase().includes(query) ||
      s.book.toLowerCase().includes(query) ||
      s.chapters.some(c => c.toLowerCase().includes(query))
    );
  });

  if (filtered.length === 0) {
    container.className = 'subjects-layout';
    container.innerHTML = `
      <div style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-tertiary);">
        No subjects or chapters match "<strong>${escapeHtml(query)}</strong>".
      </div>
    `;
    return;
  }

  // FULL-SPACE CONNECTED SUBJECT STUDIO (iPadOS / macOS Scroll-Snap Carousel)
  if (appState.subjectViewMode === 'swipe' && !query) {
    if (appState.subjectSwipeIndex >= filtered.length) appState.subjectSwipeIndex = 0;
    const activeIdx = appState.subjectSwipeIndex;

    container.className = 'swipe-switcher-stage full-viewport-stage';
    container.innerHTML = `
      <!-- Top Subject Switcher Bar (Touch + Trackpad + Pill Click) -->
      <div class="subject-switcher-bar">
        <div class="swipe-pill-strip" role="tablist" aria-label="Switch Subject">
          ${filtered.map((s, i) => {
            const doneCnt = s.chapters.filter((_, chIdx) => isChapterDone(s.id, chIdx + 1)).length;
            return `
              <button class="swipe-subject-pill ${i === activeIdx ? 'active' : ''}" data-sub-idx="${i}" onclick="selectSubjectSwipeIndex(${i})" role="tab" aria-selected="${i === activeIdx}">
                <span class="swipe-pill-dot"></span>
                <span>${escapeHtml(s.name)}</span>
                <span class="swipe-pill-count">${doneCnt}/${s.count}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="subject-arrow-pair">
          <button class="swipe-mini-arrow" onclick="stepSubjectSwipe(-1)" title="Previous Subject (←)" aria-label="Previous Subject">‹</button>
          <button class="swipe-mini-arrow" onclick="stepSubjectSwipe(1)" title="Next Subject (→)" aria-label="Next Subject">›</button>
        </div>
      </div>

      <!-- Native Horizontal Scroll-Snap Track (All Subject Studios Connected) -->
      <div class="subject-scroll-snap-track" id="subjectScrollSnapTrack">
        ${filtered.map((sub, sIdx) => {
          const completedCount = sub.chapters.filter((_, i) => isChapterDone(sub.id, i + 1)).length;
          const progress = Math.round((completedCount / sub.count) * 100);
          const masteryCounts = subjectMasteryCounts(sub.id);
          const subVideos = CURATED_VIDEOS_DATABASE.filter(v => v.subjectId === sub.id);
          const subFormulas = FORMULA_DATABASE.filter(f => f.subject === sub.id);
          const hasQuiz = Boolean(QUIZ_DATA[sub.id]);

          return `
            <article class="full-subject-studio-slide" id="subject-slide-${sIdx}" data-sub-idx="${sIdx}">
              <!-- Studio Slide Header -->
              <div class="studio-slide-top">
                <div class="studio-slide-brand">
                  <div class="swipe-kicker">NCERT ${escapeHtml(ACTIVE_CLASS.label)} · Subject ${sIdx + 1} of ${filtered.length} · ⇄ Swipe Left / Right</div>
                  <div class="studio-title-row">
                    <h3 class="swipe-subject-title">${escapeHtml(sub.name)}</h3>
                    <span class="studio-book-pill">${escapeHtml(sub.book)}</span>
                  </div>
                </div>

                <div class="studio-top-metrics">
                  <span class="swipe-stat-chip">${completedCount}/${sub.count} Chapters</span>
                  ${masteryCounts.total ? `<span class="swipe-stat-chip accent">${masteryCounts.mastered}/${masteryCounts.total} Ideas Mastered</span>` : ''}
                  <div class="chapter-ring compact-ring" style="--pct:${progress}" title="${completedCount} of ${sub.count} chapters complete">
                    <span>${progress}%</span>
                  </div>
                </div>
              </div>

              <!-- Connected 2-Column Split Workspace (Chapters Left + Syllabus/Papers/Tools Right) -->
              <div class="studio-connected-split">
                <!-- LEFT PANE: Jony Ive Calm Hairline Chapter List (Progressive Disclosure) -->
                <div class="studio-chapters-pane ive-inset-group">
                  <div class="studio-pane-header">
                    <span>Chapters (${sub.count})</span>
                    <button class="link-btn-minimal" onclick="openSubjectDetail('${sub.id}')">All Chapters ›</button>
                  </div>

                  <div class="studio-chapters-scroll ive-hairline-list">
                    ${sub.chapters.map((chTitle, i) => {
                      const chNum = i + 1;
                      const numLabel = String(chNum).padStart(2, '0');
                      const done = isChapterDone(sub.id, chNum);
                      const cs = getChapterConcepts(sub.id, chNum);
                      const m = chapterMasteryCount(sub.id, chNum);
                      const vid = chapterVideo(sub.id, chNum);
                      const pdfPath = sub.filePattern(chNum);
                      const readTitle = `${sub.name} — Chapter ${chNum}: ${chTitle}`;
                      const dotsHtml = cs.length
                        ? `<span class="ive-mastery-dots" title="${m} of ${cs.length} key ideas mastered">${cs.map((_, di) => `<i class="${di < m ? 'lit' : ''}"></i>`).join('')}</span>`
                        : '';

                      return `
                        <div class="connected-ch-row ive-calm-row ${done ? 'done' : ''}" onclick="openChapter('${sub.id}', ${chNum})">
                          <div class="connected-ch-main">
                            <span class="ive-ch-index ${done ? 'completed' : ''}">${done ? '✓' : numLabel}</span>
                            <div class="connected-ch-text">
                              <div class="connected-ch-title">${escapeHtml(chTitle)}</div>
                            </div>
                          </div>
                          <div class="connected-ch-actions" onclick="event.stopPropagation()">
                            ${dotsHtml}
                            <button class="ch-action-pill ive-ghost-pill" onclick="openReader('${escapeJs(pdfPath)}', '${escapeJs(readTitle)}', '${sub.code}', { subjectId: '${sub.id}', chapterNum: ${chNum} })" title="Read Chapter PDF">
                              PDF
                            </button>
                            ${vid ? `
                              <button class="ch-action-pill ive-ghost-pill gemini" onclick="openGeminiVideoModal('${vid.id}', 0)" title="Watch Video Masterclass">
                                ▶
                              </button>
                            ` : ''}
                            <span class="ive-row-chevron" onclick="openChapter('${sub.id}', ${chNum})" title="Open Chapter">›</span>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- RIGHT PANE: Connected Syllabus, Sample Papers, Videos, Formulas & AI -->
                <div class="studio-resources-pane">
                  <!-- 1. Official Syllabus & Curriculum Card -->
                  <div class="connected-module-card">
                    <div class="module-card-kicker">📋 Official Curriculum &amp; Syllabus</div>
                    <div class="module-card-title">${escapeHtml(sub.name)} Official Syllabus</div>
                    <p class="module-card-desc">Month-wise NCERT syllabus, classroom activities, and Periodic / Mid-Term / Final Exam portions.</p>
                    <div class="module-card-actions">
                      ${sub.syllabus ? `
                        <button class="btn-card highlight" onclick="openReader('${sub.syllabus}', '${sub.name} Official Syllabus', 'SYLLABUS')">
                          Open Syllabus PDF
                        </button>
                        <button class="btn-card" onclick="window.open('${sub.syllabus}', '_blank')">
                          Pop-out ↗
                        </button>
                      ` : '<span class="module-muted-note">Included in main curriculum</span>'}
                    </div>
                  </div>

                  <!-- 2. Connected Sample Papers & Reproducible Annual Exam Card -->
                  <div class="connected-module-card accent-border">
                    <div class="module-card-kicker">📝 Examination &amp; Sample Papers</div>
                    <div class="module-card-title">${EXAM_BLUEPRINTS[sub.id] ? '60M Annual Exam Paper Studio + Mid-Term PDF' : `${escapeHtml(sub.name)} Sample & Exam Papers`}</div>
                    <p class="module-card-desc">
                      ${EXAM_BLUEPRINTS[sub.id]
                        ? 'Reproduce full 60-mark Bloom Public School Annual Exam papers (Set A, Set B, or Randomized) with Timed Exam Mode, Socratic hints, Solve Pad & Marking Scheme.'
                        : 'Practice with official school examination sample papers and model assessments.'}
                    </p>
                    <div class="module-card-actions">
                      ${EXAM_BLUEPRINTS[sub.id] ? `
                        <button class="btn-card gemini-highlight" onclick="openAnnualPaperStudio('${sub.id}')">
                          ✦ Annual Paper Studio (60M)
                        </button>
                      ` : `
                        <button class="btn-card" onclick="openAnnualPaperStudio('${sub.id}')">
                          ✦ Annual Paper Studio
                        </button>
                      `}
                      ${sub.samplePaper ? `
                        <button class="btn-card highlight" onclick="openReader('${sub.samplePaper}', '${sub.name} Official Sample Paper', 'PAPER')">
                          Mid-Term Paper PDF
                        </button>
                      ` : ''}
                    </div>
                  </div>

                  <!-- 3. Connected Video Masterclasses, Formulas, Quiz & NotebookLM -->
                  <div class="connected-module-card">
                    <div class="module-card-kicker">⚡ Connected Study Tools</div>
                    <div class="module-card-title">Masterclasses, Formulas, Quiz &amp; AI</div>
                    <div class="connected-tools-grid">
                      <button class="btn-card gemini-highlight" onclick="switchTab('videos'); filterVideoCategory('${sub.id}', null)">
                        ▶ Videos (${subVideos.length})
                      </button>
                      ${subFormulas.length ? `
                        <button class="btn-card" onclick="openSubjectFormulaSheet('${sub.id}')">
                          📐 Formulas (${subFormulas.length})
                        </button>
                      ` : ''}
                      ${hasQuiz ? `
                        <button class="btn-card highlight" onclick="startQuiz('${sub.id}')">
                          🎯 Practice Quiz
                        </button>
                      ` : ''}
                      ${getWhiteboardUrl(sub.id) ? `
                        <a class="btn-card highlight" style="text-decoration:none;text-align:center;" href="${getWhiteboardUrl(sub.id)}">
                          🪜 Whiteboard
                        </a>
                      ` : ''}
                      <button class="btn-card ai-highlight" onclick="launchNotebookLM('${sub.id}', '${sub.name}')">
                        ✦ NotebookLM
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="swipe-dots-footer">
        ${filtered.map((s, i) => `<button class="swipe-dot ${i === activeIdx ? 'active' : ''}" data-sub-idx="${i}" onclick="selectSubjectSwipeIndex(${i})" aria-label="${escapeHtml(s.name)}"></button>`).join('')}
      </div>
    `;

    // Sync scroll position & attach scroll-snap observer for iPad touch / macOS trackpad swiping
    const track = document.getElementById('subjectScrollSnapTrack');
    if (track) {
      const targetSlide = document.getElementById(`subject-slide-${activeIdx}`);
      if (targetSlide && activeIdx > 0) {
        track.scrollLeft = targetSlide.offsetLeft;
      }
      let scrollTimer = null;
      track.addEventListener('scroll', () => {
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const w = track.clientWidth || 1;
          const newIdx = Math.round(track.scrollLeft / w);
          if (newIdx >= 0 && newIdx < filtered.length && newIdx !== appState.subjectSwipeIndex) {
            updateSubjectSwipeIndicators(newIdx);
          }
        }, 60);
      }, { passive: true });
    }
    return;
  }

  // COMPACT GRID MODE (Decluttered)
  container.className = 'subjects-layout';
  container.innerHTML = filtered.map(sub => {
    const completedCount = sub.chapters.filter((_, i) => isChapterDone(sub.id, i + 1)).length;
    const progress = Math.round((completedCount / sub.count) * 100);

    return `
      <div class="subject-card-suave minimal-card">
        <div onclick="openSubjectDetail('${sub.id}')" style="cursor:pointer;">
          <div class="card-top">
            <div>
              <div class="subject-name">${sub.name}</div>
              <div class="subject-book">${sub.book}</div>
            </div>
            <span class="subject-badge">${completedCount}/${sub.count} Ch</span>
          </div>

          <div class="card-progress-bar">
            <div class="card-progress-fill" style="width: ${progress}%;"></div>
          </div>
          ${renderSubjectMasteryLine(sub.id)}
        </div>

        <div class="card-actions-row minimal-actions">
          <button class="btn-card highlight" onclick="openSubjectDetail('${sub.id}')">
            Chapters →
          </button>
          ${sub.syllabus ? `
            <button class="btn-card" onclick="openReader('${sub.syllabus}', '${sub.name} Official Syllabus', 'SYLLABUS')">
              Syllabus
            </button>
          ` : ''}
          ${EXAM_BLUEPRINTS[sub.id] ? `
            <button class="btn-card gemini-highlight" onclick="openAnnualPaperStudio('${sub.id}')">
              Annual Paper (60M)
            </button>
          ` : ''}
          <button class="btn-card ai-highlight" onclick="launchNotebookLM('${sub.id}', '${sub.name}')" title="Open AI Study Notebook">
            NotebookLM
          </button>
          <button class="btn-card" onclick="startQuiz('${sub.id}')">
            Quiz
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ---------------------------------------------------------------------------
// VIEW 2: SUBJECT DETAIL & CHAPTERS (With Gemini Video integration)
// ---------------------------------------------------------------------------
function openSubjectDetail(subjectId) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return;

  appState.currentSubject = sub;
  switchTab('lessons');

  document.getElementById('lessonsSubjectTitle').innerText = sub.name;
  document.getElementById('lessonsSubjectMeta').innerText = `${sub.book} • ${sub.count} Chapter Curriculum`;

  const container = document.getElementById('chaptersTableWrap');
  if (!container) return;

  let html = '';
  for (let i = 1; i <= sub.count; i++) {
    const chapterName = sub.chapters[i - 1] || `Chapter ${i}`;
    const done = isChapterDone(sub.id, i);
    const cs = getChapterConcepts(sub.id, i);
    const m = chapterMasteryCount(sub.id, i);
    html += `
      <button class="chapter-row-suave chapter-row-link" onclick="openChapter('${sub.id}', ${i})">
        <div class="chapter-info-block">
          <div class="chapter-num-badge ${done ? 'completed' : ''}">${done ? '✓' : i}</div>
          <div>
            <div class="chapter-title-text">${escapeHtml(chapterName)}</div>
            <div class="chapter-subtext">Chapter ${i}${cs.length ? ` • ${m}/${cs.length} key ideas mastered` : ''}${done ? ' • Complete' : ''}</div>
          </div>
        </div>
        <span class="chapter-open">${done ? 'Review' : 'Study'} →</span>
      </button>
    `;
  }
  container.innerHTML = html;
}

function toggleChapterDone(key) {
  if (appState.completedChapters[key]) {
    delete appState.completedChapters[key];
  } else {
    appState.completedChapters[key] = true;
  }
  localStorage.setItem(classStorageKey('completed', ACTIVE_CLASS.id), JSON.stringify(appState.completedChapters));
  refreshStudyViews();
}

// ---------------------------------------------------------------------------
// VIEW 3: CURATED VIDEOS IN SIGNATURE GEMINI NAVY GRADIENT (POINT 6)
// ---------------------------------------------------------------------------
function filterVideoCategory(category, btnElem) {
  appState.videoCategory = category;
  document.querySelectorAll('#videoSubjectPills .pill-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');
  renderVideos(category);
}

function renderVideos(category = 'ALL') {
  const container = document.getElementById('videosContainer');
  if (!container || typeof CURATED_VIDEOS_DATABASE === 'undefined') return;

  const filtered = CURATED_VIDEOS_DATABASE.filter(v => category === 'ALL' || v.subjectId === category);

  if (filtered.length === 0) {
    const subObj = SUBJECTS.find(s => s.id === category);
    const subLabel = subObj ? subObj.name : category;
    container.innerHTML = `
      <div style="grid-column: 1/-1; padding: 36px 24px; text-align: center; border-radius: 16px; border: 1px solid var(--border-subtle); background: var(--bg-surface);">
        <div style="font-size: 26px; margin-bottom: 8px;">🎬</div>
        <div style="font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">${escapeHtml(subLabel)} Video Lessons Coming Soon</div>
        <p style="font-size: 13px; color: var(--text-secondary); max-width: 420px; margin: 0 auto 16px;">
          Curated ad-free video playlists for ${escapeHtml(subLabel)} are being added. You can study every NCERT chapter PDF or take a chapter quiz right now.
        </p>
        ${subObj ? `
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-suave primary" onclick="openSubjectLessons('${subObj.id}')">📖 Open ${escapeHtml(subLabel)} Chapters ›</button>
            <button class="btn-suave" onclick="startQuiz('${subObj.id}', null)">⚡ Practice ${escapeHtml(subLabel)} Quiz</button>
          </div>
        ` : ''}
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(v => {
    const thumbStyle = v.embedId
      ? `background-image: linear-gradient(180deg, rgba(7, 13, 30, 0.35) 0%, rgba(7, 13, 30, 0.88) 100%), url('https://i.ytimg.com/vi/${v.embedId}/hqdefault.jpg'); background-size: cover; background-position: center;`
      : '';
    const khanLink = v.khanUnitUrl
      ? v.khanUnitUrl
      : `https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(v.khanQuery)}`;

    const stitchedTopicsHtml = Array.isArray(v.topics) && v.topics.length > 0 ? `
      <div class="gemini-stitched-list">
        <div class="gemini-stitched-header">
          <span>Topics</span>
          <span>${v.topics.length} Parts</span>
        </div>
        ${v.topics.map((t, idx) => `
          <button class="gemini-topic-row" onclick="openGeminiVideoModal('${v.id}', ${idx})">
            <span class="gemini-topic-play">▶</span>
            <span class="gemini-topic-title">${escapeHtml(t.title)}</span>
            ${t.section ? `<span class="gemini-topic-sec">${escapeHtml(t.section)}</span>` : ''}
            <span class="gemini-topic-dur">${escapeHtml(t.duration || '')}</span>
          </button>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="gemini-video-card">
        <div class="gemini-video-thumb" style="${thumbStyle}" onclick="openGeminiVideoModal('${v.id}', 0)">
          <span class="gemini-ch-pill">Ch ${v.chapterNum}</span>
          <div class="gemini-play-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </div>
          <span class="gemini-duration-tag">${v.duration}</span>
        </div>

        <div class="gemini-video-content">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div class="gemini-video-title">${v.title}</div>
            <span style="font-size: 11px; font-weight: 600; color: #38bdf8; background: rgba(56, 189, 248, 0.15); padding: 2px 8px; border-radius: 4px; flex-shrink: 0;">
              ${v.subjectName}
            </span>
          </div>

          <div class="gemini-video-sub">
            Ch ${v.chapterNum}: ${v.chapterTitle} · ${v.source}
          </div>

          <p class="gemini-video-desc">
            ${v.description}
          </p>

          ${stitchedTopicsHtml}

          <div class="gemini-video-actions">
            <button class="btn-gemini-watch" onclick="openGeminiVideoModal('${v.id}', 0)">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              ${Array.isArray(v.topics) && v.topics.length > 1 ? `Play (${v.topics.length} Topics)` : (v.embedId ? 'Watch' : 'Open on Khan')}
            </button>

            <a class="btn-gemini-outline" href="${khanLink}" target="_blank" rel="noopener" title="Open Khan Academy Course / Practice">
              Khan Academy ↗
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openGeminiVideoModal(videoId, topicIdx = 0) {
  if (typeof CURATED_VIDEOS_DATABASE === 'undefined') return;
  const video = CURATED_VIDEOS_DATABASE.find(v => v.id === videoId);
  if (!video) return;

  const modal = document.getElementById('geminiVideoModal');
  const mount = document.getElementById('theatreVideoMount');
  const titleElem = document.getElementById('theatreVideoTitle');
  const metaElem = document.getElementById('theatreVideoMeta');
  const pdfBtn = document.getElementById('theatrePdfBtn');
  const nbBtn = document.getElementById('theatreNbBtn');

  const topics = Array.isArray(video.topics) && video.topics.length > 0 ? video.topics : null;
  const safeIdx = topics ? Math.max(0, Math.min(topicIdx, topics.length - 1)) : 0;
  const activeTopic = topics ? topics[safeIdx] : null;
  const currentEmbedId = activeTopic ? activeTopic.embedId : video.embedId;
  if (!currentEmbedId) {
    if (video.khanUnitUrl) {
      window.open(video.khanUnitUrl, '_blank', 'noopener');
      showToast('Opening this chapter on Khan Academy');
      return;
    }
    window.open(youtubeSearchUrl(`${ACTIVE_CLASS.label} NCERT ${video.subjectName} ${activeTopic ? activeTopic.title : video.title}`), '_blank', 'noopener');
    showToast('Video unavailable — opened a YouTube search instead');
    return;
  }

  if (titleElem) {
    titleElem.innerText = activeTopic ? `${video.chapterTitle} — ${activeTopic.title}` : video.title;
  }
  if (metaElem) {
    metaElem.innerText = `${video.subjectName} • Chapter ${video.chapterNum}: ${video.chapterTitle} (${video.source}${activeTopic && activeTopic.section ? ' • ' + activeTopic.section : ''})`;
  }

  // Dynamically mount iframe only when theatre modal opens
  if (mount) {
    let embedUrl = `https://www.youtube-nocookie.com/embed/${currentEmbedId}?autoplay=1&rel=0&modestbranding=1`;
    if (topics && topics.length > 1) {
      const remainingIds = topics.slice(safeIdx + 1).map(t => t.embedId).filter(Boolean).join(',');
      if (remainingIds) embedUrl += `&playlist=${remainingIds}`;
    }
    mount.innerHTML = `<iframe id="theatreVideoFrame" src="${embedUrl}" title="${escapeHtml(video.title || 'Video Masterclass')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }

  // Render or update the Stitched Topic Switcher Bar inside the Theatre Modal
  let stitchBar = document.getElementById('theatreStitchBar');
  if (!stitchBar && modal) {
    const footer = modal.querySelector('.gemini-theatre-footer');
    if (footer && footer.parentNode) {
      stitchBar = document.createElement('div');
      stitchBar.id = 'theatreStitchBar';
      stitchBar.className = 'gemini-theatre-stitch-bar';
      footer.parentNode.insertBefore(stitchBar, footer);
    }
  }
  if (stitchBar) {
    if (topics && topics.length > 0) {
      stitchBar.style.display = 'flex';
      stitchBar.innerHTML = `
        <span class="stitch-bar-label">CHAPTER TOPICS:</span>
        <div class="stitch-bar-pills">
          ${topics.map((t, idx) => `
            <button class="stitch-pill-btn ${idx === safeIdx ? 'active' : ''}" onclick="openGeminiVideoModal('${video.id}', ${idx})">
              ${escapeHtml(t.title)} ${t.duration ? `<span style="opacity:0.65;">(${escapeHtml(t.duration)})</span>` : ''}
            </button>
          `).join('')}
        </div>
      `;
    } else {
      stitchBar.style.display = 'none';
      stitchBar.innerHTML = '';
    }
  }

  // Hook up Chapter PDF button
  if (pdfBtn) {
    const sub = SUBJECTS.find(s => s.id === video.subjectId);
      if (sub) {
        const pdfPath = sub.filePattern(video.chapterNum);
        pdfBtn.onclick = () => {
          closeGeminiVideoModal();
          openReader(pdfPath, `${sub.name} — Chapter ${video.chapterNum}: ${video.chapterTitle}`, sub.code, {
            subjectId: sub.id,
            chapterNum: video.chapterNum
          });
        };
        pdfBtn.style.display = 'inline-flex';
      } else {
      pdfBtn.style.display = 'none';
    }
  }

  // Hook up NotebookLM button
  if (nbBtn) {
    nbBtn.onclick = () => {
      launchNotebookLM(video.subjectId, `${video.subjectName} - ${video.chapterTitle}`);
    };
  }

  if (modal) {
    modal.hidden = false;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeGeminiVideoModal() {
  const modal = document.getElementById('geminiVideoModal');
  const mount = document.getElementById('theatreVideoMount');
  if (modal) {
    modal.classList.remove('active');
    modal.hidden = true;
  }
  if (mount) mount.innerHTML = '';
  document.body.style.overflow = 'auto';
}

// ---------------------------------------------------------------------------
// VIEW 4: FORMULAS & GRAMMAR REFERENCE (POINT 4)
// ---------------------------------------------------------------------------
function filterFormulaCategory(category, btnElem) {
  appState.formulaCategory = category;
  document.querySelectorAll('#formulaSubjectPills .pill-filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');
  renderFormulas(category, appState.formulaSearchQuery);
}

function onFormulaSearchInput(query) {
  appState.formulaSearchQuery = query;
  renderFormulas(appState.formulaCategory, query);
}

function renderFormulas(category = 'ALL', query = '') {
  const container = document.getElementById('formulasMasterContainer');
  if (!container || typeof FORMULA_DATABASE === 'undefined') return;

  const q = query.toLowerCase().trim();
  const filtered = FORMULA_DATABASE.filter(card => {
    const matchesCategory = category === 'ALL' || card.subject === category || (category === 'HINDI' && card.subject === 'SANSKRIT' && /hindi|व्याकरण/i.test(`${card.title} ${card.subjectName || ''}`));
    if (!matchesCategory) return false;

    if (!q) return true;
    const inTitle = card.title.toLowerCase().includes(q);
    const inCategory = card.category.toLowerCase().includes(q);
    const inSummary = card.summary.toLowerCase().includes(q);
    const inItems = card.content.some(item => 
      item.label.toLowerCase().includes(q) || 
      item.formula.toLowerCase().includes(q) || 
      (item.note && item.note.toLowerCase().includes(q))
    );
    return inTitle || inCategory || inSummary || inItems;
  });

  if (filtered.length === 0) {
    const subObj = SUBJECTS.find(s => s.id === category);
    const subLabel = subObj ? subObj.name : category;
    container.innerHTML = q ? `
      <div style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-tertiary);">
        No reference formulas or grammar rules match "<strong>${escapeHtml(query)}</strong>".
      </div>
    ` : `
      <div style="grid-column: 1/-1; padding: 36px 24px; text-align: center; border-radius: 16px; border: 1px solid var(--border-subtle); background: var(--bg-surface);">
        <div style="font-size: 26px; margin-bottom: 8px;">📘</div>
        <div style="font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">${escapeHtml(subLabel)} Quick-Reference Sheets Coming Soon</div>
        <p style="font-size: 13px; color: var(--text-secondary); max-width: 420px; margin: 0 auto 16px;">
          Dedicated ${escapeHtml(subLabel)} summary cards are being expanded. Meanwhile, revise key concepts or browse all chapters directly.
        </p>
        ${subObj ? `
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-suave primary" onclick="appState.conceptCategory='${subObj.id}'; switchTab('concepts');">🎯 Revise ${escapeHtml(subLabel)} Concepts ›</button>
            <button class="btn-suave" onclick="openSubjectLessons('${subObj.id}')">📖 Open Chapters</button>
          </div>
        ` : ''}
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(card => `
    <div class="formula-card-pro">
      <div>
        <div class="formula-card-header">
          <div>
            <div class="formula-card-title">${card.title}</div>
            <div class="formula-card-meta">${card.subjectName} • ${card.category}</div>
          </div>
          <span class="subject-badge">${card.category}</span>
        </div>
        <div class="formula-card-summary">${card.summary}</div>
      </div>

      <div class="formula-table-clean">
        ${card.content.map(item => `
          <div class="formula-row-item">
            <div class="formula-row-main">
              <span class="formula-label">${item.label}</span>
              <span class="formula-code-badge" onclick="copyFormulaValue('${escapeJs(item.formula)}', this)" title="Click to copy formula">
                ${escapeHtml(item.formula)}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </span>
            </div>
            ${item.note ? `<div class="formula-note">${escapeHtml(item.note)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function copyFormulaValue(text, element) {
  navigator.clipboard.writeText(text).then(() => {
    const originalBg = element.style.background;
    element.style.background = 'var(--success-subtle)';
    element.style.color = 'var(--success)';
    setTimeout(() => {
      element.style.background = originalBg;
      element.style.color = '';
    }, 1200);
    showToast(`Copied formula: "${text}"`);
  });
}

// ---------------------------------------------------------------------------
// VIEWPORT READING PANE (Apple Pro Style, Edge-to-Edge)
// ---------------------------------------------------------------------------
function applyReaderSplitState() {
  const modal = document.getElementById('readerModal');
  const splitBtn = document.getElementById('readerSplitViewBtn');
  const isSplit = Boolean(appState.readerSplitMode);
  const isOpen = modal && modal.classList.contains('active');

  if (modal) {
    modal.classList.toggle('split-docked', isSplit);
  }
  document.body.classList.toggle('reader-split-active', Boolean(isOpen && isSplit));
  if (isOpen) {
    document.body.style.overflow = isSplit ? 'auto' : 'hidden';
  }
  if (splitBtn) {
    splitBtn.innerHTML = isSplit ? '◫ Fullscreen PDF' : '◫ Split View';
    splitBtn.classList.toggle('primary', isSplit);
  }
}

function toggleReaderSplitView(forceState) {
  if (typeof forceState === 'boolean') {
    appState.readerSplitMode = forceState;
  } else {
    appState.readerSplitMode = !appState.readerSplitMode;
  }
  applyReaderSplitState();
  showToast(appState.readerSplitMode
    ? 'Split View enabled — read the PDF on the left while solving on the right'
    : 'Switched PDF Reader to Fullscreen view');
}

function resolveReaderMetadata(docUrl, badge, opts = {}) {
  let subjectId = opts.subjectId || null;
  let chapterNum = opts.chapterNum ? Number(opts.chapterNum) : null;

  if (!subjectId && badge) {
    const byCode = SUBJECTS.find(s => s.code === badge || s.id === badge);
    if (byCode) subjectId = byCode.id;
  }

  if ((!subjectId || !chapterNum) && typeof docUrl === 'string') {
    for (const sub of SUBJECTS) {
      if (sub.folder && docUrl.includes(sub.folder)) {
        if (!subjectId) subjectId = sub.id;
        if (!chapterNum) {
          const chMatch = docUrl.match(/(?:ch|CH_\s*\()\s*(\d+)\)?\.pdf$/i);
          if (chMatch) chapterNum = Number(chMatch[1]);
        }
        break;
      }
      if (!subjectId && ((sub.syllabus && docUrl === sub.syllabus) || (sub.samplePaper && docUrl === sub.samplePaper))) {
        subjectId = sub.id;
      }
    }
  }

  if (!subjectId && appState.currentChapter) {
    subjectId = appState.currentChapter.subjectId;
    if (!chapterNum) chapterNum = Number(appState.currentChapter.chapterNum) || null;
  }

  return { subjectId, chapterNum };
}

function openReader(docUrl, title, badge = 'DOCUMENT', preferSplitOrOpts = false, metaOpts = null) {
  const isObj = preferSplitOrOpts && typeof preferSplitOrOpts === 'object';
  const opts = isObj ? preferSplitOrOpts : (metaOpts || {});
  const preferSplit = isObj ? Boolean(preferSplitOrOpts.preferSplit) : Boolean(preferSplitOrOpts);
  const { subjectId, chapterNum } = resolveReaderMetadata(docUrl, badge, opts);

  appState.currentReaderDoc = { url: docUrl, title: title, badge: badge, subjectId, chapterNum };
  if (preferSplit) {
    appState.readerSplitMode = true;
  }

  const modal = document.getElementById('readerModal');
  const mount = document.getElementById('readerFrameMount');
  const titleElem = document.getElementById('readerDocTitle');
  const badgeElem = document.getElementById('readerBadge');

  if (titleElem) titleElem.innerText = title;
  if (badgeElem) badgeElem.innerText = badge;
  if (mount) {
    const existingFrame = document.getElementById('readerFrame');
    if (!existingFrame || existingFrame.getAttribute('data-src') !== docUrl) {
      mount.innerHTML = `<iframe id="readerFrame" src="${escapeHtml(docUrl)}" data-src="${escapeHtml(docUrl)}" title="${escapeHtml(title || 'Document Content')}"></iframe>`;
    }
  }

  // Contextual Watch Video Button (structured subjectId + chapterNum lookup)
  const readerVideoBtn = document.getElementById('readerVideoBtn');
  if (readerVideoBtn) {
    let matchedVideo = null;
    if (typeof CURATED_VIDEOS_DATABASE !== 'undefined' && subjectId && chapterNum) {
      matchedVideo = CURATED_VIDEOS_DATABASE.find(v => v.subjectId === subjectId && Number(v.chapterNum) === Number(chapterNum));
    }

    if (matchedVideo) {
      readerVideoBtn.style.display = 'inline-flex';
      readerVideoBtn.onclick = () => openGeminiVideoModal(matchedVideo.id);
    } else {
      readerVideoBtn.style.display = 'inline-flex';
      readerVideoBtn.onclick = () => {
        closeReaderModal();
        switchTab('videos');
      };
    }
  }

  // Setup Khan Academy button (prefer verified unit URL when matched)
  const khanBtn = document.getElementById('readerKhanBtn');
  if (khanBtn) {
    const matchedForKhan = (typeof CURATED_VIDEOS_DATABASE !== 'undefined' && subjectId && chapterNum)
      ? CURATED_VIDEOS_DATABASE.find(v => v.subjectId === subjectId && Number(v.chapterNum) === Number(chapterNum))
      : null;
    if (matchedForKhan && matchedForKhan.khanUnitUrl) {
      khanBtn.onclick = () => window.open(matchedForKhan.khanUnitUrl, '_blank', 'noopener');
    } else {
      const sub = subjectId ? SUBJECTS.find(s => s.id === subjectId) : null;
      const baseQuery = (sub && chapterNum && sub.chapters[chapterNum - 1])
        ? `Class 6 NCERT ${sub.name} ${sub.chapters[chapterNum - 1]}`
        : `Class 6 NCERT ${title}`;
      const query = encodeURIComponent(baseQuery);
      khanBtn.onclick = () => window.open(`https://www.khanacademy.org/search?page_search_query=${query}`, '_blank', 'noopener');
    }
  }

  // Setup Whiteboard Solver button (dynamic across all manifested chapters)
  const wbBtn = document.getElementById('readerWhiteboardBtn');
  if (wbBtn) {
    const chN = Number(chapterNum) || 0;
    const wbHref = typeof getWhiteboardUrl === 'function' ? getWhiteboardUrl(subjectId, chN) : '';
    if (wbHref) {
      wbBtn.style.display = 'inline-flex';
      wbBtn.onclick = () => { window.location.href = wbHref; };
    } else {
      wbBtn.style.display = 'none';
      wbBtn.onclick = null;
    }
  }

  // Setup NotebookLM button (structured subjectId lookup)
  const nbBtn = document.getElementById('readerNotebookBtn');
  if (nbBtn) {
    nbBtn.onclick = () => {
      launchNotebookLM(subjectId || 'MATH', title);
    };
  }

  // Pop-out button
  const newTabBtn = document.getElementById('readerNewTabBtn');
  if (newTabBtn) {
    newTabBtn.onclick = () => window.open(docUrl, '_blank');
  }

  if (modal) {
    modal.hidden = false;
    modal.classList.add('active');
    applyReaderSplitState();
  }
}

function closeReaderModal() {
  const modal = document.getElementById('readerModal');
  const mount = document.getElementById('readerFrameMount');
  if (modal) {
    modal.classList.remove('active');
    modal.classList.remove('split-docked');
    modal.hidden = true;
  }
  document.body.classList.remove('reader-split-active');
  if (mount) mount.innerHTML = '';
  document.body.style.overflow = 'auto';
  appState.currentReaderDoc = null;
}


function renderNotebookStudio() {
  const container = document.getElementById('notebookSubjectList');
  if (container) {
    container.innerHTML = SUBJECTS.filter(s => s.id !== 'FRENCH').map(sub => {
      const savedUrl = appState.notebookUrls[sub.id] || '';
      return `
        <div class="notebook-config-row">
          <div>
            <div style="font-weight: 600; font-size: 13px; color: var(--text-primary);">${sub.name}</div>
            <div style="font-size: 11px; color: var(--text-tertiary);">${sub.book}</div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <input 
              type="url" 
              class="notebook-input" 
              placeholder="https://notebooklm.google.com/notebook/..." 
              value="${escapeHtml(savedUrl)}" 
              onchange="updateSubjectNotebookUrl('${sub.id}', this.value)"
            />
            <button class="btn-suave ai-btn" style="padding: 4px 8px; font-size: 12px;" onclick="launchNotebookLM('${sub.id}', '${sub.name}')">
              Open ↗
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  const promptContainer = document.getElementById('notebookPromptList');
  if (promptContainer) {
    const prompts = [
      {
        title: '🎙️ Audio Overview (Deep Dive)',
        prompt: 'Generate an engaging 8-minute conversational discussion explaining the key concepts of this chapter with real-world analogies tailored for a 6th grade student.'
      },
      {
        title: '📝 Exam Cheat Sheet & Key Formulas',
        prompt: 'Extract all definitions, scientific principles, dates, and mathematical formulas from these sources into a concise high-yield revision sheet with memory tricks.'
      },
      {
        title: '🗂️ 15 High-Yield Flashcards',
        prompt: 'Create 15 active-recall flashcards with Questions and Answers covering the most frequently tested concepts and tricky questions in this textbook chapter.'
      },
      {
        title: '❓ 5-Minute Socratic Practice Test',
        prompt: 'Act as a friendly, expert tutor. Quiz me with 5 conceptual questions one at a time. Wait for my response before giving constructive feedback and textbook references.'
      }
    ];

    promptContainer.innerHTML = prompts.map(p => `
      <div class="prompt-item">
        <div>
          <div class="prompt-title">${p.title}</div>
          <div class="prompt-body">"${p.prompt}"</div>
        </div>
        <button class="btn-suave" style="font-size: 11px; padding: 4px 8px;" onclick="copyNotebookPrompt(this, '${escapeJs(p.prompt)}')">
          Copy
        </button>
      </div>
    `).join('');
  }
}

function updateSubjectNotebookUrl(subjectId, url) {
  appState.notebookUrls[subjectId] = url.trim();
  localStorage.setItem(classStorageKey('notebook_urls', ACTIVE_CLASS.id), JSON.stringify(appState.notebookUrls));
  showToast('Notebook URL updated');
}

function openGeminiCompanion(promptText, contextLabel) {
  const openWin = () => {
    window.open('https://gemini.google.com/app', 'devam_gemini_win');
  };
  if (promptText && navigator.clipboard) {
    navigator.clipboard.writeText(promptText).then(() => {
      showToast(`${contextLabel || 'Study'} prompt copied — paste in Gemini (reuses same tab)`);
      openWin();
    }, openWin);
  } else {
    showToast('Opening Gemini (reuses same tab — Google blocks iframe embedding)');
    openWin();
  }
}

function launchNotebookLM(subjectId, contextTitle) {
  const customUrl = appState.notebookUrls[subjectId];
  const targetUrl = customUrl && customUrl.startsWith('http') ? customUrl : 'https://notebooklm.google.com/';
  window.open(targetUrl, 'devam_notebook_win');
  if (!customUrl) {
    showToast(`Opening Google NotebookLM. Tip: Link your ${contextTitle} notebook in the NotebookLM tab!`);
  }
}

function copyNotebookPrompt(buttonElem, text) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = buttonElem.innerText;
    buttonElem.innerText = 'Copied!';
    buttonElem.style.borderColor = 'var(--success)';
    buttonElem.style.color = 'var(--success)';
    setTimeout(() => {
      buttonElem.innerText = originalText;
      buttonElem.style.borderColor = '';
      buttonElem.style.color = '';
    }, 1800);
    showToast('Prompt copied to clipboard! Paste in NotebookLM.');
  });
}

// Scratchpad (unified with Focus Mode notes & persisted to DevamStudyDB)
function initScratchpad() {
  const pad = document.getElementById('scratchpadInput');
  const count = document.getElementById('scratchpadCharCount');
  if (!pad) return;

  pad.value = typeof getScratchpadText === 'function'
    ? getScratchpadText()
    : (localStorage.getItem(classStorageKey('scratchpad', ACTIVE_CLASS.id)) || '');
  if (count) count.innerText = `${pad.value.length} characters`;

  if (!pad.dataset.boundScratchpad) {
    pad.dataset.boundScratchpad = '1';
    pad.addEventListener('input', () => {
      if (typeof saveScratchpadText === 'function') {
        saveScratchpadText(pad.value);
      } else {
        localStorage.setItem(classStorageKey('scratchpad', ACTIVE_CLASS.id), pad.value);
        if (count) count.innerText = `${pad.value.length} characters`;
      }
    });
  }
}

function copyScratchpadNotes() {
  const pad = document.getElementById('scratchpadInput');
  const val = pad ? pad.value : (typeof getScratchpadText === 'function' ? getScratchpadText() : '');
  if (!val.trim()) {
    showToast('Scratchpad is empty.');
    return;
  }
  navigator.clipboard.writeText(val).then(() => {
    showToast('Notes copied! Ready to paste into NotebookLM.');
  });
}

function clearScratchpadNotes() {
  if (confirm('Clear scratchpad notes?')) {
    if (typeof saveScratchpadText === 'function') {
      saveScratchpadText('');
    } else {
      const pad = document.getElementById('scratchpadInput');
      if (pad) pad.value = '';
      localStorage.removeItem(classStorageKey('scratchpad', ACTIVE_CLASS.id));
    }
    showToast('Scratchpad cleared');
  }
}

// ---------------------------------------------------------------------------
// VIEW 7: INTERACTIVE LABS
// ---------------------------------------------------------------------------
function renderWebapps() {
  const container = document.getElementById('webappsContainer');
  if (!container) return;

  container.innerHTML = WEBAPPS_DATA.map(app => {
    const cogChips = (app.cognitive && typeof renderCognitivePillarBadgesHtml === 'function')
      ? `<div class="cog-workout-chips" style="margin-top:8px;">${renderCognitivePillarBadgesHtml(app.cognitive, true)}</div>`
      : '';
    const workoutLine = (app.cognitive && app.cognitive.mentalWorkout)
      ? `<div style="font-size:11.5px;color:var(--text-tertiary);margin-top:6px;">🏋️ ${escapeHtml(app.cognitive.mentalWorkout)}</div>`
      : '';
    return `
    <div class="subject-card-suave">
      <div>
        <div class="card-top">
          <div>
            <div class="subject-name" style="font-size: 15px;">${app.title}</div>
            <div class="subject-book">${app.subject}</div>
          </div>
          <span class="subject-badge">Interactive</span>
        </div>
        ${cogChips}
        <p style="font-size: 12px; color: var(--text-secondary); margin-top: 6px; line-height: 1.45;">
          ${app.description}
        </p>
        ${workoutLine}
      </div>

      <div class="card-actions-row" style="margin-top: 18px;">
        <button class="btn-card highlight" onclick="openReader('${app.path}', '${app.title}', 'INTERACTIVE')">
          Launch in Reader
        </button>
        <button class="btn-card" onclick="window.open('${app.path}', '_blank')">
          New Window ↗
        </button>
      </div>
    </div>
  `;
  }).join('');
}

// ---------------------------------------------------------------------------
// VIEW 8: EXAM SCHEDULE
// ---------------------------------------------------------------------------
function renderExamSchedule() {
  const container = document.getElementById('examScheduleContainer');
  if (!container) return;

  const termKeys = ['PA1', 'MIDTERM', 'PA2', 'ANNUAL'];
  const today = getLocalTodayMidnight();
  const hasStructured = termKeys.some(k => DATESHEETS_DATA[k]);

  if (!hasStructured) {
    container.innerHTML = EXAM_SCHEDULE_DATA.map(item => `
      <div class="subject-card-suave">
        <div>
          <div class="card-top">
            <div>
              <div class="subject-name" style="font-size: 15px;">${item.title}</div>
              <div class="subject-book">${item.term} Datesheet</div>
            </div>
            <span class="subject-badge">${item.term}</span>
          </div>
          <p style="font-size: 12px; color: var(--text-secondary); margin-top: 6px; line-height: 1.45;">
            ${item.description}
          </p>
        </div>
        <div class="card-actions-row" style="margin-top: 18px;">
          ${item.path ? `<button class="btn-card highlight" onclick="openReader('${item.path}', '${item.title}', 'SCHEDULE')">View Timetable</button>` : ''}
        </div>
      </div>
    `).join('');
    return;
  }

  container.className = 'datesheets-master-grid';
  container.innerHTML = termKeys.map(k => {
    const td = DATESHEETS_DATA[k];
    if (!td) return '';
    return `
      <div class="datesheet-term-panel">
        <div class="datesheet-panel-head">
          <div>
            <span class="subject-badge">${escapeHtml(td.label)} · ${td.maxMarks} Marks · ${escapeHtml(td.duration)}</span>
            <h3 class="datesheet-panel-title">${escapeHtml(td.title)}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${td.localPath ? `<button class="btn-suave" onclick="openReader('${escapeJs(td.localPath)}', '${escapeJs(td.title)}', 'SCHEDULE')">◫ Local HTML</button>` : ''}
            ${td.bloomUrl ? `<a class="btn-suave" href="${escapeHtml(td.bloomUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Bloom Site ↗</a>` : ''}
          </div>
        </div>

        <div class="datesheet-cockpit-list">
          ${td.exams.map(ex => {
            const dAway = diffDaysLocal(parseLocalDate(ex.date), today);
            let badgeText = ex.day;
            let badgeCls = 'upcoming';
            if (dAway === 0) { badgeText = 'TODAY'; badgeCls = 'today'; }
            else if (dAway === 1) { badgeText = 'Tomorrow'; badgeCls = 'soon'; }
            else if (dAway > 1 && dAway <= 21) { badgeText = `In ${dAway}d`; badgeCls = 'soon'; }
            else if (dAway > 21) { badgeText = `In ${dAway}d`; badgeCls = 'upcoming'; }
            else { badgeText = 'Done ✓'; badgeCls = 'done'; }

            const col = SUBJECT_ACCENT_COLORS[ex.subjectId] || '#4F46E5';
            return `
              <div class="datesheet-row-card compact ${dAway === 0 ? 'is-today' : ''}">
                <div class="datesheet-date-col">
                  <div class="datesheet-date-str">${escapeHtml(ex.displayDate)}</div>
                  <div class="datesheet-day-str">${escapeHtml(ex.day)}</div>
                </div>
                <div class="datesheet-sub-col">
                  <span class="ive-subject-dot" style="background:${col};"></span>
                  <span class="datesheet-sub-name">${escapeHtml(ex.subjectName)}</span>
                </div>
                <div class="datesheet-status-col">
                  <span class="datesheet-countdown-pill ${badgeCls}">${escapeHtml(badgeText)}</span>
                </div>
                <div class="datesheet-action-col">
                  <button class="btn-suave ${ex.hasMockPaper ? 'primary' : ''}" onclick="openTermPaperFromDatesheet('${ex.subjectId}', '${k}')">
                    ${ex.hasMockPaper ? `${td.maxMarks}M Paper ›` : 'Quiz ›'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}


// AMBIENT FOCUS MUSIC PLAYER (P0 — Hybrid Stream + Web Audio Synth)
// ---------------------------------------------------------------------------
const FOCUS_CHANNELS = {
  lofi: {
    name: 'Lo-Fi Chill Study',
    streamUrl: 'https://streams.ilovemusic.de/iloveradio17.mp3',
    synthType: 'lofi'
  },
  rain: {
    name: 'Gentle Rain & Thunder',
    streamUrl: 'https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg',
    synthType: 'rain'
  },
  focus: {
    name: 'Deep Focus (Alpha Wave)',
    streamUrl: '', // Uses pure Web Audio binaural generator
    synthType: 'focus'
  },
  classical: {
    name: 'Warm Ambient Pad',
    streamUrl: 'https://ice1.somafm.com/dronezone-128-mp3',
    synthType: 'classical'
  }
};

let musicState = {
  channel: localStorage.getItem('study_music_channel') || 'lofi',
  volume: Number(localStorage.getItem('study_music_volume') || 40),
  isPlaying: false,
  audioCtx: null,
  synthNodes: [],
  synthTimer: null
};

function initMusicPlayer() {
  const slider = document.getElementById('musicVolumeSlider');
  if (slider) slider.value = musicState.volume;

  // Jony Ive Principle 5: Default to the unobtrusive Dynamic Island pill unless explicitly opened
  const savedHidden = localStorage.getItem('study_music_hidden');
  const hidden = savedHidden === null ? true : savedHidden === '1';
  if (hidden) {
    dismissMusicPlayer();
  }

  // Highlight saved channel button
  document.querySelectorAll('.music-channel-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.channel === musicState.channel);
  });
  const ch = FOCUS_CHANNELS[musicState.channel] || FOCUS_CHANNELS.lofi;
  const trackEl = document.getElementById('musicTrackName');
  if (trackEl) trackEl.textContent = ch.name;
}

function selectMusicChannel(channelId, btnElem) {
  if (!FOCUS_CHANNELS[channelId]) return;
  musicState.channel = channelId;
  localStorage.setItem('study_music_channel', channelId);

  document.querySelectorAll('.music-channel-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElem) btnElem.classList.add('active');

  const trackEl = document.getElementById('musicTrackName');
  if (trackEl) trackEl.textContent = FOCUS_CHANNELS[channelId].name;

  if (musicState.isPlaying) {
    stopMusicEngine();
    startMusicEngine();
  }
}

function toggleMusicPlayback() {
  if (musicState.isPlaying) {
    stopMusicEngine();
    musicState.isPlaying = false;
  } else {
    startMusicEngine();
    musicState.isPlaying = true;
  }
  updateMusicUI();
}

function setMusicVolume(val) {
  musicState.volume = Number(val);
  localStorage.setItem('study_music_volume', String(musicState.volume));
  const audio = document.getElementById('focusMusicAudio');
  if (audio) audio.volume = Math.max(0, Math.min(1, musicState.volume / 100));
  if (musicState.masterGain && musicState.audioCtx) {
    musicState.masterGain.gain.setTargetAtTime((musicState.volume / 100) * 0.25, musicState.audioCtx.currentTime, 0.05);
  }
}

function updateMusicUI() {
  const playIcon = document.getElementById('musicPlayIcon');
  const waveBars = document.getElementById('musicWaveBars');
  const dot = document.getElementById('musicStatusDot');
  const playBtn = document.getElementById('musicPlayBtn');

  if (playIcon) {
    playIcon.innerHTML = musicState.isPlaying
      ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
      : '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
  }
  if (waveBars) waveBars.classList.toggle('playing', musicState.isPlaying);
  if (dot) dot.classList.toggle('playing', musicState.isPlaying);
  if (playBtn) playBtn.classList.toggle('playing', musicState.isPlaying);
}

function startMusicEngine() {
  const ch = FOCUS_CHANNELS[musicState.channel] || FOCUS_CHANNELS.lofi;
  const audio = document.getElementById('focusMusicAudio');

  // Always start the soothing Web Audio ambient layer immediately so there is zero silence/delay,
  // and if a stream URL is configured, attempt to play the stream and fade out synth once streaming.
  startWebAudioSynth(ch.synthType);

  if (audio && ch.streamUrl) {
    audio.src = ch.streamUrl;
    audio.volume = Math.max(0, Math.min(1, musicState.volume / 100));
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Stream succeeded — mute fallback synth so only stream plays
        stopWebAudioSynthOnly();
      }).catch(() => {
        // Stream blocked or offline — Web Audio synth keeps playing seamlessly!
      });
    }
  }
}

function stopMusicEngine() {
  const audio = document.getElementById('focusMusicAudio');
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
  }
  stopWebAudioSynthOnly();
}

function stopWebAudioSynthOnly() {
  if (musicState.synthTimer) {
    clearInterval(musicState.synthTimer);
    musicState.synthTimer = null;
  }
  musicState.synthNodes.forEach(node => {
    try { if (node.stop) node.stop(); } catch (e) {}
    try { if (node.disconnect) node.disconnect(); } catch (e) {}
  });
  musicState.synthNodes = [];
}

function startWebAudioSynth(type) {
  stopWebAudioSynthOnly();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!musicState.audioCtx) musicState.audioCtx = new AudioCtx();
    const ctx = musicState.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const master = ctx.createGain();
    master.gain.value = (musicState.volume / 100) * 0.25;
    master.connect(ctx.destination);
    musicState.masterGain = master;
    musicState.synthNodes.push(master);

    if (type === 'rain') {
      // Gentle pink-filtered rain noise
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      whiteNoise.connect(filter);
      filter.connect(master);
      whiteNoise.start(0);
      musicState.synthNodes.push(whiteNoise, filter);
    } else if (type === 'focus') {
      // Alpha-wave binaural focus pad (200 Hz & 210 Hz = 10 Hz Alpha beat)
      const freqs = [200, 210, 300];
      freqs.forEach(f => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        g.gain.value = 0.18;
        osc.connect(g);
        g.connect(master);
        osc.start();
        musicState.synthNodes.push(osc, g);
      });
    } else {
      // Warm Lo-Fi / Classical harmonic chord progression
      const chords = type === 'classical'
        ? [[261.63, 329.63, 392.00], [220.00, 261.63, 329.63], [174.61, 220.00, 261.63], [196.00, 246.94, 293.66]]
        : [[261.63, 311.13, 392.00, 466.16], [233.08, 293.66, 349.23, 440.00], [207.65, 261.63, 311.13, 392.00]];
      let chordIdx = 0;
      const oscs = chords[0].map(f => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        filter.type = 'lowpass';
        filter.frequency.value = 650;
        g.gain.value = 0.12;
        osc.connect(filter);
        filter.connect(g);
        g.connect(master);
        osc.start();
        musicState.synthNodes.push(osc, filter, g);
        return osc;
      });
      musicState.synthTimer = setInterval(() => {
        chordIdx = (chordIdx + 1) % chords.length;
        const nextChord = chords[chordIdx];
        oscs.forEach((osc, i) => {
          if (nextChord[i] && ctx) {
            osc.frequency.setTargetAtTime(nextChord[i], ctx.currentTime, 0.4);
          }
        });
      }, 4500);
    }
  } catch (e) {}
}

function dismissMusicPlayer() {
  const bar = document.getElementById('musicPlayerBar');
  const pill = document.getElementById('musicPillBtn');
  if (bar) bar.style.display = 'none';
  if (pill) pill.style.display = 'inline-flex';
  localStorage.setItem('study_music_hidden', '1');
}

function showMusicPlayer() {
  const bar = document.getElementById('musicPlayerBar');
  const pill = document.getElementById('musicPillBtn');
  if (bar) bar.style.display = 'block';
  if (pill) pill.style.display = 'none';
  localStorage.setItem('study_music_hidden', '0');
}

// ---------------------------------------------------------------------------

// ---------- Chapter progress ----------
function isChapterDone(subjectId, chapterNum) {
  const list = getChapterConcepts(subjectId, chapterNum);
  if (list.length && list.every(c => appState.mastery[c.id])) return true;
  return Boolean(appState.completedChapters[`${subjectId}_ch${chapterNum}`]);
}

function chapterVideo(subjectId, chapterNum) {
  return CURATED_VIDEOS_DATABASE.find(v => v.subjectId === subjectId && v.chapterNum === chapterNum) || null;
}

function youtubeSearchUrl(text) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(text)}`;
}

// ---------- Chapter study page (Jony Ive v2 Video Hero + Outlined Pill + Underline Tabs) ----------
function setChapterStep(stepVal) {
  appState.activeChapterStep = stepVal;
  renderChapterPage();
}

function setChapterTab(tabKey) {
  if (tabKey === 'quiz') {
    const cur = appState.currentChapter;
    if (cur) startQuiz(cur.subjectId, cur.chapterNum);
    return;
  }
  appState.chapterTab = tabKey;
  renderChapterPage();
}

function playChapterHeroVideo() {
  const cur = appState.currentChapter;
  const video = cur ? chapterVideo(cur.subjectId, cur.chapterNum) : null;
  const topics = video && Array.isArray(video.topics) && video.topics.length ? video.topics : null;
  const primaryEmbedId = video ? ((topics && topics[0] && topics[0].embedId) ? topics[0].embedId : video.embedId) : '';
  if (video && !primaryEmbedId && video.khanUnitUrl) {
    window.open(video.khanUnitUrl, '_blank', 'noopener');
    appState.todayTasks.video = true;
    saveTodayTasks();
    showToast('Opening this chapter on Khan Academy');
    return;
  }
  appState.chapterVideoPlaying = true;
  appState.todayTasks.video = true;
  saveTodayTasks();
  renderChapterPage();
}

function openChapter(subjectId, chapterNum, focusConceptId) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return;
  appState.currentSubject = sub;
  appState.learnSubjectId = subjectId;
  appState.currentChapter = { subjectId, chapterNum };
  saveLastStudied(subjectId, chapterNum);

  const hasVid = Boolean(chapterVideo(subjectId, chapterNum));
  appState.chapterVideoPlaying = false;
  appState.chapterTab = focusConceptId ? 'revise' : (hasVid ? 'watch' : 'read');
  switchTab('chapter');
  renderChapterPage();
  if (focusConceptId) {
    const el = document.getElementById(`concept-${focusConceptId}`);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }
}

function renderChapterPage() {
  const view = document.getElementById('chapterPage');
  const cur = appState.currentChapter;
  if (!view || !cur) return;
  const sub = SUBJECTS.find(s => s.id === cur.subjectId);
  const n = cur.chapterNum;
  const name = sub.chapters[n - 1] || `Chapter ${n}`;
  const concepts = getChapterConcepts(sub.id, n);
  const video = chapterVideo(sub.id, n);
  const subFormulas = FORMULA_DATABASE.filter(f =>
    f.subject === sub.id ||
    (sub.id === 'HINDI' && f.subject === 'SANSKRIT' && /hindi|व्याकरण|मुहावरे/i.test(`${f.title} ${f.subjectName || ''}`))
  );
  const pdf = sub.filePattern(n);
  const readTitle = `${sub.name} — Chapter ${n}: ${name}`;
  const shortSubName = SUBJECT_SHORT_NAMES[sub.id] || sub.name;

  // Build available tabs dynamically — never show tabs that would leak empty states
  const availableTabs = [];
  if (video) availableTabs.push({ id: 'watch', label: 'Watch' });
  if (concepts.length > 0) availableTabs.push({ id: 'revise', label: 'Concepts & Revise' });
  availableTabs.push({ id: 'read', label: 'Read' });
  if (subFormulas.length > 0) availableTabs.push({ id: 'formulas', label: sub.id === 'HINDI' || sub.id === 'SANSKRIT' || sub.id === 'ENGLISH' ? 'Grammar' : 'Formulas' });
  availableTabs.push({ id: 'quiz', label: 'Quiz' });

  let activeTab = appState.chapterTab || (video ? 'watch' : (concepts.length > 0 ? 'revise' : 'read'));
  if (!availableTabs.some(t => t.id === activeTab)) {
    activeTab = availableTabs[0].id;
  }

  // 16:9 Dark Rounded Hero Stage (Video Player or NCERT Reader Stage)
  let heroStageHtml = '';
  if (video) {
    const topics = Array.isArray(video.topics) && video.topics.length ? video.topics : null;
    const primaryEmbedId = (topics && topics[0] && topics[0].embedId) ? topics[0].embedId : video.embedId;
    const durLabel = video.duration || '12:00';
    if (appState.chapterVideoPlaying && primaryEmbedId) {
      const remainingIds = topics && topics.length > 1 ? topics.slice(1).map(t => t.embedId).filter(Boolean).join(',') : '';
      const playlistParam = remainingIds ? `&playlist=${remainingIds}` : '';
      heroStageHtml = `
        <div class="ive-video-stage">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${primaryEmbedId}?autoplay=1&rel=0&modestbranding=1${playlistParam}"
            title="${escapeHtml(video.title)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
    } else {
      heroStageHtml = `
        <div class="ive-video-stage">
          <div class="ive-video-poster" onclick="playChapterHeroVideo()" role="button" tabindex="0" aria-label="Play ${escapeHtml(name)} video">
            <div class="ive-video-play-circle">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#4F46E5" style="margin-left:3px;">
                <polygon points="5 3 20 12 5 21 5 3"></polygon>
              </svg>
            </div>
            <div class="ive-video-scrubber-bar">
              <div class="ive-scrubber-track"><div class="ive-scrubber-fill"></div></div>
              <span class="ive-scrubber-time">${escapeHtml(durLabel.split('•')[0].trim())}</span>
            </div>
          </div>
        </div>
      `;
    }
  } else {
    const primaryConcept = concepts[0] || null;
    const listenPayload = primaryConcept ? `${name}. ${primaryConcept.idea}. ${primaryConcept.explain}` : `${sub.name}, Chapter ${n}: ${name}`;
    heroStageHtml = `
      <div class="ive-video-stage" style="padding:28px 24px;text-align:center;">
        <div style="color:#BEC2D7;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;">
          NCERT ${escapeHtml(sub.book)} &nbsp;·&nbsp; Chapter ${n}
        </div>
        <div style="color:#FFFFFF;font-size:23px;font-weight:700;max-width:560px;margin:0 auto 10px;">
          ${escapeHtml(name)}
        </div>
        ${primaryConcept ? `<p style="color:#CBD5E1;font-size:14px;line-height:1.5;max-width:560px;margin:0 auto 20px;">${escapeHtml(primaryConcept.idea)}</p>` : '<div style="height:12px;"></div>'}
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          <button class="ive-btn-primary-pill" style="height:44px;min-width:160px;font-size:13.5px;" onclick="openReader('${escapeJs(pdf)}', '${escapeJs(readTitle)}', '${sub.code}', { preferSplit: false, subjectId: '${sub.id}', chapterNum: ${n} })">
            Read Chapter PDF
          </button>
          <button class="ive-btn-outline-pill" style="background:transparent;color:#FFFFFF;border-color:rgba(255,255,255,0.35);" onclick="openReader('${escapeJs(pdf)}', '${escapeJs(readTitle)}', '${sub.code}', { preferSplit: true, subjectId: '${sub.id}', chapterNum: ${n} })">
            Split-View PDF
          </button>
          <button class="ive-btn-outline-pill" data-idle-label="🔊 Listen" style="background:rgba(255,255,255,0.08);color:#FFFFFF;border-color:rgba(255,255,255,0.3);" onclick="speakStudyText('${escapeJs(listenPayload)}', '${sub.id}', this)">
            🔊 Listen
          </button>
        </div>
      </div>
    `;
  }

  // Tab Panel Content below the underline tabs
  let tabPanelHtml = '';
  if (activeTab === 'watch' && video) {
    const topics = Array.isArray(video.topics) && video.topics.length ? video.topics : [];
    tabPanelHtml = `
      <div class="ive-hairline-table">
        ${topics.length > 0 ? topics.map((t, idx) => `
          <button class="ive-hairline-row" onclick="openGeminiVideoModal('${video.id}', ${idx})">
            <div class="ive-row-left">
              <span class="ive-row-num">${String(idx + 1).padStart(2, '0')}</span>
              <div>
                <div class="ive-row-title">${escapeHtml(t.title)}</div>
                ${t.section ? `<div class="ive-row-sub">${escapeHtml(String(t.section).replace(/§\s*/g, 'Sec '))}</div>` : ''}
              </div>
            </div>
            <div class="ive-row-right">
              <span>${escapeHtml(t.duration || '')}</span>
              <span class="ive-row-chevron">›</span>
            </div>
          </button>
        `).join('') : `
          <button class="ive-hairline-row" onclick="playChapterHeroVideo()">
            <div class="ive-row-left">
              <span class="ive-row-num">01</span>
              <div>
                <div class="ive-row-title">${escapeHtml(video.title)}</div>
                <div class="ive-row-sub">${escapeHtml(video.description || 'Complete chapter explanation')}</div>
              </div>
            </div>
            <div class="ive-row-right">
              <span>${escapeHtml(video.duration || '12 min')}</span>
              <span class="ive-row-chevron">›</span>
            </div>
          </button>
        `}
        ${(() => {
          const exps = (typeof EXPERIMENTS_DATABASE !== 'undefined' ? EXPERIMENTS_DATABASE : []).filter(e => e.subjectId === sub.id && Number(e.chapterNum) === n);
          if (!exps.length) return '';
          return exps.map(exp => `
            <div style="border-bottom:1px solid var(--border-subtle);padding:12px 0;">
              <button class="ive-hairline-row" style="border-bottom:none;" onclick="const p=document.getElementById('expPlayer_${exp.id}');if(p){p.style.display=p.style.display==='none'?'block':'none';}">
                <div class="ive-row-left">
                  <span class="ive-row-num">🎬</span>
                  <div>
                    <div class="ive-row-title">${escapeHtml(exp.title)}</div>
                    <div class="ive-row-sub">${escapeHtml(exp.summary)}</div>
                  </div>
                </div>
                <div class="ive-row-right"><span>${escapeHtml(exp.duration || 'Demo')}</span><span class="ive-row-chevron">›</span></div>
              </button>
              <div id="expPlayer_${exp.id}" style="display:none;margin-top:10px;">
                <video controls playsinline preload="metadata" src="${escapeHtml(exp.videoPath)}" style="width:100%;max-height:340px;border-radius:12px;background:#000;"></video>
              </div>
            </div>
          `).join('');
        })()}
        ${(() => {
          const sb = (typeof findSandboxForConcept === 'function') ? findSandboxForConcept(sub.id, n) : null;
          if (!sb) return '';
          return `
            <button class="ive-hairline-row" onclick="openReader('${escapeJs(sb.path)}', '${escapeJs(sb.title)}', 'INTERACTIVE', { subjectId: '${sub.id}', chapterNum: ${n} })">
              <div class="ive-row-left">
                <span class="ive-row-num">🧪</span>
                <div>
                  <div class="ive-row-title">${escapeHtml(sb.title)}</div>
                  <div class="ive-row-sub">${escapeHtml(sb.description)}</div>
                </div>
              </div>
              <div class="ive-row-right"><span>Try Sandbox</span><span class="ive-row-chevron">›</span></div>
            </button>
          `;
        })()}
        ${(video.khanUnitUrl || video.khanQuery) ? `
          <a class="ive-hairline-row" style="text-decoration:none;" href="${video.khanUnitUrl || `https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(video.khanQuery)}`}" target="_blank" rel="noopener">
            <div class="ive-row-left">
              <span class="ive-row-num">KA</span>
              <div>
                <div class="ive-row-title">Open on Khan Academy</div>
                <div class="ive-row-sub">${escapeHtml(sub.name)} · Chapter ${n} lessons &amp; practice</div>
              </div>
            </div>
            <div class="ive-row-right"><span>↗</span></div>
          </a>
        ` : ''}
        <button class="ive-hairline-row" onclick="openReader('${escapeJs(pdf)}', '${escapeJs(readTitle)}', '${sub.code}', { preferSplit: true, subjectId: '${sub.id}', chapterNum: ${n} })">
          <div class="ive-row-left">
            <span class="ive-row-num">📖</span>
            <div>
              <div class="ive-row-title">Open NCERT Chapter ${n} PDF</div>
              <div class="ive-row-sub">Read side-by-side in Split View or fullscreen</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>
      </div>
    `;
  } else if (activeTab === 'read') {
    const readSb = (typeof findSandboxForConcept === 'function') ? findSandboxForConcept(sub.id, n) : null;
    const autoReadPayload = concepts.length
      ? [`${sub.name}, Chapter ${n}: ${name}.`, ...concepts.map((c, idx) => `Concept ${idx + 1}: ${c.title}. ${c.idea}. ${c.explain}`)].join(' ')
      : `${sub.name}, Chapter ${n}: ${name}.`;
    const inlinePdfOpen = Boolean(appState.chapterInlinePdfOpen);
    tabPanelHtml = `
      <div class="ive-hairline-table">
        ${readSb ? `
          <button class="ive-hairline-row" onclick="openReader('${escapeJs(readSb.path)}', '${escapeJs(readSb.title)}', 'INTERACTIVE', { subjectId: '${sub.id}', chapterNum: ${n} })">
            <div class="ive-row-left">
              <span class="ive-row-num">🧪</span>
              <div>
                <div class="ive-row-title">${escapeHtml(readSb.title)}</div>
                <div class="ive-row-sub">${escapeHtml(readSb.description)}</div>
              </div>
            </div>
            <div class="ive-row-right"><span>Launch Lab</span><span class="ive-row-chevron">›</span></div>
          </button>
        ` : ''}
        <div class="ive-hairline-row" style="cursor:default;">
          <div class="ive-row-left">
            <span class="ive-row-num">🔊</span>
            <div>
              <div class="ive-row-title">Auto-Read Chapter Summary &amp; Concepts</div>
              <div class="ive-row-sub">${concepts.length ? `Reads all ${concepts.length} key concepts &amp; explanations aloud automatically` : 'Reads chapter title &amp; overview aloud offline'}</div>
            </div>
          </div>
          <div class="ive-row-right" style="gap:8px;">
            <button class="btn-suave primary" data-idle-label="▶ Auto-Read" onclick="speakStudyText('${escapeJs(autoReadPayload)}', '${sub.id}', this)">▶ Auto-Read</button>
          </div>
        </div>

        <button class="ive-hairline-row" onclick="appState.chapterInlinePdfOpen = !appState.chapterInlinePdfOpen; renderChapterPage();">
          <div class="ive-row-left">
            <span class="ive-row-num">📖</span>
            <div>
              <div class="ive-row-title">${inlinePdfOpen ? 'Hide' : 'Read'} Chapter ${n} Textbook Here</div>
              <div class="ive-row-sub">${escapeHtml(sub.book)} — ${escapeHtml(name)} (inline PDF viewer)</div>
            </div>
          </div>
          <div class="ive-row-right"><span>${inlinePdfOpen ? 'Hide ▴' : 'Show Inline ▾'}</span></div>
        </button>

        ${inlinePdfOpen ? `
          <div style="margin:12px 0 18px;border:1px solid var(--border-subtle);border-radius:14px;overflow:hidden;background:#0f172a;">
            <iframe src="${escapeHtml(pdf)}" title="${escapeHtml(readTitle)}" style="width:100%;height:70vh;min-height:460px;border:none;display:block;"></iframe>
          </div>
        ` : ''}

        <button class="ive-hairline-row" onclick="openReader('${escapeJs(pdf)}', '${escapeJs(readTitle)}', '${sub.code}', { preferSplit: false, subjectId: '${sub.id}', chapterNum: ${n} })">
          <div class="ive-row-left">
            <span class="ive-row-num">01</span>
            <div>
              <div class="ive-row-title">Read Chapter ${n} in Fullscreen Reader</div>
              <div class="ive-row-sub">Edge-to-edge distraction-free textbook view</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Open PDF</span><span class="ive-row-chevron">›</span></div>
        </button>

        ${(video.khanUnitUrl || video.khanQuery) ? `
          <a class="ive-hairline-row" style="text-decoration:none;" href="${video.khanUnitUrl || `https://www.khanacademy.org/search?page_search_query=${encodeURIComponent(video.khanQuery)}`}" target="_blank" rel="noopener">
            <div class="ive-row-left">
              <span class="ive-row-num">KA</span>
              <div>
                <div class="ive-row-title">Open on Khan Academy</div>
                <div class="ive-row-sub">${escapeHtml(sub.name)} · Chapter ${n} lessons &amp; practice</div>
              </div>
            </div>
            <div class="ive-row-right"><span>↗</span></div>
          </a>
        ` : ''}
        <button class="ive-hairline-row" onclick="openReader('${escapeJs(pdf)}', '${escapeJs(readTitle)}', '${sub.code}', { preferSplit: true, subjectId: '${sub.id}', chapterNum: ${n} })">
          <div class="ive-row-left">
            <span class="ive-row-num">02</span>
            <div>
              <div class="ive-row-title">Dock Chapter ${n} in Side-by-Side Split View</div>
              <div class="ive-row-sub">Keep textbook open on the left while solving or revising on the right</div>
            </div>
          </div>
          <div class="ive-row-right"><span>Split View</span><span class="ive-row-chevron">›</span></div>
        </button>

        <button class="ive-hairline-row" onclick="askNotebookAboutChapter('${sub.id}', ${n})">
          <div class="ive-row-left">
            <span class="ive-row-num">03</span>
            <div>
              <div class="ive-row-title">Ask NotebookLM about Chapter ${n}</div>
              <div class="ive-row-sub">Copies a ready-made Class 6 study prompt and opens NotebookLM</div>
            </div>
          </div>
          <div class="ive-row-right"><span class="ive-row-chevron">›</span></div>
        </button>
      </div>
    `;
  } else if (activeTab === 'formulas') {
    tabPanelHtml = `
      <div class="ive-hairline-table">
        ${subFormulas.map((card, idx) => `
          <div style="padding: 18px 0; border-bottom: 1px solid var(--border-subtle);">
            <div class="ive-row-title" style="margin-bottom: 10px;">${escapeHtml(card.title)}</div>
            ${card.content.map(item => `
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:6px 0;font-size:14px;">
                <span style="color:var(--text-secondary);">${escapeHtml(item.label)}</span>
                <code style="font-family:var(--font-mono);color:var(--text-primary);font-weight:600;">${escapeHtml(item.formula)}</code>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  } else if (activeTab === 'revise') {
    tabPanelHtml = renderConceptPanel(sub, n);
  }

  const cleanVideoDur = video && video.duration ? video.duration.split('•')[0].trim() : '';
  const subtitleMeta = `${sub.book}  ·  Chapter ${n}${cleanVideoDur ? `  ·  ${cleanVideoDur}` : ''}`;
  const chapterDeepMissions = typeof getDeepMissionsForChapter === 'function' ? getDeepMissionsForChapter(sub.id, n) : [];

  view.innerHTML = `
    <div class="ive-chapter-wrap">
      <div class="ive-back-row">
        <button class="ive-back-link" onclick="openSubjectInLearn('${sub.id}')">
          ‹ &nbsp;${escapeHtml(shortSubName)}
        </button>
      </div>

      ${heroStageHtml}

      <div class="ive-chapter-header-row">
        <div>
          <h1 class="ive-chapter-title">${escapeHtml(name)}</h1>
          <p class="ive-chapter-meta">${escapeHtml(subtitleMeta)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${chapterDeepMissions.length ? `
            <button class="ive-btn-outline-pill" onclick="openDeepMission('${escapeJs(chapterDeepMissions[0].id)}')" title="${escapeHtml(chapterDeepMissions[0].title)}">
              🚀 Frontier Lab
            </button>
          ` : ''}
          <button class="ive-btn-outline-pill" data-idle-label="🔊 Auto-Read" onclick="speakStudyText('${escapeJs(concepts.length ? [`${sub.name}, Chapter ${n}: ${name}.`, ...concepts.map((c, i) => `Concept ${i + 1}: ${c.title}. ${c.idea}. ${c.explain}`)].join(' ') : `${sub.name}, Chapter ${n}: ${name}.`)}', '${sub.id}', this)" title="Auto-read chapter concepts aloud offline">
            🔊 Auto-Read
          </button>
          <button class="ive-btn-outline-pill" onclick="startQuiz('${sub.id}', ${n}, 5)">
            Check understanding (5 Qs)
          </button>
        </div>
      </div>

      <div class="ive-text-tabs" role="tablist" aria-label="Chapter Sections">
        ${availableTabs.map(t => `
          <button
            class="ive-text-tab ${activeTab === t.id ? 'active' : ''}"
            onclick="setChapterTab('${t.id}')"
            role="tab"
            aria-selected="${activeTab === t.id}"
          >
            ${escapeHtml(t.label)}
          </button>
        `).join('')}
      </div>

      <div class="ive-chapter-tab-panel">
        ${tabPanelHtml}
        <div id="chapterPersonalLibrary" style="margin-top:26px;"></div>
      </div>
    </div>
  `;
  if (typeof loadChapterPersonalLibrary === 'function') {
    loadChapterPersonalLibrary(sub.id, n);
  }
}

function chapterNotebookPrompt(sub, n) {
  return `I am a ${ACTIVE_CLASS.label} student studying NCERT ${sub.name} (${sub.book}), Chapter ${n}: ${sub.chapters[n - 1]}.\n` +
    `1) List the key ideas of this chapter in simple words. 2) Explain each with an everyday example. ` +
    `3) Then quiz me with 5 questions, one at a time, waiting for my answer before checking it.`;
}

function askNotebookAboutChapter(subjectId, n) {
  const sub = SUBJECTS.find(s => s.id === subjectId);
  if (!sub) return;
  const open = () => launchNotebookLM(subjectId, sub.name);
  if (navigator.clipboard) {
    navigator.clipboard.writeText(chapterNotebookPrompt(sub, n)).then(() => { showToast('Study prompt copied — paste it into NotebookLM'); open(); }, open);
  } else open();
}

// ---------------------------------------------------------------------------
// STUDENT PERSONAL LIBRARY (IndexedDB Offline Notes, Links & Local Videos)
// ---------------------------------------------------------------------------
let personalLibFormOpen = false;

function extractYouTubeVideoId(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return null;
  const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  return m ? m[1] : null;
}

function playYouTubeEmbedInTheatre(ytId, title = 'My YouTube Video', meta = 'Personal Chapter Library') {
  if (!ytId) return;
  const modal = document.getElementById('geminiVideoModal');
  const mount = document.getElementById('theatreVideoMount');
  const titleElem = document.getElementById('theatreVideoTitle');
  const metaElem = document.getElementById('theatreVideoMeta');
  if (titleElem) titleElem.innerText = title;
  if (metaElem) metaElem.innerText = meta;
  if (mount) {
    mount.innerHTML = `<iframe id="theatreVideoFrame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0&modestbranding=1" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
  const stitchBar = document.getElementById('theatreStitchBar');
  if (stitchBar) stitchBar.innerHTML = '';
  if (modal) {
    modal.hidden = false;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

async function handlePersonalLibDrop(event, subjectId, chapterNum) {
  event.preventDefault();
  const dz = event.currentTarget;
  if (dz) dz.style.borderColor = 'var(--border-subtle)';
  const dt = event.dataTransfer;
  if (!dt) return;

  if (dt.files && dt.files.length > 0) {
    const file = dt.files[0];
    await addStudentLibraryItem({
      subjectId,
      chapterNum,
      kind: 'file',
      title: file.name,
      text: '',
      url: '',
      mimeType: file.type || '',
      fileName: file.name,
      blob: file
    });
    if (typeof showToast === 'function') showToast(`✓ Attached "${file.name}" to Chapter ${chapterNum}!`);
    loadChapterPersonalLibrary(subjectId, chapterNum);
    return;
  }

  const droppedUrl = (dt.getData('text/uri-list') || dt.getData('text/plain') || '').split(/\r?\n/)[0].trim();
  if (/^https?:\/\//i.test(droppedUrl)) {
    const ytId = extractYouTubeVideoId(droppedUrl);
    await addStudentLibraryItem({
      subjectId,
      chapterNum,
      kind: 'link',
      title: ytId ? `YouTube Lesson · Ch ${chapterNum}` : `Saved Link · Ch ${chapterNum}`,
      text: '',
      url: droppedUrl,
      mimeType: '',
      fileName: '',
      blob: null
    });
    if (typeof showToast === 'function') {
      showToast(ytId ? `✓ YouTube video wired to Chapter ${chapterNum}!` : `✓ Link saved to Chapter ${chapterNum}!`);
    }
    loadChapterPersonalLibrary(subjectId, chapterNum);
  }
}

async function loadChapterPersonalLibrary(subjectId, chapterNum) {
  const box = document.getElementById('chapterPersonalLibrary');
  if (!box) return;

  // Render shell, drag-drop zone & form immediately without waiting on IndexedDB
  box.innerHTML = `
    <div style="border-top:1px solid var(--border-subtle);padding-top:18px;"
         ondragover="event.preventDefault(); this.style.borderColor='var(--accent-primary)';"
         ondragleave="this.style.borderColor='var(--border-subtle)';"
         ondrop="handlePersonalLibDrop(event, '${subjectId}', ${chapterNum})">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-primary);">My Personal Library (Saved Offline)</div>
          <div style="font-size:14px;font-weight:700;">Drag a YouTube link or attach Notes / Videos to Ch ${chapterNum}</div>
        </div>
        <button class="btn-suave" onclick="personalLibFormOpen = !personalLibFormOpen; loadChapterPersonalLibrary('${subjectId}', ${chapterNum});">
          ${personalLibFormOpen ? '✕ Cancel' : '+ Attach Note / YouTube'}
        </button>
      </div>

      ${personalLibFormOpen ? `
        <div style="margin-top:12px;padding:14px;border:1px solid var(--border-subtle);border-radius:12px;background:var(--bg-surface);display:flex;flex-direction:column;gap:8px;">
          <input id="libTitleInput" type="text" placeholder="Title (e.g., Hindi Ch ${chapterNum} Explanation or Notes)" style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-app);color:var(--text-primary);font-size:13px;" />
          <textarea id="libTextInput" rows="2" placeholder="Paste a YouTube link (youtube.com / youtu.be) or write notes..." style="padding:8px 10px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-app);color:var(--text-primary);font-size:13px;"></textarea>
          <input id="libFileInput" type="file" accept="video/*,image/*,.pdf" style="font-size:12px;color:var(--text-secondary);" />
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button class="ive-btn-primary-pill" style="padding:8px 16px;font-size:13px;" onclick="saveChapterPersonalLibraryItem('${subjectId}', ${chapterNum})">Save to My Library</button>
          </div>
        </div>
      ` : ''}

      <div id="personalLibItemsList"></div>
    </div>
  `;

  const listEl = document.getElementById('personalLibItemsList');
  if (!listEl || typeof getStudentLibraryForChapter !== 'function') return;
  const items = await getStudentLibraryForChapter(subjectId, chapterNum);

  listEl.innerHTML = items.length ? items.map(it => {
    let previewHtml = '';
    let icon = it.kind === 'file' ? '🎬' : (it.kind === 'link' ? '🔗' : '📝');
    if (it.kind === 'file' && it.blob) {
      const url = URL.createObjectURL(it.blob);
      if ((it.mimeType || '').startsWith('video/')) {
        previewHtml = `<video controls playsinline src="${url}" style="width:100%;max-height:260px;border-radius:10px;background:#000;margin-top:8px;"></video>`;
      } else if ((it.mimeType || '').startsWith('image/')) {
        previewHtml = `<img src="${url}" alt="${escapeHtml(it.title)}" style="max-width:100%;max-height:240px;border-radius:10px;margin-top:8px;" />`;
      } else {
        previewHtml = `<a href="${url}" target="_blank" rel="noopener" class="btn-card" style="display:inline-block;margin-top:6px;">Open ${escapeHtml(it.fileName || 'File')} ↗</a>`;
      }
    } else if (it.kind === 'link' && it.url) {
      const ytId = extractYouTubeVideoId(it.url);
      if (ytId) {
        icon = '▶';
        previewHtml = `
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px;">
            <button class="btn-suave primary" onclick="playYouTubeEmbedInTheatre('${escapeJs(ytId)}', '${escapeJs(it.title)}', '${escapeJs(subjectId)} · Ch ${chapterNum} · Personal Library')">
              ▶ Watch in Ad-Free Theatre
            </button>
            <a href="${escapeHtml(it.url)}" target="_blank" rel="noopener" class="link-btn-minimal">Open on YouTube ↗</a>
          </div>
        `;
      } else {
        previewHtml = `<a href="${escapeHtml(it.url)}" target="_blank" rel="noopener" class="link-btn-minimal" style="display:inline-block;margin-top:6px;">${escapeHtml(it.url)} ↗</a>`;
      }
    }
    return `
      <div style="padding:12px 14px;border:1px solid var(--border-subtle);border-radius:12px;background:var(--bg-surface);margin-top:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div style="font-weight:700;font-size:14px;">${icon} ${escapeHtml(it.title)}</div>
          <button class="btn-card" style="padding:4px 10px;font-size:11px;" onclick="removePersonalLibraryItem('${escapeJs(it.id)}', '${subjectId}', ${chapterNum})">Delete</button>
        </div>
        ${it.text ? `<div style="font-size:13px;color:var(--text-secondary);margin-top:6px;white-space:pre-wrap;">${escapeHtml(it.text)}</div>` : ''}
        ${previewHtml}
      </div>
    `;
  }).join('') : `<div style="font-size:12.5px;color:var(--text-tertiary);margin-top:8px;">Tip: Drag any YouTube link here from your browser, or click <strong>+ Attach Note / YouTube</strong>.</div>`;
}

async function saveChapterPersonalLibraryItem(subjectId, chapterNum) {
  const titleEl = document.getElementById('libTitleInput');
  const textEl = document.getElementById('libTextInput');
  const fileEl = document.getElementById('libFileInput');
  const file = fileEl && fileEl.files && fileEl.files[0];
  const rawText = (textEl ? textEl.value : '').trim();
  const title = (titleEl ? titleEl.value : '').trim() || (file ? file.name : 'My Study Note');
  if (!file && !rawText) {
    if (typeof showToast === 'function') showToast('Write a note, paste a link, or choose a video/file first.');
    return;
  }
  const isUrl = !file && /^https?:\/\//i.test(rawText);
  await addStudentLibraryItem({
    subjectId,
    chapterNum,
    kind: file ? 'file' : (isUrl ? 'link' : 'note'),
    title,
    text: isUrl ? '' : rawText,
    url: isUrl ? rawText : '',
    mimeType: file ? file.type : '',
    fileName: file ? file.name : '',
    blob: file || null
  });
  personalLibFormOpen = false;
  if (typeof showToast === 'function') showToast('Saved offline to your Personal Library!');
  loadChapterPersonalLibrary(subjectId, chapterNum);
}

async function removePersonalLibraryItem(id, subjectId, chapterNum) {
  await deleteStudentLibraryItem(id);
  if (typeof showToast === 'function') showToast('Removed from Personal Library.');
  loadChapterPersonalLibrary(subjectId, chapterNum);
}

// ---------------------------------------------------------------------------
// OFFLINE AUDIO READ-ALOUD & PRONUNCIATION COACH (Web Speech API)
// ---------------------------------------------------------------------------
let activeSpeechBtn = null;

function stopStudySpeech() {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {}
  if (activeSpeechBtn) {
    activeSpeechBtn.textContent = activeSpeechBtn.dataset.idleLabel || '🔊 Listen';
    activeSpeechBtn.classList.remove('active');
    activeSpeechBtn = null;
  }
}

function speakStudyText(text, subjectId = 'ENGLISH', btnEl = null) {
  if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    if (typeof showToast === 'function') showToast('Audio read-aloud is not supported in this browser.');
    return;
  }
  const wasSame = btnEl && activeSpeechBtn === btnEl && window.speechSynthesis.speaking;
  stopStudySpeech();
  if (wasSame) return;

  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;

  const isDevanagari = subjectId === 'HINDI' || subjectId === 'SANSKRIT' || /[\u0900-\u097F]/.test(clean);
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = isDevanagari ? 'hi-IN' : 'en-IN';
  utter.rate = isDevanagari ? 0.88 : 0.96;

  try {
    const voices = window.speechSynthesis.getVoices() || [];
    const targetPrefix = isDevanagari ? 'hi' : 'en-in';
    const matched = voices.find(v => (v.lang || '').toLowerCase().startsWith(targetPrefix))
      || voices.find(v => (v.lang || '').toLowerCase().startsWith(isDevanagari ? 'hi' : 'en'));
    if (matched) utter.voice = matched;
  } catch (e) {}

  if (btnEl) {
    if (!btnEl.dataset.idleLabel) btnEl.dataset.idleLabel = btnEl.textContent.trim();
    btnEl.textContent = '⏹ Stop';
    btnEl.classList.add('active');
    activeSpeechBtn = btnEl;
  }

  utter.onend = () => stopStudySpeech();
  utter.onerror = () => stopStudySpeech();
  window.speechSynthesis.speak(utter);
}

// ---------------------------------------------------------------------------
