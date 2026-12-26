(() => {
  'use strict';

  const CLASS_DATA_6 = (typeof CLASS_DATA !== 'undefined' && CLASS_DATA['6']) || {};
  const SUBJECTS = CLASS_DATA_6.subjects || [];
  const CONCEPTS = CLASS_DATA_6.concepts || {};
  const REFERENCES = CLASS_DATA_6.referenceSheets || [];
  const VIDEOS = CLASS_DATA_6.curatedVideos || [];
  const QUIZZES = CLASS_DATA_6.quiz || {};

  const SUBJECT_COLORS = {
    MATH: '#38bdf8',
    SCIENCE: '#34d399',
    SSC: '#fb923c',
    ENGLISH: '#a78bfa',
    HINDI: '#f472b6',
    SANSKRIT: '#fbbf24',
    FRENCH: '#2dd4bf'
  };

  // Handcrafted flagship showcase map for Math Ch 6
  const FLAGSHIP_MATH_6 = {
    id: 'root',
    label: 'Perimeter & Area',
    sub: 'Math · Ch 6 · Core Concept Map',
    badge: 'Center Topic',
    color: '#38bdf8',
    detail: {
      text: 'One map connecting the formulas, visual intuition, worked example, and quick recall quiz for Perimeter and Area of rectangles and squares.',
      formula: 'Perimeter = Boundary (cm / m)   |   Area = Inside Surface (cm² / m²)',
      example: 'Think of a park: the fence around the park is its Perimeter; the green grass covering the park is its Area.'
    },
    children: [
      {
        id: 'b_formulas',
        label: 'Core Formulas',
        sub: '4 must-know rules',
        badge: 'Formulas',
        color: '#38bdf8',
        detail: {
          text: 'Every rectangle and square problem uses one of these four formulas. Always check that length and breadth are in the same unit first!',
          formula: 'P = 2 × (l + b)  ·  A = l × b'
        },
        children: [
          {
            id: 'f_rect_p', label: 'Rectangle Perimeter', sub: '2 × (l + b)', badge: 'Formula', color: '#38bdf8',
            detail: { text: 'Add length and breadth once, then double it because a rectangle has 2 equal lengths and 2 equal breadths.', formula: 'P = 2 × (length + breadth)', example: 'l = 7 cm, b = 3 cm → P = 2 × (7 + 3) = 20 cm.' }
          },
          {
            id: 'f_rect_a', label: 'Rectangle Area', sub: 'length × breadth', badge: 'Formula', color: '#38bdf8',
            detail: { text: 'Area counts how many 1×1 unit squares fit completely inside the rectangle.', formula: 'A = length × breadth', example: 'l = 7 cm, b = 3 cm → A = 7 × 3 = 21 cm².' }
          },
          {
            id: 'f_sq_p', label: 'Square Perimeter', sub: '4 × side', badge: 'Formula', color: '#38bdf8',
            detail: { text: 'All 4 sides of a square are equal, so multiply one side by 4.', formula: 'P = 4 × s   (reverse: s = P ÷ 4)', example: 'Side = 6 m → P = 4 × 6 = 24 m.' }
          },
          {
            id: 'f_sq_a', label: 'Square Area', sub: 'side × side', badge: 'Formula', color: '#38bdf8',
            detail: { text: 'Multiply side by itself. Notice the unit always becomes squared (cm², m²).', formula: 'A = s × s = s²', example: 'Side = 6 m → A = 6 × 6 = 36 m².' }
          }
        ]
      },
      {
        id: 'b_intuition',
        label: 'Visual Intuition',
        sub: 'See it before solving',
        badge: 'Intuition',
        color: '#a78bfa',
        detail: {
          text: 'Memorizing formulas fails if you swap Perimeter and Area in word problems. Use these mental anchors to know immediately which one is asked.',
          example: 'Words like "fence, lace, border, walk around" → Perimeter. Words like "carpet, tile, paint, grass, cover" → Area.'
        },
        children: [
          {
            id: 'i_fence', label: 'Fence vs Carpet', sub: 'Edge vs Surface', badge: 'Analogy', color: '#a78bfa',
            detail: { text: 'A fence wraps around the outside edge (1D length → Perimeter). A carpet covers the entire flat floor inside (2D space → Area).', example: 'Photo frame = Perimeter. Glass inside the frame = Area.' }
          },
          {
            id: 'i_units', label: 'Units Trap', sub: 'cm vs cm²', badge: 'Key Rule', color: '#a78bfa',
            detail: { text: 'Perimeter is a distance, so its unit is linear (cm, m, km). Area multiplies two lengths, so its unit is squared (cm², m²).', formula: 'cm + cm = cm  (Perimeter)  |  cm × cm = cm²  (Area)' }
          },
          {
            id: 'i_same_p', label: 'Same P ≠ Same A', sub: 'Square wins area!', badge: 'Big Idea', color: '#a78bfa',
            detail: { text: 'Two shapes with the exact same perimeter can have very different areas! Among rectangles with the same perimeter, a square always encloses the largest area.', example: 'P = 20 cm:  9×1 has A = 9 cm²  |  5×5 (square) has A = 25 cm²!' }
          }
        ]
      },
      {
        id: 'b_example',
        label: 'Worked Example',
        sub: '12 m × 8 m garden',
        badge: 'Step-by-Step',
        color: '#34d399',
        detail: { text: 'Follow these 3 clean steps on any exam word problem so you never drop a mark on units or calculations.', formula: 'Given → Formula → Answer + Unit' },
        children: [
          {
            id: 'e_step1', label: '1. Write Given', sub: 'l = 12 m, b = 8 m', badge: 'Step 1', color: '#34d399',
            detail: { text: 'First confirm both dimensions use the same unit (meters).', formula: 'l = 12 m,  b = 8 m  (units match ✓)' }
          },
          {
            id: 'e_step2', label: '2. Fencing (P)', sub: '2 × (12 + 8) = 40 m', badge: 'Step 2', color: '#34d399',
            detail: { text: 'Fencing goes around the boundary → use Perimeter.', formula: 'P = 2 × (12 + 8) = 2 × 20 = 40 m', example: 'If fencing costs ₹15/m, total cost = 40 × 15 = ₹600.' }
          },
          {
            id: 'e_step3', label: '3. Turf / Grass (A)', sub: '12 × 8 = 96 m²', badge: 'Step 3', color: '#34d399',
            detail: { text: 'Grass covers the inside surface → use Area with squared units.', formula: 'A = 12 × 8 = 96 m²' }
          }
        ]
      },
      {
        id: 'b_quiz',
        label: 'Quick Recall Quiz',
        sub: 'Tap to test yourself',
        badge: 'Active Recall',
        color: '#fbbf24',
        detail: { text: 'Click any question node below to answer inside this card. Try Recall Mode in the top bar to hide all map hints first!' },
        children: [
          {
            id: 'q_1', label: 'Q1: Square side = 5 m', sub: 'Find its area', badge: 'Quiz · Q1', color: '#fbbf24',
            quiz: { question: 'A square tile has side 5 m. What is its Area?', options: ['20 m', '25 m²', '10 m²', '25 m'], correct: 1, why: 'Area = side × side = 5 × 5 = 25 m² (notice the squared unit!).' }
          },
          {
            id: 'q_2', label: 'Q2: Reverse Perimeter', sub: 'P = 28 cm square', badge: 'Quiz · Q2', color: '#fbbf24',
            quiz: { question: 'A square has Perimeter 28 cm. What is the length of one side?', options: ['7 cm', '14 cm', '112 cm', '6 cm'], correct: 0, why: 'P = 4 × s  →  s = 28 ÷ 4 = 7 cm.' }
          },
          {
            id: 'q_3', label: 'Q3: Fence or Carpet?', sub: 'Lace on a dupatta', badge: 'Quiz · Q3', color: '#fbbf24',
            quiz: { question: 'Putting a decorative lace border around a rectangular dupatta needs:', options: ['Area', 'Perimeter', 'Volume', 'None of these'], correct: 1, why: 'A border runs strictly along the outer edge — that is Perimeter!' }
          }
        ]
      }
    ]
  };

  function trunc(str, max = 26) {
    const s = String(str || '').replace(/\s+/g, ' ').trim();
    return s.length > max ? s.slice(0, max - 1) + '…' : s;
  }

  function buildChapterMap(subjectId, chNum) {
    if (subjectId === 'MATH' && chNum === 6) {
      return FLAGSHIP_MATH_6;
    }

    const sub = SUBJECTS.find(s => s.id === subjectId) || SUBJECTS[0];
    const chTitle = (sub && sub.chapters[chNum - 1]) || `Chapter ${chNum}`;
    const accent = SUBJECT_COLORS[sub.id] || '#38bdf8';
    const conceptsList = (CONCEPTS[sub.id] && CONCEPTS[sub.id][chNum]) || [];
    const sheets = REFERENCES.filter(r => r.subject === sub.id);
    const vid = VIDEOS.find(v => v.subjectId === sub.id && Number(v.chapterNum) === Number(chNum));
    const pdfPath = sub.filePattern ? `../../${sub.filePattern(chNum)}` : '';
    const wbUrl = sub.id !== 'FRENCH' ? `../WHITEBOARD/whiteboard.html?subject=${sub.id}&ch=${chNum}` : '';
    const ytSearchUrl = vid && vid.khanQuery
      ? `https://www.youtube.com/results?search_query=${encodeURIComponent(vid.khanQuery)}`
      : '';

    // 1. Key Concepts branch
    const conceptNodes = conceptsList.slice(0, 4).map((c, idx) => ({
      id: `c_${idx}`,
      label: trunc(c.title, 25),
      sub: trunc(c.section || `Concept ${idx + 1}`, 24),
      badge: `Concept ${idx + 1}`,
      color: accent,
      detail: {
        text: c.explain || c.idea || '',
        formula: c.idea || '',
        example: c.example || ''
      }
    }));

    // 2. Reference / Rules branch
    const ruleItems = [];
    sheets.forEach(sh => {
      (sh.content || []).forEach(item => {
        ruleItems.push({ sheetTitle: sh.title, ...item });
      });
    });
    const ruleNodes = ruleItems.slice(0, 4).map((r, idx) => ({
      id: `r_${idx}`,
      label: trunc(r.label, 24),
      sub: trunc(r.formula, 26),
      badge: 'Quick Rule',
      color: '#a78bfa',
      detail: {
        text: r.note || `From ${r.sheetTitle}`,
        formula: r.formula || '',
        example: r.sheetTitle ? `Reference sheet: ${r.sheetTitle}` : ''
      }
    }));

    // 3. Quiz / Active Recall branch (concept checks first, then legacy quiz)
    const quizPool = [];
    conceptsList.forEach(c => {
      (c.check || []).forEach(q => quizPool.push(q));
    });
    const conceptIds = new Set(conceptsList.map(c => c.id));
    (QUIZZES[sub.id] || []).forEach(q => {
      if (q.conceptId && conceptIds.has(q.conceptId)) {
        quizPool.push({ q: q.question, options: q.options, correct: q.correct, why: q.explanation });
      }
    });
    const quizNodes = quizPool.slice(0, 3).map((q, idx) => ({
      id: `q_${idx}`,
      label: `Q${idx + 1}: ${trunc(q.q, 20)}`,
      sub: 'Tap to answer',
      badge: `Quiz · Q${idx + 1}`,
      color: '#fbbf24',
      quiz: {
        question: q.q,
        options: q.options || [],
        correct: Number(q.correct || 0),
        why: q.why || ''
      }
    }));

    // 4. Study Links / Actions branch
    const actionNodes = [];
    if (pdfPath) {
      actionNodes.push({
        id: 'a_pdf',
        label: 'NCERT Chapter PDF',
        sub: `Open Ch ${chNum}`,
        badge: 'Textbook',
        color: '#34d399',
        detail: { text: `Read the official NCERT PDF for ${chTitle} directly.` },
        link: { label: '📄 Open Chapter PDF', href: pdfPath, external: true }
      });
    }
    if (vid) {
      actionNodes.push({
        id: 'a_vid',
        label: trunc(vid.title, 24),
        sub: vid.duration || 'Video Guide',
        badge: 'Video',
        color: '#34d399',
        detail: { text: vid.description || `Curated video guide for ${chTitle}.`, example: `Source: ${vid.source || 'Curated'}` },
        link: vid.embedId
          ? { label: '▶ Watch Video', href: `https://www.youtube.com/watch?v=${encodeURIComponent(vid.embedId)}`, external: true }
          : (ytSearchUrl ? { label: '🔍 Search Ad-Free Video', href: ytSearchUrl, external: true } : null)
      });
    }
    if (wbUrl) {
      actionNodes.push({
        id: 'a_wb',
        label: 'Whiteboard Solver',
        sub: 'Step-by-step practice',
        badge: 'Interactive',
        color: '#34d399',
        detail: { text: `Practice guided steps and Jumble Puzzles for ${chTitle} on the interactive Whiteboard.` },
        link: { label: '🪜 Open Whiteboard', href: wbUrl, external: false }
      });
    }

    const children = [];
    if (conceptNodes.length) {
      children.push({
        id: 'b_concepts',
        label: 'Key Concepts',
        sub: `${conceptNodes.length} core idea${conceptNodes.length === 1 ? '' : 's'}`,
        badge: 'Concepts',
        color: accent,
        detail: { text: conceptsList[0].idea || `Core ideas for ${chTitle}.`, example: conceptsList[0].explain || '' },
        children: conceptNodes
      });
    }
    if (ruleNodes.length) {
      children.push({
        id: 'b_rules',
        label: sub.id === 'HINDI' || sub.id === 'SANSKRIT' ? 'व्याकरण / सूत्र' : 'Rules & Reference',
        sub: `${ruleNodes.length} quick takeaways`,
        badge: 'Reference',
        color: '#a78bfa',
        detail: { text: `Fast-revision formulas, rules, and grammar anchors from ${sub.name} reference sheets.` },
        children: ruleNodes
      });
    }
    if (actionNodes.length) {
      children.push({
        id: 'b_study',
        label: 'Study Resources',
        sub: 'PDF · Video · Board',
        badge: 'Actions',
        color: '#34d399',
        detail: { text: 'Jump straight from this mind map into the textbook PDF, curated video, or step-by-step Whiteboard solver.' },
        children: actionNodes
      });
    }
    if (quizNodes.length) {
      children.push({
        id: 'b_quiz',
        label: 'Quick Recall Quiz',
        sub: `${quizNodes.length} self-check Qs`,
        badge: 'Active Recall',
        color: '#fbbf24',
        detail: { text: 'Tap any question node to test your understanding right inside this drawer. Turn on Recall Mode to hide all labels first!' },
        children: quizNodes
      });
    }

    return {
      id: 'root',
      label: trunc(chTitle, 24),
      sub: `${sub.name} · Ch ${chNum} · ${sub.book}`,
      badge: `${sub.name} · Ch ${chNum}`,
      color: accent,
      detail: {
        text: conceptsList[0]?.idea || `Visual concept map for ${chTitle}.`,
        formula: `${sub.name} (${sub.book}) · Chapter ${chNum}`,
        example: conceptsList[0]?.example || 'Click any branch to explore or use Recall Mode to test yourself.'
      },
      children
    };
  }

  // App state
  const params = new URLSearchParams(window.location.search);
  const initialSub = SUBJECTS.some(s => s.id === params.get('subject')) ? params.get('subject') : 'MATH';
  const initialSubObj = SUBJECTS.find(s => s.id === initialSub) || SUBJECTS[0];
  const parsedCh = parseInt(params.get('ch'), 10);
  const initialCh = !isNaN(parsedCh) && parsedCh >= 1 && parsedCh <= initialSubObj.count
    ? parsedCh
    : (initialSub === 'MATH' ? 6 : 1);

  const state = {
    subjectId: initialSub,
    chNum: initialCh,
    layout: 'radial', // 'radial' | 'tree'
    recallMode: false,
    revealedIds: new Set(['root']),
    collapsedIds: new Set(),
    selectedId: null,
    scale: 1,
    tx: 0,
    ty: 0,
    speed: 1,
    isDrawing: false
  };

  let MAP_DATA = buildChapterMap(state.subjectId, state.chNum);
  let drawTimers = [];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const statusEl = document.createElement('div');
  statusEl.className = 'mm-draw-status hidden';
  statusEl.innerHTML = `<span class="mm-draw-dot"></span><span id="drawStatusText">Drawing concept…</span><button class="mm-skip-btn" id="btnSkipDraw" type="button">Show all</button>`;
  document.body.appendChild(statusEl);
  const statusText = document.getElementById('drawStatusText');
  const statusDot = statusEl.querySelector('.mm-draw-dot');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const viewport = document.getElementById('viewport');
  const svg = document.getElementById('mindmapSvg');
  const world = document.getElementById('world');
  const drawer = document.getElementById('drawer');
  const drawerBody = document.getElementById('drawerBody');
  const zoomPct = document.getElementById('zoomPct');
  const subjectSelect = document.getElementById('subjectSelect');
  const chapterSelect = document.getElementById('chapterSelect');
  const wbLink = document.getElementById('wbLink');

  function populateSelectors() {
    subjectSelect.innerHTML = SUBJECTS.map(s =>
      `<option value="${s.id}" ${s.id === state.subjectId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`
    ).join('');
    populateChapterOptions();
  }

  function populateChapterOptions() {
    const sub = SUBJECTS.find(s => s.id === state.subjectId) || SUBJECTS[0];
    chapterSelect.innerHTML = sub.chapters.map((title, idx) => {
      const ch = idx + 1;
      return `<option value="${ch}" ${ch === state.chNum ? 'selected' : ''}>Ch ${String(ch).padStart(2, '0')} · ${escapeHtml(trunc(title, 30))}</option>`;
    }).join('');
  }

  function updateHeaderAccent() {
    const accent = SUBJECT_COLORS[state.subjectId] || '#38bdf8';
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-soft', `${accent}26`);
    if (state.subjectId === 'FRENCH') {
      wbLink.style.display = 'none';
    } else {
      wbLink.style.display = '';
      wbLink.href = `../WHITEBOARD/whiteboard.html?subject=${state.subjectId}&ch=${state.chNum}`;
    }
    const sub = SUBJECTS.find(s => s.id === state.subjectId) || SUBJECTS[0];
    document.title = `Devam Mind Map · ${sub.name} Ch ${state.chNum}`;
  }

  function loadChapter(subjectId, chNum, animate = true) {
    state.subjectId = subjectId;
    state.chNum = chNum;
    state.collapsedIds = new Set();
    state.revealedIds = new Set(['root']);
    state.selectedId = null;
    drawer.classList.add('closed');

    const url = new URL(window.location.href);
    url.searchParams.set('subject', subjectId);
    url.searchParams.set('ch', String(chNum));
    window.history.replaceState({}, '', url);

    MAP_DATA = buildChapterMap(subjectId, chNum);
    indexTree(MAP_DATA);
    updateHeaderAccent();
    populateChapterOptions();
    subjectSelect.value = subjectId;
    chapterSelect.value = String(chNum);

    render(false);
    fitToScreen();
    if (animate) render(true);
  }

  // Index nodes
  const nodeIndex = new Map();
  function indexTree(node, depth = 0, parent = null) {
    if (depth === 0) nodeIndex.clear();
    node._depth = depth;
    node._parent = parent;
    nodeIndex.set(node.id, node);
    (node.children || []).forEach(ch => indexTree(ch, depth + 1, node));
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    return el;
  }

  function computeLayout() {
    const nodes = [];
    const edges = [];

    if (state.layout === 'radial') {
      const root = MAP_DATA;
      const rootPos = { node: root, x: 0, y: 0, w: 238, h: 74 };
      nodes.push(rootPos);

      const branchOffsets = [
        { bx: -320, by: -135, side: -1 },
        { bx:  320, by: -135, side:  1 },
        { bx: -320, by:  135, side: -1 },
        { bx:  320, by:  135, side:  1 }
      ];

      (root.children || []).forEach((branch, i) => {
        const cfg = branchOffsets[i % branchOffsets.length];
        const bPos = { node: branch, x: cfg.bx, y: cfg.by, w: 196, h: 58, side: cfg.side };
        nodes.push(bPos);
        edges.push({ from: rootPos, to: bPos, color: branch.color, secondary: false });

        if (!state.collapsedIds.has(branch.id) && branch.children) {
          const count = branch.children.length;
          const gapY = 66;
          const startY = cfg.by - ((count - 1) * gapY) / 2;
          branch.children.forEach((leaf, j) => {
            const lx = cfg.bx + cfg.side * 265;
            const ly = startY + j * gapY;
            const lPos = { node: leaf, x: lx, y: ly, w: 198, h: 50, side: cfg.side };
            nodes.push(lPos);
            edges.push({ from: bPos, to: lPos, color: branch.color, secondary: true });
          });
        }
      });
    } else {
      const root = MAP_DATA;
      const leafGap = 62;
      const branchGap = 36;
      let cursorY = 0;
      const branchEntries = [];

      (root.children || []).forEach(branch => {
        const open = !state.collapsedIds.has(branch.id) && branch.children && branch.children.length;
        if (open) {
          const start = cursorY;
          const leaves = branch.children.map(leaf => {
            const ly = cursorY;
            cursorY += leafGap;
            return { leaf, y: ly };
          });
          const midY = (start + (cursorY - leafGap)) / 2;
          branchEntries.push({ branch, y: midY, leaves });
          cursorY += branchGap;
        } else {
          branchEntries.push({ branch, y: cursorY, leaves: [] });
          cursorY += leafGap + branchGap * 0.6;
        }
      });

      const totalH = Math.max(0, cursorY - branchGap);
      const centerY = totalH / 2;
      const rootPos = { node: root, x: -340, y: 0, w: 238, h: 74, side: 1 };
      nodes.push(rootPos);

      branchEntries.forEach(entry => {
        const by = entry.y - centerY;
        const bPos = { node: entry.branch, x: 0, y: by, w: 198, h: 56, side: 1 };
        nodes.push(bPos);
        edges.push({ from: rootPos, to: bPos, color: entry.branch.color, secondary: false });

        entry.leaves.forEach(item => {
          const ly = item.y - centerY;
          const lPos = { node: item.leaf, x: 306, y: ly, w: 214, h: 48, side: 1 };
          nodes.push(lPos);
          edges.push({ from: bPos, to: lPos, color: entry.branch.color, secondary: true });
        });
      });
    }

    return { nodes, edges };
  }

  function curvePath(from, to) {
    const startX = to.x >= from.x ? from.x + from.w / 2 : from.x - from.w / 2;
    const endX = to.x >= from.x ? to.x - to.w / 2 : to.x + to.w / 2;
    const cpOffset = Math.max(46, Math.abs(endX - startX) * 0.48);
    const cp1x = to.x >= from.x ? startX + cpOffset : startX - cpOffset;
    const cp2x = to.x >= from.x ? endX - cpOffset : endX + cpOffset;
    return `M ${startX} ${from.y} C ${cp1x} ${from.y}, ${cp2x} ${to.y}, ${endX} ${to.y}`;
  }

  function clearDrawTimers() {
    drawTimers.forEach(id => clearTimeout(id));
    drawTimers = [];
    state.isDrawing = false;
    statusEl.classList.add('hidden');
  }

  function schedule(ms, fn) {
    const id = setTimeout(fn, ms);
    drawTimers.push(id);
  }

  function revealInstant() {
    clearDrawTimers();
    world.querySelectorAll('.mm-node').forEach(el => {
      el.classList.remove('anim-hidden');
      el.classList.add('anim-visible');
    });
    world.querySelectorAll('.mm-edge').forEach(el => {
      el.classList.remove('anim-hidden', 'anim-drawing');
      el.style.strokeDasharray = '';
      el.style.strokeDashoffset = '';
    });
  }

  function playDrawAnimation(edgeEls, nodeEls) {
    clearDrawTimers();
    if (reducedMotion) {
      revealInstant();
      return;
    }

    const mult = 1 / state.speed;
    const edgeDur = Math.round(1350 * mult);
    const nodeDur = Math.round(820 * mult);
    const rootDur = Math.round(1150 * mult);
    const gap = Math.round(420 * mult);
    const branchPause = Math.round(780 * mult);

    document.documentElement.style.setProperty('--edge-dur', `${edgeDur}ms`);
    document.documentElement.style.setProperty('--node-dur', `${nodeDur}ms`);

    nodeEls.forEach(el => {
      el.classList.remove('anim-visible');
      el.classList.add('anim-hidden');
    });
    edgeEls.forEach(el => {
      const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 320;
      el.dataset.len = String(len);
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.classList.remove('anim-drawing');
      el.classList.add('anim-hidden');
    });

    state.isDrawing = true;
    statusEl.classList.remove('hidden');

    let t = 120;
    const rootEl = nodeEls.get('root');
    if (rootEl) {
      statusDot.style.background = MAP_DATA.color;
      statusDot.style.boxShadow = `0 0 10px ${MAP_DATA.color}`;
      statusText.textContent = `Center: ${MAP_DATA.label}`;
      schedule(t, () => {
        rootEl.classList.remove('anim-hidden');
        rootEl.classList.add('anim-visible');
      });
      t += rootDur + gap;
    }

    (MAP_DATA.children || []).forEach((branch, bi) => {
      const bEdge = edgeEls.get(`root->${branch.id}`);
      const bNode = nodeEls.get(branch.id);

      schedule(t, () => {
        statusDot.style.background = branch.color;
        statusDot.style.boxShadow = `0 0 10px ${branch.color}`;
        statusText.textContent = `${bi + 1}/${MAP_DATA.children.length} · ${branch.label}`;
        if (bEdge) {
          bEdge.classList.remove('anim-hidden');
          void bEdge.getBoundingClientRect();
          bEdge.classList.add('anim-drawing');
          bEdge.style.strokeDashoffset = '0';
        }
      });
      t += Math.round(edgeDur * 0.92);

      if (bNode) {
        schedule(t, () => {
          bNode.classList.remove('anim-hidden');
          bNode.classList.add('anim-visible');
        });
        t += Math.round(nodeDur * 0.9) + Math.round(gap * 0.8);
      }

      if (!state.collapsedIds.has(branch.id) && branch.children) {
        branch.children.forEach(leaf => {
          const lEdge = edgeEls.get(`${branch.id}->${leaf.id}`);
          const lNode = nodeEls.get(leaf.id);

          schedule(t, () => {
            if (lEdge) {
              lEdge.classList.remove('anim-hidden');
              void lEdge.getBoundingClientRect();
              lEdge.classList.add('anim-drawing');
              lEdge.style.strokeDashoffset = '0';
            }
          });
          t += Math.round(edgeDur * 0.78);

          if (lNode) {
            schedule(t, () => {
              lNode.classList.remove('anim-hidden');
              lNode.classList.add('anim-visible');
            });
            t += Math.round(nodeDur * 0.75) + Math.round(gap * 0.7);
          }
        });
      }

      t += branchPause;
    });

    schedule(t + 120, revealInstant);
  }

  function render(animate = false) {
    world.innerHTML = '';
    const { nodes, edges } = computeLayout();
    const edgeEls = new Map();
    const nodeEls = new Map();

    edges.forEach(e => {
      const path = svgEl('path', {
        d: curvePath(e.from, e.to),
        class: `mm-edge ${e.secondary ? 'secondary' : ''}`,
        stroke: e.color
      });
      world.appendChild(path);
      edgeEls.set(`${e.from.node.id}->${e.to.node.id}`, path);
    });

    nodes.forEach(p => {
      const n = p.node;
      const isRoot = n._depth === 0;
      const isBranch = n._depth === 1;
      const isSelected = state.selectedId === n.id;
      const isMasked = state.recallMode && n._depth === 2 && !state.revealedIds.has(n.id);

      const g = svgEl('g', {
        class: `mm-node ${isSelected ? 'selected' : ''} ${isMasked ? 'masked' : ''}`,
        transform: `translate(${p.x}, ${p.y})`
      });

      const fill = isRoot ? '#0c243c' : isBranch ? '#111b30' : '#0d1526';
      const rect = svgEl('rect', {
        class: 'mm-node-rect',
        x: -p.w / 2,
        y: -p.h / 2,
        width: p.w,
        height: p.h,
        rx: isRoot ? 20 : 14,
        fill,
        stroke: isMasked ? 'rgba(251, 191, 36, 0.55)' : n.color,
        'stroke-width': isRoot ? 2.8 : isBranch ? 2.0 : 1.5,
        'stroke-dasharray': isMasked ? '5 4' : 'none'
      });
      g.appendChild(rect);

      if (!isRoot) {
        g.appendChild(svgEl('circle', {
          cx: -p.w / 2 + 14, cy: 0, r: isBranch ? 5 : 4,
          fill: isMasked ? '#fbbf24' : n.color
        }));
      }

      const title = svgEl('text', {
        class: 'mm-node-title',
        x: isRoot ? 0 : -p.w / 2 + 26,
        y: n.sub ? -6 : 1,
        'text-anchor': isRoot ? 'middle' : 'start',
        'dominant-baseline': 'central',
        'font-size': isRoot ? 15.5 : isBranch ? 13.5 : 12.2
      });
      title.textContent = isMasked ? 'Tap to recall ?' : n.label;
      g.appendChild(title);

      if (n.sub) {
        const sub = svgEl('text', {
          class: 'mm-node-sub',
          x: isRoot ? 0 : -p.w / 2 + 26,
          y: isRoot ? 15 : 12,
          'text-anchor': isRoot ? 'middle' : 'start',
          'dominant-baseline': 'central',
          'font-size': isRoot ? 11.2 : 10.6
        });
        sub.textContent = isMasked ? n.badge : n.sub;
        g.appendChild(sub);
      }

      g.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (isMasked) state.revealedIds.add(n.id);
        state.selectedId = n.id;
        openDrawer(n);
        render(false);
      });

      if (isBranch && n.children && n.children.length) {
        const collapsed = state.collapsedIds.has(n.id);
        const bx = p.side >= 0 ? p.w / 2 : -p.w / 2;
        const badge = svgEl('g', {
          class: 'mm-toggle-badge',
          transform: `translate(${bx}, 0)`
        });
        badge.appendChild(svgEl('circle', {
          r: 11, fill: n.color, stroke: '#070b14', 'stroke-width': 2
        }));
        const sym = svgEl('text', { y: 0.5 });
        sym.textContent = collapsed ? '+' : '−';
        badge.appendChild(sym);

        badge.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (state.collapsedIds.has(n.id)) state.collapsedIds.delete(n.id);
          else state.collapsedIds.add(n.id);
          render(false);
        });
        g.appendChild(badge);
      }

      world.appendChild(g);
      nodeEls.set(n.id, g);
    });

    applyTransform();
    if (animate) playDrawAnimation(edgeEls, nodeEls);
  }

  function applyTransform() {
    const rect = viewport.getBoundingClientRect();
    const cx = rect.width / 2 + state.tx;
    const cy = (rect.height - 62) / 2 + state.ty;
    world.setAttribute('transform', `translate(${cx}, ${cy}) scale(${state.scale})`);
    zoomPct.textContent = `${Math.round(state.scale * 100)}%`;
  }

  function fitToScreen() {
    const rect = viewport.getBoundingClientRect();
    let bbox;
    try { bbox = world.getBBox(); } catch (_) { bbox = null; }
    if (!bbox || bbox.width === 0 || bbox.height === 0) return;

    const drawerOpen = !drawer.classList.contains('closed') && rect.width > 820;
    const padLeft = 36;
    const padRight = drawerOpen ? 386 : 36;
    const padTop = 24;
    const padBottom = 86;

    const svgH = Math.max(240, rect.height - 62);
    const availW = Math.max(260, rect.width - padLeft - padRight);
    const availH = Math.max(200, svgH - padTop - padBottom);

    const scale = Math.max(0.35, Math.min(1.06, Math.min(availW / bbox.width, availH / bbox.height)));
    state.scale = scale;

    const targetCx = padLeft + availW / 2;
    const targetCy = padTop + availH / 2;
    const defaultCx = rect.width / 2;
    const defaultCy = svgH / 2;

    state.tx = targetCx - defaultCx - (bbox.x + bbox.width / 2) * scale;
    state.ty = targetCy - defaultCy - (bbox.y + bbox.height / 2) * scale;
    applyTransform();
  }

  function openDrawer(node) {
    const wasClosed = drawer.classList.contains('closed');
    drawer.classList.remove('closed');
    const bgTint = `${node.color}26`;
    let html = `
      <div class="mm-drawer-head">
        <div>
          <span class="mm-badge" style="background:${bgTint};color:${node.color};border:1px solid ${node.color}66;">${escapeHtml(node.badge || 'Node')}</span>
          <h2 class="mm-drawer-title">${escapeHtml(node.label)}</h2>
        </div>
        <button class="mm-close" id="closeDrawerBtn" aria-label="Close detail card">×</button>
      </div>
    `;

    if (node.detail) {
      if (node.detail.formula) {
        html += `<div class="mm-formula-box">${escapeHtml(node.detail.formula)}</div>`;
      }
      if (node.detail.text) {
        html += `<div><div class="mm-section-label">Key Idea</div><p class="mm-body">${escapeHtml(node.detail.text)}</p></div>`;
      }
      if (node.detail.example) {
        html += `<div><div class="mm-section-label">Example</div><div class="mm-example-box">${escapeHtml(node.detail.example)}</div></div>`;
      }
    }

    if (node.link && node.link.href) {
      html += `
        <div class="mm-drawer-links" style="grid-template-columns:1fr;">
          <a href="${node.link.href}" ${node.link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(node.link.label)}</a>
        </div>
      `;
    }

    if (node.quiz) {
      html += `
        <div>
          <div class="mm-section-label">Quick Check</div>
          <p class="mm-body" style="margin-bottom:10px;font-weight:600;">${escapeHtml(node.quiz.question)}</p>
          <div class="mm-quiz-box" id="quizOpts">
            ${node.quiz.options.map((opt, idx) => `<button class="mm-quiz-opt" data-idx="${idx}">${escapeHtml(opt)}</button>`).join('')}
          </div>
          <div id="quizFeedback" style="margin-top:10px;"></div>
        </div>
      `;
    }

    if (state.subjectId !== 'FRENCH') {
      html += `
        <div class="mm-drawer-actions">
          <a class="mm-btn accent" style="flex:1;justify-content:center;" href="../WHITEBOARD/whiteboard.html?subject=${state.subjectId}&ch=${state.chNum}">🪜 Practice on Whiteboard</a>
        </div>
      `;
    }

    drawerBody.innerHTML = html;

    document.getElementById('closeDrawerBtn').addEventListener('click', () => {
      drawer.classList.add('closed');
      state.selectedId = null;
      render(false);
      fitToScreen();
    });

    if (node.quiz) {
      const opts = drawerBody.querySelectorAll('.mm-quiz-opt');
      const fb = document.getElementById('quizFeedback');
      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          opts.forEach((b, i) => {
            b.classList.remove('correct', 'wrong');
            if (i === node.quiz.correct) b.classList.add('correct');
            else if (i === idx) b.classList.add('wrong');
          });
          fb.innerHTML = `<div class="mm-answer-note">${idx === node.quiz.correct ? '✓ Spot on! ' : 'Almost — '}${escapeHtml(node.quiz.why)}</div>`;
        });
      });
    }

    if (wasClosed) fitToScreen();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // Panning
  let dragging = false, startX = 0, startY = 0, originTx = 0, originTy = 0;
  viewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.mm-node, .mm-toggle-badge')) return;
    dragging = true;
    viewport.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    originTx = state.tx;
    originTy = state.ty;
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    state.tx = originTx + (e.clientX - startX);
    state.ty = originTy + (e.clientY - startY);
    applyTransform();
  });
  function endDrag() { dragging = false; viewport.classList.remove('dragging'); }
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  // Wheel zoom
  viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1.1 : 0.91;
    state.scale = Math.max(0.35, Math.min(2.2, state.scale * delta));
    applyTransform();
  }, { passive: false });

  // Controls
  subjectSelect.addEventListener('change', (e) => {
    const newSub = e.target.value;
    loadChapter(newSub, newSub === 'MATH' ? 6 : 1, true);
  });
  chapterSelect.addEventListener('change', (e) => {
    loadChapter(state.subjectId, Number(e.target.value), true);
  });

  document.getElementById('btnSkipDraw').addEventListener('click', revealInstant);
  document.getElementById('btnReplay').addEventListener('click', () => {
    fitToScreen();
    render(true);
  });

  const speeds = [0.5, 1, 1.5, 2];
  document.getElementById('btnSpeed').addEventListener('click', (e) => {
    const idx = (speeds.indexOf(state.speed) + 1) % speeds.length;
    state.speed = speeds[idx];
    e.currentTarget.textContent = `${state.speed}×`;
    render(true);
  });

  document.getElementById('btnRadial').addEventListener('click', () => {
    state.layout = 'radial';
    document.getElementById('btnRadial').classList.add('active');
    document.getElementById('btnTree').classList.remove('active');
    render(false);
    fitToScreen();
    render(true);
  });
  document.getElementById('btnTree').addEventListener('click', () => {
    state.layout = 'tree';
    document.getElementById('btnTree').classList.add('active');
    document.getElementById('btnRadial').classList.remove('active');
    render(false);
    fitToScreen();
    render(true);
  });

  document.getElementById('btnRecall').addEventListener('click', (e) => {
    state.recallMode = !state.recallMode;
    e.currentTarget.classList.toggle('active', state.recallMode);
    if (state.recallMode) {
      state.revealedIds = new Set(['root']);
      e.currentTarget.textContent = '👁 Reveal';
    } else {
      e.currentTarget.textContent = '🧠 Recall';
    }
    render(false);
  });

  document.getElementById('zoomIn').addEventListener('click', () => {
    state.scale = Math.min(2.2, state.scale * 1.16);
    applyTransform();
  });
  document.getElementById('zoomOut').addEventListener('click', () => {
    state.scale = Math.max(0.35, state.scale * 0.86);
    applyTransform();
  });
  document.getElementById('zoomFit').addEventListener('click', fitToScreen);

  window.addEventListener('resize', fitToScreen);

  // Desktop keyboard shortcuts: Left/Right switch chapters, Esc closes drawer
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const sub = SUBJECTS.find(s => s.id === state.subjectId) || SUBJECTS[0];
    if (e.key === 'ArrowRight' && state.chNum < sub.count) {
      loadChapter(state.subjectId, state.chNum + 1, true);
    } else if (e.key === 'ArrowLeft' && state.chNum > 1) {
      loadChapter(state.subjectId, state.chNum - 1, true);
    } else if (e.key === 'Escape') {
      drawer.classList.add('closed');
      state.selectedId = null;
      render(false);
      fitToScreen();
    }
  });

  svg.addEventListener('click', (e) => {
    if (e.target === svg) {
      drawer.classList.add('closed');
      state.selectedId = null;
      render(false);
      fitToScreen();
    }
  });

  // Boot
  populateSelectors();
  loadChapter(state.subjectId, state.chNum, true);
})();
