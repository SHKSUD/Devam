(() => {
  'use strict';

  const CLASS_DATA_6 = (typeof CLASS_DATA !== 'undefined' && CLASS_DATA['6']) || {};
  const BASE_SUBJECTS = CLASS_DATA_6.subjects || [];
  const EXTRA_LANG_PACKS = CLASS_DATA_6.languagePacks ? Object.values(CLASS_DATA_6.languagePacks) : [];
  const SUBJECTS = BASE_SUBJECTS.concat(
    EXTRA_LANG_PACKS.filter(p => !BASE_SUBJECTS.some(s => s.id === p.id))
  );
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
    FRENCH: '#2dd4bf',
    JAPANESE: '#e11d48'
  };

  // Handcrafted flagship showcase map for Math Ch 6
  const FLAGSHIP_MATH_6 = {
    id: 'root',
    label: 'Perimeter & Area',
    sub: 'Math · Ch 6',
    badge: 'Math · Ch 6',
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
        sub: '',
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
        sub: '',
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
        sub: '12 m × 8 m',
        badge: 'Example',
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
        label: 'Quick Quiz',
        sub: '',
        badge: 'Quiz',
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

  // Handcrafted flagship Water Cycle for Science Ch 8 (Cycle layout showcase)
  const FLAGSHIP_WATER_CYCLE = {
    id: 'root',
    label: 'Water Cycle',
    sub: 'Science · Ch 8',
    badge: 'Science · Ch 8',
    color: '#38bdf8',
    detail: {
      text: 'Water continuously changes state between liquid, vapour, and ice as it moves from Earth to the sky and back again.',
      formula: 'Evaporation → Condensation → Precipitation → Collection',
      example: 'Powered by the Sun and gravity — the same water has cycled on Earth for billions of years.'
    },
    cycleSteps: [
      {
        id: 'wc_1', label: 'Evaporation', sub: 'Liquid → Vapour', badge: 'Stage 1', color: '#38bdf8',
        caption: 'Sun warms oceans, lakes & rivers — water turns into vapour and rises.',
        detail: { text: 'Solar heat gives surface water molecules enough energy to escape into the air as invisible water vapour.', formula: 'Liquid Water + Heat → Water Vapour', example: 'Wet clothes drying in the sun and puddles vanishing after rain.' }
      },
      {
        id: 'wc_2', label: 'Transpiration', sub: 'Leaves → Air', badge: 'Stage 2', color: '#34d399',
        caption: 'Plants release invisible water vapour through tiny leaf pores (stomata).',
        detail: { text: 'Forests act like giant water pumps, pulling water from soil through roots and releasing vapour from leaves.', example: 'That is why shaded forests often feel cooler and more humid.' }
      },
      {
        id: 'wc_3', label: 'Condensation', sub: 'Vapour → Clouds', badge: 'Stage 3', color: '#a78bfa',
        caption: 'High in the cool sky, vapour turns back into tiny droplets forming clouds.',
        detail: { text: 'As warm moist air rises, it cools. Vapour condenses around dust particles to form millions of tiny water droplets.', formula: 'Water Vapour − Heat → Liquid Droplets', example: 'Water droplets forming outside a cold steel glass on a warm day.' }
      },
      {
        id: 'wc_4', label: 'Precipitation', sub: 'Rain · Snow · Hail', badge: 'Stage 4', color: '#fbbf24',
        caption: 'Cloud droplets join, grow heavy, and gravity pulls them back as rain or snow.',
        detail: { text: 'When droplets become too heavy to stay suspended in air, they fall down depending on temperature as rain, snow, sleet, or hail.', example: 'Monsoon rain refills farms, wells, and rivers across India.' }
      },
      {
        id: 'wc_5', label: 'Collection', sub: 'Flows back to sea', badge: 'Stage 5', color: '#fb923c',
        caption: 'Rainwater flows into rivers, soil & oceans — then the cycle begins again.',
        detail: { text: 'Some water seeps underground as groundwater; the rest flows as runoff through streams and rivers back to oceans.', example: 'Lakes, aquifers, and oceans store water until the Sun warms it again.' }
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
      label: `Q${idx + 1}: ${trunc(q.q, 22)}`,
      sub: '',
      badge: `Quiz · Q${idx + 1}`,
      color: '#fbbf24',
      quiz: {
        question: q.q,
        options: q.options || [],
        correct: Number(q.correct || 0),
        why: q.why || ''
      }
    }));

    const children = [];
    if (conceptNodes.length) {
      children.push({
        id: 'b_concepts',
        label: 'Key Concepts',
        sub: '',
        badge: 'Concepts',
        color: accent,
        detail: { text: conceptsList[0].idea || '', example: conceptsList[0].explain || '' },
        children: conceptNodes
      });
    }
    if (ruleNodes.length) {
      children.push({
        id: 'b_rules',
        label: sub.id === 'HINDI' || sub.id === 'SANSKRIT' ? 'व्याकरण / सूत्र' : 'Rules',
        sub: '',
        badge: 'Rules',
        color: '#a78bfa',
        detail: { text: `${sub.name} quick-reference rules.` },
        children: ruleNodes
      });
    }
    if (quizNodes.length) {
      children.push({
        id: 'b_quiz',
        label: 'Quick Quiz',
        sub: '',
        badge: 'Quiz',
        color: '#fbbf24',
        detail: { text: 'Test recall directly in this panel.' },
        children: quizNodes
      });
    }

    return {
      id: 'root',
      label: trunc(chTitle, 24),
      sub: `${sub.name} · Ch ${chNum}`,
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
  const subParam = params.get('subject') || params.get('sub');
  const initialSub = SUBJECTS.some(s => s.id === subParam) ? subParam : 'MATH';
  const initialSubObj = SUBJECTS.find(s => s.id === initialSub) || SUBJECTS[0];
  const parsedCh = parseInt(params.get('ch'), 10);
  const initialCh = !isNaN(parsedCh) && parsedCh >= 1 && parsedCh <= initialSubObj.count
    ? parsedCh
    : (initialSub === 'MATH' ? 6 : initialSub === 'SCIENCE' ? 8 : 1);
  const rawLayout = (params.get('layout') || '').toLowerCase();
  const initialLayout = ['radial', 'tree', 'cycle'].includes(rawLayout) ? rawLayout : 'radial';

  const state = {
    subjectId: initialSub,
    chNum: initialCh,
    layout: initialLayout, // 'radial' | 'tree' | 'cycle'
    recallMode: false,
    revealedIds: new Set(['root']),
    collapsedIds: new Set(),
    selectedId: null,
    scale: 1,
    tx: 0,
    ty: 0,
    speed: 1,
    isDrawing: false,
    cyclePaused: false
  };

  const cycleCaption = document.getElementById('cycleCaption');
  const cycleDot = document.getElementById('cycleDot');
  const cycleStepEl = document.getElementById('cycleStep');
  const cycleTextEl = document.getElementById('cycleText');
  const btnCyclePause = document.getElementById('btnCyclePause');
  const btnCycleSkip = document.getElementById('btnCycleSkip');
  let cycleTimer = null;
  let cycleCtx = null;

  let MAP_DATA = buildChapterMap(state.subjectId, state.chNum);
  let drawTimers = [];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const statusEl = document.createElement('div');
  statusEl.className = 'mm-draw-status hidden';
  statusEl.innerHTML = `<span class="mm-draw-dot"></span><span id="drawStatusText"></span><button class="mm-skip-btn" id="btnSkipDraw" type="button">Skip</button>`;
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
      return `<option value="${ch}" ${ch === state.chNum ? 'selected' : ''}>${String(ch).padStart(2, '0')} · ${escapeHtml(trunc(title, 24))}</option>`;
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

    if (state.layout === 'hanger') {
      const root = MAP_DATA;
      const branches = root.children || [];
      const bCount = Math.max(1, branches.length);
      const colW = 248;
      const totalW = (bCount - 1) * colW;
      const rootPos = { node: root, x: 0, y: -230, w: 268, h: 78, isHanger: true };
      nodes.push(rootPos);

      branches.forEach((branch, i) => {
        const bx = -totalW / 2 + i * colW;
        const by = -62;
        const bPos = { node: branch, x: bx, y: by, w: 214, h: 60, isHanger: true };
        nodes.push(bPos);
        edges.push({ from: rootPos, to: bPos, color: branch.color, secondary: false, hanger: true });

        if (!state.collapsedIds.has(branch.id) && branch.children) {
          branch.children.forEach((leaf, j) => {
            const ly = 56 + j * 70;
            const lPos = { node: leaf, x: bx, y: ly, w: 204, h: 52, isHanger: true };
            nodes.push(lPos);
            edges.push({ from: bPos, to: lPos, color: branch.color, secondary: true, hanger: true });
          });
        }
      });
    } else if (state.layout === 'radial') {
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

  function getCycleSteps() {
    if (state.subjectId === 'SCIENCE' && state.chNum === 8) {
      return { root: FLAGSHIP_WATER_CYCLE, steps: FLAGSHIP_WATER_CYCLE.cycleSteps };
    }
    const palette = ['#38bdf8', '#34d399', '#a78bfa', '#fbbf24', '#fb923c', '#f472b6'];
    const raw = [];
    (MAP_DATA.children || []).forEach(b => {
      if (b.id === 'b_study') return;
      (b.children || []).forEach(l => raw.push(l));
    });
    const picked = (raw.length ? raw : (MAP_DATA.children || [])).slice(0, 6);
    const steps = picked.map((item, i) => ({
      ...item,
      id: `cy_${i}`,
      badge: `Step ${i + 1}`,
      color: palette[i % palette.length],
      caption: (item.detail && (item.detail.formula || item.detail.text)) || (item.quiz && item.quiz.question) || item.label
    }));
    return { root: MAP_DATA, steps };
  }

  function clearDrawTimers() {
    drawTimers.forEach(id => clearTimeout(id));
    drawTimers = [];
    if (cycleTimer) { clearTimeout(cycleTimer); cycleTimer = null; }
    cycleCtx = null;
    state.isDrawing = false;
    state.cyclePaused = false;
    btnCyclePause.textContent = '❚❚';
    statusEl.classList.add('hidden');
    cycleCaption.classList.add('hidden');
    world.querySelectorAll('.cycle-active').forEach(el => el.classList.remove('cycle-active'));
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
    world.querySelectorAll('.mm-edge, .mm-cycle-arc').forEach(el => {
      el.classList.remove('anim-hidden', 'anim-drawing');
      el.style.strokeDasharray = '';
      el.style.strokeDashoffset = '';
    });
    world.querySelectorAll('.mm-cycle-arrow').forEach(el => {
      el.classList.remove('anim-hidden');
    });
    const ringFg = world.querySelector('.mm-cycle-ring-fg');
    if (ringFg) ringFg.style.strokeDashoffset = '0';
  }

  function renderCycle(animate = false) {
    world.innerHTML = '';
    const { root, steps } = getCycleSteps();
    const n = steps.length;
    if (!n) return;

    const R = 250; // Orbit radius for stage cards
    const hubR = 76;
    const ringR = 88;
    const ringCirc = 2 * Math.PI * ringR;
    const cardW = 192;
    const cardH = 62;

    // 1. Center hub with progress ring
    const hub = svgEl('g', { class: 'mm-node' });
    hub.appendChild(svgEl('circle', {
      r: hubR, fill: '#0c243c', stroke: root.color, 'stroke-width': 2.5,
      class: 'mm-node-rect'
    }));
    hub.appendChild(svgEl('circle', { r: ringR, class: 'mm-cycle-ring-bg' }));
    const ringFg = svgEl('circle', {
      r: ringR,
      class: 'mm-cycle-ring-fg',
      stroke: root.color,
      'stroke-dasharray': `${ringCirc}`,
      'stroke-dashoffset': animate ? `${ringCirc}` : '0',
      transform: 'rotate(-90)'
    });
    hub.appendChild(ringFg);

    const hubTitle = svgEl('text', {
      class: 'mm-node-title', x: 0, y: -7, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 15
    });
    hubTitle.textContent = trunc(root.label, 18);
    hub.appendChild(hubTitle);
    const hubSub = svgEl('text', {
      class: 'mm-node-sub', x: 0, y: 14, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 11
    });
    hubSub.textContent = root.sub;
    hub.appendChild(hubSub);
    hub.addEventListener('click', (ev) => {
      ev.stopPropagation();
      state.selectedId = root.id;
      openDrawer(root);
    });

    // 2. Curved clockwise arcs + directional arrowheads between stages
    const arcEls = [];
    const arrowEls = [];
    const stepNodes = [];
    const angles = steps.map((_, i) => -Math.PI / 2 + (2 * Math.PI * i) / n);

    // Helper: angular half-width of a rectangle centered at angle a on radius R
    function rectTrim(angle) {
      const hw = cardW / 2 + 12;
      const hh = cardH / 2 + 12;
      const tangentX = Math.abs(-Math.sin(angle));
      const tangentY = Math.abs(Math.cos(angle));
      const chord = Math.min(
        tangentX > 0.01 ? hw / tangentX : 999,
        tangentY > 0.01 ? hh / tangentY : 999
      );
      return Math.min(0.46, Math.max(0.20, chord / R));
    }

    for (let i = 0; i < n; i++) {
      const a0 = angles[i];
      const a1 = i === n - 1 ? angles[0] + 2 * Math.PI : angles[i + 1];
      const sA = a0 + rectTrim(a0);
      const eA = a1 - rectTrim(a1);
      const x1 = R * Math.cos(sA), y1 = R * Math.sin(sA);
      const x2 = R * Math.cos(eA), y2 = R * Math.sin(eA);
      const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      const arc = svgEl('path', { d, class: 'mm-cycle-arc', stroke: steps[i].color });
      world.appendChild(arc);
      arcEls.push(arc);

      // Arrowhead oriented along tangent at end of arc
      const tx = -Math.sin(eA), ty = Math.cos(eA);
      const nx = Math.cos(eA), ny = Math.sin(eA);
      const al = 11, aw = 6.5;
      const pts = [
        `${x2.toFixed(1)},${y2.toFixed(1)}`,
        `${(x2 - tx * al + nx * aw).toFixed(1)},${(y2 - ty * al + ny * aw).toFixed(1)}`,
        `${(x2 - tx * al - nx * aw).toFixed(1)},${(y2 - ty * al - ny * aw).toFixed(1)}`
      ].join(' ');
      const arrow = svgEl('polygon', { points: pts, fill: steps[i].color, class: 'mm-cycle-arrow' });
      world.appendChild(arrow);
      arrowEls.push(arrow);
    }

    // 3. Stage cards sitting cleanly around the circle
    steps.forEach((step, i) => {
      const cx = R * Math.cos(angles[i]);
      const cy = R * Math.sin(angles[i]);
      const isMasked = state.recallMode && !state.revealedIds.has(step.id);
      const isSelected = state.selectedId === step.id;

      const g = svgEl('g', {
        class: `mm-node ${isSelected ? 'selected' : ''} ${isMasked ? 'masked' : ''}`,
        transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`
      });
      g.style.setProperty('--active-glow', `${step.color}88`);

      g.appendChild(svgEl('rect', {
        class: 'mm-node-rect',
        x: -cardW / 2, y: -cardH / 2, width: cardW, height: cardH, rx: 16,
        fill: '#0d1526',
        stroke: isMasked ? 'rgba(251, 191, 36, 0.55)' : step.color,
        'stroke-width': 2.2,
        'stroke-dasharray': isMasked ? '5 4' : 'none'
      }));

      // Number badge pill on top-left corner
      if (!isMasked) {
        g.appendChild(svgEl('circle', {
          cx: -cardW / 2 + 18, cy: 0, r: 12,
          fill: step.color
        }));
        const numTxt = svgEl('text', {
          x: -cardW / 2 + 18, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          fill: '#070b14', 'font-size': 12, 'font-weight': 800
        });
        numTxt.textContent = String(i + 1);
        g.appendChild(numTxt);
      }

      const title = svgEl('text', {
        class: 'mm-node-title',
        x: isMasked ? 0 : -cardW / 2 + 38,
        y: (!isMasked && step.sub) ? -7 : 1,
        'text-anchor': isMasked ? 'middle' : 'start',
        'dominant-baseline': 'central',
        'font-size': isMasked ? 16 : 13.5
      });
      title.textContent = isMasked ? '?' : trunc(step.label, 19);
      g.appendChild(title);

      if (!isMasked && step.sub) {
        const sub = svgEl('text', {
          class: 'mm-node-sub',
          x: -cardW / 2 + 38, y: 12, 'text-anchor': 'start', 'dominant-baseline': 'central', 'font-size': 11
        });
        sub.textContent = trunc(step.sub, 22);
        g.appendChild(sub);
      }

      g.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (isMasked) state.revealedIds.add(step.id);
        state.selectedId = step.id;
        openDrawer(step);
        render(false);
      });

      world.appendChild(g);
      stepNodes.push(g);
    });

    world.appendChild(hub);
    applyTransform();

    if (animate) {
      playCycleStory({ steps, hub, ringFg, ringCirc, arcEls, arrowEls, stepNodes });
    }
  }

  // Smooth ~30-second live animated cycle walkthrough (like an explainer, interactive!)
  function playCycleStory(ctx) {
    clearDrawTimers();
    if (reducedMotion) { revealInstant(); return; }

    const { steps, hub, ringFg, ringCirc, arcEls, arrowEls, stepNodes } = ctx;
    const totalMs = Math.round(30000 / state.speed); // ~30s total at 1×
    const perStepMs = Math.max(1800, Math.round(totalMs / steps.length));
    const arcDur = Math.round(perStepMs * 0.38);
    const nodeDur = Math.round(perStepMs * 0.22);

    document.documentElement.style.setProperty('--edge-dur', `${arcDur}ms`);
    document.documentElement.style.setProperty('--node-dur', `${nodeDur}ms`);
    document.documentElement.style.setProperty('--cycle-step-dur', `${perStepMs}ms`);

    // Hide stages & arcs initially
    stepNodes.forEach(el => { el.classList.add('anim-hidden'); el.classList.remove('anim-visible', 'cycle-active'); });
    arrowEls.forEach(el => el.classList.add('anim-hidden'));
    arcEls.forEach(el => {
      const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 180;
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.classList.add('anim-hidden');
      el.classList.remove('anim-drawing');
    });

    state.isDrawing = true;
    state.cyclePaused = false;
    btnCyclePause.textContent = '❚❚';
    cycleCaption.classList.remove('hidden');

    cycleCtx = { ...ctx, idx: 0, perStepMs, arcDur, ringCirc, totalSteps: steps.length };
    runCycleStep();
  }

  function runCycleStep() {
    if (!cycleCtx || state.cyclePaused) return;
    const { steps, ringFg, ringCirc, arcEls, arrowEls, stepNodes, idx, perStepMs, arcDur, totalSteps } = cycleCtx;

    // Clear previous active spotlight
    stepNodes.forEach(el => el.classList.remove('cycle-active'));

    if (idx >= totalSteps) {
      // Final return arc completes the loop!
      const lastArc = arcEls[totalSteps - 1];
      const lastArrow = arrowEls[totalSteps - 1];
      if (lastArc) {
        lastArc.classList.remove('anim-hidden');
        void lastArc.getBoundingClientRect();
        lastArc.classList.add('anim-drawing');
        lastArc.style.strokeDashoffset = '0';
      }
      cycleTextEl.textContent = 'Loop complete — repeats continuously.';
      cycleStepEl.textContent = `${totalSteps} / ${totalSteps}`;
      cycleTimer = setTimeout(() => {
        if (lastArrow) lastArrow.classList.remove('anim-hidden');
        ringFg.style.strokeDashoffset = '0';
        cycleTimer = setTimeout(() => revealInstant(), 1600);
      }, arcDur);
      return;
    }

    const step = steps[idx];
    const isMasked = state.recallMode && !state.revealedIds.has(step.id);

    // Update calm caption & center progress ring
    cycleDot.style.background = step.color;
    cycleDot.style.boxShadow = `0 0 10px ${step.color}`;
    cycleStepEl.textContent = `${idx + 1} / ${totalSteps}`;
    cycleTextEl.textContent = isMasked ? '?' : (step.caption || step.label);

    const progress = (idx + 1) / totalSteps;
    ringFg.style.strokeDashoffset = `${ringCirc * (1 - progress)}`;

    // Draw incoming arc from previous stage before blooming this stage
    if (idx > 0) {
      const prevArc = arcEls[idx - 1];
      const prevArrow = arrowEls[idx - 1];
      if (prevArc) {
        prevArc.classList.remove('anim-hidden');
        void prevArc.getBoundingClientRect();
        prevArc.classList.add('anim-drawing');
        prevArc.style.strokeDashoffset = '0';
      }
      const arrowTid = setTimeout(() => { if (prevArrow) prevArrow.classList.remove('anim-hidden'); }, Math.round(arcDur * 0.85));
      drawTimers.push(arrowTid);
    }

    // Bloom active stage smoothly
    const nodeDelay = idx === 0 ? 120 : Math.round(arcDur * 0.9);
    const nodeEl = stepNodes[idx];
    const nodeTid = setTimeout(() => {
      if (!cycleCtx) return;
      nodeEl.classList.remove('anim-hidden');
      nodeEl.classList.add('anim-visible', 'cycle-active');
    }, nodeDelay);
    drawTimers.push(nodeTid);

    cycleCtx.idx = idx + 1;
    cycleTimer = setTimeout(runCycleStep, perStepMs);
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
      statusText.textContent = MAP_DATA.label;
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
        statusText.textContent = branch.label;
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
    if (state.layout === 'cycle') {
      renderCycle(animate);
      return;
    }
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

      if (!isRoot && !isBranch) {
        g.appendChild(svgEl('circle', {
          cx: -p.w / 2 + 14, cy: 0, r: 4,
          fill: isMasked ? '#fbbf24' : n.color
        }));
      }

      const hasSub = !isMasked && Boolean(n.sub);
      const title = svgEl('text', {
        class: 'mm-node-title',
        x: (isRoot || isMasked) ? 0 : isBranch ? -p.w / 2 + 20 : -p.w / 2 + 26,
        y: hasSub ? -6 : 1,
        'text-anchor': (isRoot || isMasked) ? 'middle' : 'start',
        'dominant-baseline': 'central',
        'font-size': isRoot ? 15.5 : isMasked ? 16 : isBranch ? 13.5 : 12.2
      });
      title.textContent = isMasked ? '?' : n.label;
      g.appendChild(title);

      if (hasSub) {
        const sub = svgEl('text', {
          class: 'mm-node-sub',
          x: isRoot ? 0 : isBranch ? -p.w / 2 + 20 : -p.w / 2 + 26,
          y: isRoot ? 15 : 12,
          'text-anchor': isRoot ? 'middle' : 'start',
          'dominant-baseline': 'central',
          'font-size': isRoot ? 11.2 : 10.6
        });
        sub.textContent = n.sub;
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
    const drawerWidth = drawerOpen ? Math.max(350, drawer.getBoundingClientRect().width || 350) : 0;
    const padLeft = 28;
    const padRight = drawerOpen ? drawerWidth + 32 : 28;
    const padTop = 20;
    const padBottom = 60;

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

  function getMindmapVisualSvg(subjectId, chNum, label) {
    if (subjectId !== 'SCIENCE') return '';
    const txt = String(label || '').toLowerCase();
    if (chNum === 1 || /scientific method|observe|question|wonderful world/.test(txt)) {
      return `
        <svg viewBox="0 0 360 118" width="100%" class="mm-visual-svg" aria-label="Scientific Method Flowchart">
          <rect x="6" y="34" width="62" height="44" rx="10" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="1.6"/>
          <text x="37" y="53" text-anchor="middle" fill="#ecfdf5" font-size="10.5" font-weight="700">1. Observe</text>
          <text x="37" y="67" text-anchor="middle" fill="#a7f3d0" font-size="8.5">Notice</text>
          <line x1="68" y1="56" x2="82" y2="56" stroke="#34d399" stroke-width="2"/>
          <rect x="82" y="34" width="62" height="44" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="113" y="53" text-anchor="middle" fill="#f0f9ff" font-size="10.5" font-weight="700">2. Ask</text>
          <text x="113" y="67" text-anchor="middle" fill="#bae6fd" font-size="8.5">Why / How?</text>
          <line x1="144" y1="56" x2="158" y2="56" stroke="#38bdf8" stroke-width="2"/>
          <rect x="158" y="34" width="62" height="44" rx="10" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="1.6"/>
          <text x="189" y="53" text-anchor="middle" fill="#f5f3ff" font-size="10.5" font-weight="700">3. Predict</text>
          <text x="189" y="67" text-anchor="middle" fill="#ddd6fe" font-size="8.5">Guess</text>
          <line x1="220" y1="56" x2="234" y2="56" stroke="#a78bfa" stroke-width="2"/>
          <rect x="234" y="34" width="56" height="44" rx="10" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.6"/>
          <text x="262" y="53" text-anchor="middle" fill="#fffbeb" font-size="10.5" font-weight="700">4. Test</text>
          <text x="262" y="67" text-anchor="middle" fill="#fde68a" font-size="8.5">Activity</text>
          <line x1="290" y1="56" x2="302" y2="56" stroke="#fbbf24" stroke-width="2"/>
          <rect x="302" y="34" width="52" height="44" rx="10" fill="rgba(251,113,133,0.18)" stroke="#fb7185" stroke-width="1.6"/>
          <text x="328" y="53" text-anchor="middle" fill="#fff1f2" font-size="10" font-weight="700">5. Learn</text>
          <text x="328" y="67" text-anchor="middle" fill="#fecdd3" font-size="8.5">Result</text>
        </svg>`;
    }
    if (chNum === 2 || /venation|root|reticulate|parallel|diversity/.test(txt)) {
      return `
        <svg viewBox="0 0 360 128" width="100%" class="mm-visual-svg" aria-label="Reticulate vs Parallel Venation and Roots">
          <rect x="8" y="8" width="166" height="112" rx="12" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.45)" stroke-width="1.2"/>
          <text x="91" y="26" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">Reticulate + Taproot</text>
          <ellipse cx="62" cy="64" rx="22" ry="30" fill="rgba(16,185,129,0.28)" stroke="#34d399" stroke-width="1.5"/>
          <line x1="62" y1="36" x2="62" y2="94" stroke="#a7f3d0" stroke-width="1.4"/>
          <line x1="62" y1="50" x2="46" y2="44" stroke="#a7f3d0" stroke-width="1"/>
          <line x1="62" y1="50" x2="78" y2="44" stroke="#a7f3d0" stroke-width="1"/>
          <line x1="62" y1="68" x2="45" y2="61" stroke="#a7f3d0" stroke-width="1"/>
          <line x1="62" y1="68" x2="79" y2="61" stroke="#a7f3d0" stroke-width="1"/>
          <line x1="128" y1="42" x2="128" y2="96" stroke="#fbbf24" stroke-width="2.6"/>
          <line x1="128" y1="58" x2="112" y2="68" stroke="#fde68a" stroke-width="1.3"/>
          <line x1="128" y1="66" x2="146" y2="76" stroke="#fde68a" stroke-width="1.3"/>
          <text x="91" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9">e.g. Mango, Pea, Hibiscus</text>

          <rect x="186" y="8" width="166" height="112" rx="12" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.45)" stroke-width="1.2"/>
          <text x="269" y="26" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">Parallel + Fibrous</text>
          <ellipse cx="238" cy="64" rx="16" ry="32" fill="rgba(14,165,233,0.28)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="238" y1="34" x2="238" y2="94" stroke="#bae6fd" stroke-width="1.2"/>
          <line x1="230" y1="40" x2="230" y2="88" stroke="#bae6fd" stroke-width="1"/>
          <line x1="246" y1="40" x2="246" y2="88" stroke="#bae6fd" stroke-width="1"/>
          <line x1="306" y1="44" x2="288" y2="92" stroke="#fde68a" stroke-width="1.5"/>
          <line x1="306" y1="44" x2="299" y2="96" stroke="#fde68a" stroke-width="1.5"/>
          <line x1="306" y1="44" x2="313" y2="96" stroke="#fde68a" stroke-width="1.5"/>
          <line x1="306" y1="44" x2="324" y2="92" stroke="#fde68a" stroke-width="1.5"/>
          <text x="269" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9">e.g. Grass, Wheat, Maize</text>
        </svg>`;
    }
    if (chNum === 3 || /nutrient|balanced diet|carbohydrate|protein|vitamin|mindful eating/.test(txt)) {
      return `
        <svg viewBox="0 0 360 118" width="100%" class="mm-visual-svg" aria-label="Balanced Diet Nutrients">
          <rect x="8" y="10" width="80" height="96" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.4"/>
          <text x="48" y="34" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="700">Carbs</text>
          <text x="48" y="52" text-anchor="middle" fill="#fde68a" font-size="9">Energy</text>
          <text x="48" y="72" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Rice, Wheat</text>
          <text x="48" y="86" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Potato</text>

          <rect x="96" y="10" width="80" height="96" rx="12" fill="rgba(251,113,133,0.12)" stroke="#fb7185" stroke-width="1.4"/>
          <text x="136" y="34" text-anchor="middle" fill="#ffe4e6" font-size="11" font-weight="700">Proteins</text>
          <text x="136" y="52" text-anchor="middle" fill="#fecdd3" font-size="9">Body Building</text>
          <text x="136" y="72" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Dal, Milk</text>
          <text x="136" y="86" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Eggs, Paneer</text>

          <rect x="184" y="10" width="80" height="96" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="224" y="34" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="700">Fats</text>
          <text x="224" y="52" text-anchor="middle" fill="#bae6fd" font-size="9">Stored Energy</text>
          <text x="224" y="72" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Ghee, Nuts</text>
          <text x="224" y="86" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Oil, Butter</text>

          <rect x="272" y="10" width="80" height="96" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.4"/>
          <text x="312" y="34" text-anchor="middle" fill="#d1fae5" font-size="10.5" font-weight="700">Vit. &amp; Min.</text>
          <text x="312" y="52" text-anchor="middle" fill="#a7f3d0" font-size="9">Protection</text>
          <text x="312" y="72" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Fruits</text>
          <text x="312" y="86" text-anchor="middle" fill="#cbd5e1" font-size="8.5">Green Veg.</text>
        </svg>`;
    }
    if (chNum === 4 || /magnet|pole|attract|repel|compass/.test(txt)) {
      return `
        <svg viewBox="0 0 360 112" width="100%" class="mm-visual-svg" aria-label="Magnet Poles Attract and Repel">
          <rect x="10" y="12" width="162" height="88" rx="12" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.45)" stroke-width="1.2"/>
          <text x="91" y="30" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">Unlike Poles Attract</text>
          <rect x="28" y="46" width="28" height="26" rx="4" fill="#ef4444"/><text x="42" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="56" y="46" width="28" height="26" rx="4" fill="#3b82f6"/><text x="70" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="91" y="63" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">→←</text>
          <rect x="98" y="46" width="28" height="26" rx="4" fill="#ef4444"/><text x="112" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="126" y="46" width="28" height="26" rx="4" fill="#3b82f6"/><text x="140" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="91" y="88" text-anchor="middle" fill="#cbd5e1" font-size="9">S pulls N together</text>

          <rect x="188" y="12" width="162" height="88" rx="12" fill="rgba(251,113,133,0.08)" stroke="rgba(251,113,133,0.45)" stroke-width="1.2"/>
          <text x="269" y="30" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="700">Like Poles Repel</text>
          <rect x="206" y="46" width="28" height="26" rx="4" fill="#3b82f6"/><text x="220" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <rect x="234" y="46" width="28" height="26" rx="4" fill="#ef4444"/><text x="248" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <text x="269" y="63" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">←→</text>
          <rect x="276" y="46" width="28" height="26" rx="4" fill="#ef4444"/><text x="290" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="304" y="46" width="28" height="26" rx="4" fill="#3b82f6"/><text x="318" y="63" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="269" y="88" text-anchor="middle" fill="#cbd5e1" font-size="9">N pushes N away</text>
        </svg>`;
    }
    if (chNum === 8 || /evaporat|condens|water|ice|vapour|state/.test(txt)) {
      return `
        <svg viewBox="0 0 360 112" width="100%" class="mm-visual-svg" aria-label="States of Water">
          <rect x="10" y="28" width="90" height="54" rx="12" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="55" y="51" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="700">Solid (Ice)</text>
          <text x="55" y="67" text-anchor="middle" fill="#bae6fd" font-size="8.5">Fixed shape</text>

          <line x1="100" y1="45" x2="134" y2="45" stroke="#fbbf24" stroke-width="2"/>
          <text x="117" y="39" text-anchor="middle" fill="#fde68a" font-size="8">Melt</text>
          <line x1="134" y1="65" x2="100" y2="65" stroke="#38bdf8" stroke-width="2"/>
          <text x="117" y="79" text-anchor="middle" fill="#7dd3fc" font-size="8">Freeze</text>

          <rect x="135" y="28" width="90" height="54" rx="12" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="1.6"/>
          <text x="180" y="51" text-anchor="middle" fill="#d1fae5" font-size="11" font-weight="700">Liquid</text>
          <text x="180" y="67" text-anchor="middle" fill="#a7f3d0" font-size="8.5">Flows, fits jar</text>

          <line x1="225" y1="45" x2="259" y2="45" stroke="#fbbf24" stroke-width="2"/>
          <text x="242" y="39" text-anchor="middle" fill="#fde68a" font-size="8">Boil</text>
          <line x1="259" y1="65" x2="225" y2="65" stroke="#a78bfa" stroke-width="2"/>
          <text x="242" y="79" text-anchor="middle" fill="#ddd6fe" font-size="8">Condense</text>

          <rect x="260" y="28" width="90" height="54" rx="12" fill="rgba(167,139,250,0.18)" stroke="#a78bfa" stroke-width="1.6"/>
          <text x="305" y="51" text-anchor="middle" fill="#f5f3ff" font-size="11" font-weight="700">Gas (Steam)</text>
          <text x="305" y="67" text-anchor="middle" fill="#ddd6fe" font-size="8.5">Spreads freely</text>
        </svg>`;
    }
    return '';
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
      if (typeof DevamPronounce !== 'undefined' && DevamPronounce.isLanguageSubject(state.subjectId)) {
        const speakText = node.detail.speakText || node.label || node.detail.text || '';
        const statusLbl = DevamPronounce.getStatusLabel(state.subjectId);
        html += `
          <div class="mm-pronounce-bar">
            <button type="button" class="mm-speak-btn primary" id="mmSpeakNormal" data-speak="${escapeHtml(speakText)}">🔊 Listen</button>
            <button type="button" class="mm-speak-btn" id="mmSpeakSlow" data-speak="${escapeHtml(speakText)}">🐢 Slow</button>
            <button type="button" class="mm-speak-btn" id="mmSpeakStop" aria-label="Stop pronunciation">⏹</button>
            <span class="mm-voice-tag">${escapeHtml(statusLbl)}</span>
          </div>
        `;
      }
      if (node.detail.formula) {
        html += `<div class="mm-formula-box">${escapeHtml(node.detail.formula)}</div>`;
      }
      const visSvg = getMindmapVisualSvg(state.subjectId, state.chNum, node.label);
      if (visSvg) {
        html += `<div class="mm-visual-card">${visSvg}</div>`;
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

    if (state.subjectId !== 'FRENCH' && state.subjectId !== 'JAPANESE') {
      html += `
        <div class="mm-drawer-actions">
          <a class="mm-btn accent" style="flex:1;justify-content:center;" href="../WHITEBOARD/whiteboard.html?subject=${state.subjectId}&ch=${state.chNum}">Open Whiteboard</a>
        </div>
      `;
    }

    drawerBody.innerHTML = html;

    const btnNormal = document.getElementById('mmSpeakNormal');
    const btnSlow = document.getElementById('mmSpeakSlow');
    const btnStop = document.getElementById('mmSpeakStop');
    if (btnNormal && typeof DevamPronounce !== 'undefined') {
      const clearPlaying = () => {
        btnNormal.classList.remove('playing');
        if (btnSlow) btnSlow.classList.remove('playing');
      };
      btnNormal.addEventListener('click', () => {
        clearPlaying();
        btnNormal.classList.add('playing');
        DevamPronounce.speak(btnNormal.dataset.speak, { subjectId: state.subjectId, slow: false, onEnd: clearPlaying });
      });
      if (btnSlow) {
        btnSlow.addEventListener('click', () => {
          clearPlaying();
          btnSlow.classList.add('playing');
          DevamPronounce.speak(btnSlow.dataset.speak, { subjectId: state.subjectId, slow: true, onEnd: clearPlaying });
        });
      }
      if (btnStop) {
        btnStop.addEventListener('click', () => {
          DevamPronounce.stop();
          clearPlaying();
        });
      }
    }

    document.getElementById('closeDrawerBtn').addEventListener('click', () => {
      if (typeof DevamPronounce !== 'undefined') DevamPronounce.stop();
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
  function setLayout(nextLayout) {
    state.layout = nextLayout;
    document.getElementById('btnRadial').classList.toggle('active', nextLayout === 'radial');
    document.getElementById('btnTree').classList.toggle('active', nextLayout === 'tree');
    const hangerBtn = document.getElementById('btnHanger');
    if (hangerBtn) hangerBtn.classList.toggle('active', nextLayout === 'hanger');
    document.getElementById('btnCycle').classList.toggle('active', nextLayout === 'cycle');
    const url = new URL(window.location.href);
    url.searchParams.set('layout', nextLayout);
    window.history.replaceState({}, '', url);
    render(false);
    fitToScreen();
    render(true);
  }

  subjectSelect.addEventListener('change', (e) => {
    const newSub = e.target.value;
    const defaultCh = newSub === 'MATH' ? 6 : newSub === 'SCIENCE' ? 8 : 1;
    loadChapter(newSub, defaultCh, true);
  });
  chapterSelect.addEventListener('change', (e) => {
    loadChapter(state.subjectId, Number(e.target.value), true);
  });

  document.getElementById('btnSkipDraw').addEventListener('click', revealInstant);
  btnCycleSkip.addEventListener('click', revealInstant);
  btnCyclePause.addEventListener('click', () => {
    if (!cycleCtx) return;
    state.cyclePaused = !state.cyclePaused;
    btnCyclePause.textContent = state.cyclePaused ? '▶' : '❚❚';
    if (state.cyclePaused) {
      if (cycleTimer) { clearTimeout(cycleTimer); cycleTimer = null; }
    } else {
      runCycleStep();
    }
  });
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

  document.getElementById('btnRadial').addEventListener('click', () => setLayout('radial'));
  document.getElementById('btnTree').addEventListener('click', () => setLayout('tree'));
  const btnHanger = document.getElementById('btnHanger');
  if (btnHanger) btnHanger.addEventListener('click', () => setLayout('hanger'));
  document.getElementById('btnCycle').addEventListener('click', () => setLayout('cycle'));

  const btnFullView = document.getElementById('btnFullView');
  if (btnFullView) {
    btnFullView.addEventListener('click', () => {
      const isFull = document.body.classList.toggle('mm-fullscreen');
      btnFullView.classList.toggle('active', isFull);
      btnFullView.textContent = isFull ? '✕ Exit' : '⛶ Full';
      if (isFull && document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!isFull && document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      setTimeout(fitToScreen, 120);
    });
  }

  const btnPopWindow = document.getElementById('btnPopWindow');
  if (btnPopWindow) {
    btnPopWindow.addEventListener('click', () => {
      window.open(window.location.href, '_blank', 'noopener,noreferrer');
    });
  }

  document.getElementById('btnRecall').addEventListener('click', (e) => {
    state.recallMode = !state.recallMode;
    e.currentTarget.classList.toggle('active', state.recallMode);
    if (state.recallMode) {
      state.revealedIds = new Set(['root']);
      e.currentTarget.textContent = 'Reveal';
    } else {
      e.currentTarget.textContent = 'Recall';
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
  document.getElementById('btnRadial').classList.toggle('active', state.layout === 'radial');
  document.getElementById('btnTree').classList.toggle('active', state.layout === 'tree');
  document.getElementById('btnCycle').classList.toggle('active', state.layout === 'cycle');
  loadChapter(state.subjectId, state.chNum, true);
})();
