/**
 * Devam Unified Whiteboard Right-Side SVG Sketch Library
 * Zero-dependency inline SVG renderers shared across Math, English,
 * Science, Social Science, Hindi, and Sanskrit.
 */
(function (root) {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function clip(str, max) {
    const s = String(str == null ? '' : str);
    return s.length > max ? s.slice(0, max - 1) + '…' : s;
  }

  // ---------------- MATH SKETCHES ----------------
  function drawRectSquareSVG(prob, revealed, total) {
    const isSq = prob.shape.type === 'square';
    const w = isSq ? 116 : 156;
    const h = isSq ? 116 : 86;
    const x = (240 - w) / 2;
    const y = (160 - h) / 2 + 8;
    const isArea = /area/i.test(prob.tag) || /area/i.test(prob.question);
    const showFill = revealed >= 3 && isArea;
    const showBoldBorder = revealed >= 3 && !isArea;
    const showDone = revealed >= total;
    let gridLines = '';
    if (isArea && revealed >= 2) {
      for (let i = 1; i < 4; i++) {
        const gx = x + (w * i) / 4;
        gridLines += `<line x1="${gx}" y1="${y}" x2="${gx}" y2="${y + h}" stroke="#1e3a8a" stroke-opacity="0.22" stroke-dasharray="3 3" stroke-width="1.2"/>`;
      }
      for (let j = 1; j < 3; j++) {
        const gy = y + (h * j) / 3;
        gridLines += `<line x1="${x}" y1="${gy}" x2="${x + w}" y2="${gy}" stroke="#1e3a8a" stroke-opacity="0.22" stroke-dasharray="3 3" stroke-width="1.2"/>`;
      }
    }
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"
        fill="${showFill ? (showDone ? 'rgba(21,128,61,0.16)' : 'rgba(30,58,138,0.13)') : 'rgba(30,58,138,0.03)'}"
        stroke="${showDone ? '#15803d' : '#1e3a8a'}"
        stroke-width="${showBoldBorder ? 4.5 : 2.8}"
        stroke-dasharray="${revealed === 1 ? '6 4' : 'none'}" />
      ${gridLines}
      <text x="120" y="${y - 12}" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">${esc(prob.shape.top)}</text>
      <text x="${x + w + 8}" y="${y + h / 2 + 5}" text-anchor="start" fill="#1e3a8a" font-size="13" font-weight="700">${esc(prob.shape.side)}</text>
      ${revealed >= 2 ? `<text x="120" y="${y + h + 24}" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">${isArea ? (isSq ? 'Area = s × s' : 'Area = l × b') : (isSq ? 'P = 4 × s' : 'P = 2(l + b)')}</text>` : ''}
      ${showDone ? `<text x="120" y="${y + h / 2 + 6}" text-anchor="middle" fill="#15803d" font-size="22" font-weight="800">✓</text>` : ''}`;
  }

  function drawFractionBarSVG(num, den, y, fill, labelText) {
    const safeDen = Math.max(1, Math.min(12, den));
    const safeNum = Math.max(0, Math.min(safeDen, num));
    const w = 180, h = 34, x = 30, cw = w / safeDen;
    let cells = '';
    for (let i = 0; i < safeDen; i++) {
      cells += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${h}" fill="${i < safeNum ? fill : 'rgba(30,58,138,0.04)'}" stroke="#1e3a8a" stroke-width="1.8" />`;
    }
    return `${cells}<text x="120" y="${y - 6}" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">${esc(labelText)}</text>`;
  }

  function drawNumberLineSVG(sh, revealed, done) {
    const min = sh.min !== undefined ? sh.min : -6;
    const max = sh.max !== undefined ? sh.max : 6;
    const span = Math.max(1, max - min);
    const x0 = 20, x1 = 220, y = 104;
    const toX = v => x0 + ((v - min) / span) * (x1 - x0);
    const sx = toX(sh.start), ex = toX(sh.start + sh.move), mx = (sx + ex) / 2;
    const arcColor = sh.move >= 0 ? '#15803d' : '#be123c';
    const stepTick = span > 12 ? 2 : 1;
    let ticks = '';
    for (let v = min; v <= max; v += stepTick) {
      const tx = toX(v);
      ticks += `<line x1="${tx}" y1="${y - 5}" x2="${tx}" y2="${y + 5}" stroke="#1e3a8a" stroke-width="${v === 0 ? 2.5 : 1.4}" />`;
      ticks += `<text x="${tx}" y="${y + 20}" text-anchor="middle" fill="${v === 0 ? '#1e3a8a' : '#475569'}" font-size="10" font-weight="${v === 0 ? '800' : '600'}">${v}</text>`;
    }
    const jumpArc = revealed >= 2
      ? `<path d="M ${sx} ${y - 6} Q ${mx} ${y - 56} ${ex} ${y - 6}" fill="none" stroke="${arcColor}" stroke-width="2.6" stroke-dasharray="5 3" />
         <text x="${mx}" y="${y - 38}" text-anchor="middle" fill="${arcColor}" font-size="12" font-weight="800">${sh.move >= 0 ? '+' + sh.move : sh.move}</text>`
      : '';
    return `<line x1="${x0 - 8}" y1="${y}" x2="${x1 + 8}" y2="${y}" stroke="#1e3a8a" stroke-width="2.4" />${ticks}<circle cx="${sx}" cy="${y}" r="5" fill="#1e3a8a" />${jumpArc}${done ? `<circle cx="${ex}" cy="${y}" r="6" fill="#15803d" stroke="#fff" stroke-width="1.5" />` : ''}`;
  }

  function drawSequenceSVG(sh, revealed, done) {
    const items = (sh.items || []).slice(0, 6);
    const gap = 36, startX = 120 - ((items.length - 1) * gap) / 2;
    const boxes = items.map((t, i) => {
      const cx = startX + i * gap;
      const isLast = i === items.length - 1;
      const stroke = (done && isLast) ? '#15803d' : '#1e3a8a';
      const fill = (done && isLast) ? 'rgba(21,128,61,0.16)' : 'rgba(30,58,138,0.06)';
      return `<rect x="${cx - 15}" y="66" width="30" height="32" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2" />
              <text x="${cx}" y="87" text-anchor="middle" fill="${stroke}" font-size="11" font-weight="800">${esc(t)}</text>`;
    }).join('');
    return `${boxes}${revealed >= 2 ? `<text x="120" y="130" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">Rule: ${esc(sh.rule || '')}</text>` : ''}`;
  }

  function drawAngleSVG(sh, revealed, done) {
    const deg = Math.min(360, Math.max(10, Number(sh.deg || 60)));
    const rad = (deg * Math.PI) / 180;
    const cx = 100, cy = 126, r = 68;
    const ex = cx + r * Math.cos(-rad);
    const ey = cy + r * Math.sin(-rad);
    const largeArc = deg > 180 ? 1 : 0;
    const col = done ? '#15803d' : '#1e3a8a';
    const arc = deg < 360
      ? `<path d="M ${cx + 28} ${cy} A 28 28 0 ${largeArc} 0 ${cx + 28 * Math.cos(-rad)} ${cy + 28 * Math.sin(-rad)}" fill="none" stroke="${col}" stroke-width="2.2" />`
      : `<circle cx="${cx}" cy="${cy}" r="28" fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="4 3" />`;
    return `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1e3a8a" stroke-width="2.8" />
      <line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="2.8" />
      ${arc}
      <text x="${cx + 38}" y="${cy - 34}" fill="${col}" font-size="13" font-weight="800">${revealed >= 2 ? deg + '°' : '?'}</text>`;
  }

  function drawNumberBoxSVG(sh, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    return `<rect x="34" y="48" width="172" height="84" rx="12" fill="${done ? 'rgba(21,128,61,0.12)' : 'rgba(30,58,138,0.06)'}" stroke="${col}" stroke-width="2.4" stroke-dasharray="6 4" />
      <text x="120" y="88" text-anchor="middle" fill="${col}" font-size="18" font-weight="800">${esc(sh.top || '')}</text>
      <text x="120" y="114" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">${esc(sh.bottom || '')}</text>`;
  }

  function drawBarChartSVG(sh, done) {
    const vals = sh.values || [1];
    const labels = sh.labels || [];
    const maxV = Math.max(1, ...vals);
    const bw = Math.min(34, 150 / Math.max(1, vals.length));
    const gap = (180 - bw * vals.length) / (vals.length + 1);
    const col = done ? '#15803d' : '#1e3a8a';
    const bars = vals.map((v, i) => {
      const bh = Math.max(10, (v / maxV) * 96);
      const bx = 30 + gap + i * (bw + gap);
      const by = 142 - bh;
      return `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="3" fill="${done ? 'rgba(21,128,61,0.22)' : 'rgba(30,58,138,0.18)'}" stroke="${col}" stroke-width="2" />
        <text x="${bx + bw / 2}" y="${by - 5}" text-anchor="middle" fill="${col}" font-size="10" font-weight="700">${esc(v)}</text>
        <text x="${bx + bw / 2}" y="158" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">${esc(labels[i] || '')}</text>`;
    }).join('');
    return `<line x1="24" y1="142" x2="216" y2="142" stroke="#1e3a8a" stroke-width="2" />${bars}`;
  }

  function drawPrimeTreeSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    return `<circle cx="120" cy="48" r="22" fill="rgba(30,58,138,0.08)" stroke="${col}" stroke-width="2.4" />
      <text x="120" y="53" text-anchor="middle" fill="${col}" font-size="12" font-weight="800">${esc(sh.root || '')}</text>
      ${revealed >= 2 ? `<line x1="106" y1="68" x2="76" y2="112" stroke="#1e3a8a" stroke-width="2" />
      <line x1="134" y1="68" x2="164" y2="112" stroke="#1e3a8a" stroke-width="2" />
      <circle cx="70" cy="128" r="22" fill="rgba(21,128,61,0.12)" stroke="${col}" stroke-width="2" />
      <text x="70" y="133" text-anchor="middle" fill="${col}" font-size="11" font-weight="700">${esc(sh.left || '')}</text>
      <circle cx="170" cy="128" r="22" fill="rgba(21,128,61,0.12)" stroke="${col}" stroke-width="2" />
      <text x="170" y="133" text-anchor="middle" fill="${col}" font-size="11" font-weight="700">${esc(sh.right || '')}</text>` : ''}`;
  }

  function drawCircleRadiusSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    return `<circle cx="120" cy="92" r="54" fill="${done ? 'rgba(21,128,61,0.1)' : 'rgba(30,58,138,0.05)'}" stroke="${col}" stroke-width="2.6" stroke-dasharray="${revealed === 1 ? '6 4' : 'none'}" />
      <circle cx="120" cy="92" r="3.5" fill="${col}" />
      <line x1="120" y1="92" x2="174" y2="92" stroke="${col}" stroke-width="2.4" />
      <text x="147" y="84" text-anchor="middle" fill="${col}" font-size="11" font-weight="800">${esc(sh.r || 'r')}</text>
      <text x="120" y="166" text-anchor="middle" fill="#475569" font-size="12" font-weight="700">${esc(sh.label || '')}</text>`;
  }

  function drawSymmetrySVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    let base = '';
    if (sh.shape === 'rect') base = `<rect x="64" y="54" width="112" height="72" fill="rgba(30,58,138,0.06)" stroke="${col}" stroke-width="2.4" />`;
    else if (sh.shape === 'square') base = `<rect x="78" y="48" width="84" height="84" fill="rgba(30,58,138,0.06)" stroke="${col}" stroke-width="2.4" />`;
    else if (sh.shape === 'triangle') base = `<polygon points="120,42 66,136 174,136" fill="rgba(30,58,138,0.06)" stroke="${col}" stroke-width="2.4" />`;
    else if (sh.shape === 'circle') base = `<circle cx="120" cy="90" r="48" fill="rgba(30,58,138,0.06)" stroke="${col}" stroke-width="2.4" />`;
    else base = `<text x="120" y="114" text-anchor="middle" fill="${col}" font-size="74" font-weight="800">${esc(sh.shape || 'A')}</text>`;
    const lines = (revealed >= 1 && (sh.lines || 0) > 0)
      ? `<line x1="120" y1="30" x2="120" y2="152" stroke="#be123c" stroke-width="2" stroke-dasharray="5 4" />` +
        (sh.lines >= 2 ? `<line x1="50" y1="90" x2="190" y2="90" stroke="#be123c" stroke-width="2" stroke-dasharray="5 4" />` : '')
      : '';
    return `${base}${lines}<text x="120" y="170" text-anchor="middle" fill="#475569" font-size="11" font-weight="700">${sh.lines === 0 ? '0 lines' : sh.lines + ' fold line(s)'}</text>`;
  }

  // ---------------- ENGLISH & UNIVERSAL FLOW SKETCHES ----------------
  function drawFlowSVG(nodes, revealed, done) {
    const list = (nodes || ['Clue', 'Link', 'Answer']).slice(0, 3);
    const colDone = '#15803d', colInk = '#1e3a8a';
    return list.map((label, i) => {
      const y = 20 + i * 58;
      const active = revealed >= i + 1;
      const isFinal = done && i === list.length - 1;
      const stroke = isFinal ? colDone : (active ? colInk : 'rgba(30,58,138,0.28)');
      const fill = isFinal ? 'rgba(21,128,61,0.14)' : (active ? 'rgba(30,58,138,0.08)' : 'rgba(30,58,138,0.02)');
      const arrow = i < list.length - 1
        ? `<line x1="120" y1="${y + 36}" x2="120" y2="${y + 54}" stroke="${active ? colInk : 'rgba(30,58,138,0.25)'}" stroke-width="2" stroke-dasharray="4 3" />
           <polygon points="116,${y + 50} 124,${y + 50} 120,${y + 56}" fill="${active ? colInk : 'rgba(30,58,138,0.25)'}" />`
        : '';
      return `<rect x="22" y="${y}" width="196" height="36" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />
        <text x="120" y="${y + 22}" text-anchor="middle" fill="${stroke}" font-size="11.2" font-weight="800">${esc(clip(label, 28))}</text>${arrow}`;
    }).join('');
  }

  function drawVocabCardSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    return `<rect x="20" y="34" width="200" height="114" rx="14" fill="${done ? 'rgba(21,128,61,0.1)' : 'rgba(30,58,138,0.06)'}" stroke="${col}" stroke-width="2.4" stroke-dasharray="${revealed === 1 ? '6 4' : 'none'}" />
      <text x="120" y="72" text-anchor="middle" fill="${col}" font-size="16" font-weight="800">${esc(clip(sh.word || '', 22))}</text>
      <line x1="44" y1="88" x2="196" y2="88" stroke="rgba(30,58,138,0.22)" stroke-width="1.5" stroke-dasharray="4 4" />
      <text x="120" y="114" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="700">${esc(revealed >= 2 ? clip(sh.meaning || '', 30) : 'Tap Next Step...')}</text>
      ${done ? `<text x="202" y="138" text-anchor="end" fill="#15803d" font-size="18" font-weight="800">✓</text>` : ''}`;
  }

  // ---------------- SCIENCE / SSC / HINDI / SANSKRIT SKETCHES ----------------
  function drawCompareCardSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    const leftTitle = clip(sh.leftTitle || 'A', 14);
    const rightTitle = clip(sh.rightTitle || 'B', 14);
    const leftText = revealed >= 2 ? clip(sh.left || '', 16) : '?';
    const rightText = revealed >= 2 ? clip(sh.right || '', 16) : '?';
    return `
      <rect x="14" y="34" width="98" height="114" rx="10" fill="rgba(30,58,138,0.06)" stroke="${col}" stroke-width="2" />
      <rect x="128" y="34" width="98" height="114" rx="10" fill="${done ? 'rgba(21,128,61,0.1)' : 'rgba(124,58,237,0.06)'}" stroke="${done ? '#15803d' : '#6d28d9'}" stroke-width="2" />
      <text x="63" y="60" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="800">${esc(leftTitle)}</text>
      <text x="177" y="60" text-anchor="middle" fill="${done ? '#15803d' : '#6d28d9'}" font-size="11.5" font-weight="800">${esc(rightTitle)}</text>
      <line x1="26" y1="72" x2="100" y2="72" stroke="rgba(30,58,138,0.22)" stroke-width="1.4" />
      <line x1="140" y1="72" x2="214" y2="72" stroke="rgba(109,40,217,0.22)" stroke-width="1.4" />
      <text x="63" y="106" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">${esc(leftText)}</text>
      <text x="177" y="106" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">${esc(rightText)}</text>
      <text x="120" y="96" text-anchor="middle" fill="#64748b" font-size="10" font-weight="800">vs</text>`;
  }

  function drawCycleRingSVG(sh, revealed, done) {
    const stages = (sh.stages || ['Start', 'Change', 'Cycle']).slice(0, 4);
    const col = done ? '#15803d' : '#1e3a8a';
    const positions = stages.length === 4
      ? [[120, 34], [190, 94], [120, 152], [50, 94]]
      : [[120, 36], [184, 134], [56, 134]];
    const ring = `<circle cx="120" cy="94" r="52" fill="none" stroke="rgba(30,58,138,0.22)" stroke-width="2" stroke-dasharray="5 4" />`;
    const nodes = stages.map((st, i) => {
      const [x, y] = positions[i];
      const active = revealed >= i + 1 || done;
      return `<rect x="${x - 38}" y="${y - 16}" width="76" height="32" rx="16" fill="${active ? (done ? 'rgba(21,128,61,0.16)' : '#f8fafc') : 'rgba(248,250,252,0.85)'}" stroke="${active ? col : 'rgba(30,58,138,0.28)'}" stroke-width="2" />
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${active ? col : '#64748b'}" font-size="9.5" font-weight="800">${esc(clip(st, 13))}</text>`;
    }).join('');
    return `${ring}${nodes}`;
  }

  function drawTimelineBarSVG(sh, revealed, done) {
    const pts = (sh.events || ['Past', 'Next', 'Today']).slice(0, 3);
    const col = done ? '#15803d' : '#1e3a8a';
    const xs = [44, 120, 196];
    const line = `<line x1="22" y1="92" x2="218" y2="92" stroke="${col}" stroke-width="3" />`;
    const items = pts.map((ev, i) => {
      const lbl = typeof ev === 'string' ? ev : (ev.label || '');
      const yr = typeof ev === 'object' && ev.year ? ev.year : '';
      const active = revealed >= i + 1 || done;
      return `<circle cx="${xs[i]}" cy="92" r="7" fill="${active ? col : '#cbd5e1'}" />
        ${yr ? `<text x="${xs[i]}" y="72" text-anchor="middle" fill="${col}" font-size="10" font-weight="800">${esc(clip(yr, 10))}</text>` : ''}
        <text x="${xs[i]}" y="118" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">${esc(clip(lbl, 12))}</text>`;
    }).join('');
    return `${line}${items}${sh.caption ? `<text x="120" y="154" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">${esc(clip(sh.caption, 28))}</text>` : ''}`;
  }

  function drawHierarchyTreeSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    const kids = (sh.children || ['Part A', 'Part B']).slice(0, 3);
    const xs = kids.length === 3 ? [46, 120, 194] : [70, 170];
    const rootBox = `<rect x="52" y="28" width="136" height="36" rx="10" fill="rgba(30,58,138,0.1)" stroke="${col}" stroke-width="2.2" />
      <text x="120" y="50" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="800">${esc(clip(sh.root || 'Root', 20))}</text>`;
    const branch = revealed >= 2 ? kids.map((k, i) => `
      <line x1="120" y1="64" x2="${xs[i]}" y2="112" stroke="${col}" stroke-width="1.8" />
      <rect x="${xs[i] - 32}" y="112" width="64" height="36" rx="8" fill="${done ? 'rgba(21,128,61,0.14)' : 'rgba(30,58,138,0.06)'}" stroke="${col}" stroke-width="1.8" />
      <text x="${xs[i]}" y="134" text-anchor="middle" fill="${col}" font-size="9.5" font-weight="700">${esc(clip(k, 11))}</text>`).join('') : '';
    return `${rootBox}${branch}`;
  }

  function drawShlokaPadSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    const bands = [
      { label: sh.top || 'पंक्ति / पाठ', show: true, y: 18, bg: 'rgba(30,58,138,0.08)', stroke: col },
      { label: sh.mid || 'शब्दार्थ / भाव', show: revealed >= 2, y: 74, bg: 'rgba(124,58,237,0.08)', stroke: '#6d28d9' },
      { label: sh.bottom || 'मुख्य उत्तर ✓', show: done, y: 130, bg: 'rgba(21,128,61,0.13)', stroke: '#15803d' }
    ];
    return bands.map(b => `
      <rect x="18" y="${b.y}" width="204" height="42" rx="10" fill="${b.show ? b.bg : 'rgba(30,58,138,0.02)'}" stroke="${b.show ? b.stroke : 'rgba(30,58,138,0.24)'}" stroke-width="2" />
      <text x="120" y="${b.y + 25}" text-anchor="middle" fill="${b.show ? b.stroke : '#94a3b8'}" font-size="11.2" font-weight="700">${esc(b.show ? clip(b.label, 28) : '...')}</text>`).join('');
  }

  function drawVyakaranTableSVG(sh, revealed, done) {
    const col = done ? '#15803d' : '#1e3a8a';
    const rows = (sh.rows || [['नियम', 'उदाहरण']]).slice(0, 3);
    const head = `<rect x="16" y="24" width="208" height="30" rx="6" fill="rgba(30,58,138,0.12)" stroke="${col}" stroke-width="2" />
      <text x="120" y="43" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="800">${esc(clip(sh.title || 'व्याकरण नियम', 24))}</text>`;
    const body = rows.map((r, i) => {
      const y = 60 + i * 36;
      const show = i === 0 || revealed >= 2 || done;
      return `<rect x="16" y="${y}" width="92" height="32" fill="#f8fafc" stroke="rgba(30,58,138,0.3)" stroke-width="1.5" />
        <rect x="108" y="${y}" width="116" height="32" fill="${show && done ? 'rgba(21,128,61,0.1)' : '#f8fafc'}" stroke="rgba(30,58,138,0.3)" stroke-width="1.5" />
        <text x="62" y="${y + 20}" text-anchor="middle" fill="${col}" font-size="10.2" font-weight="700">${esc(clip(r[0] || '', 14))}</text>
        <text x="166" y="${y + 20}" text-anchor="middle" fill="#334155" font-size="10.2" font-weight="700">${esc(show ? clip(r[1] || '', 16) : '?')}</text>`;
    }).join('');
    return `${head}${body}`;
  }

  const SHAPE_TYPES = [
    'rect', 'square', 'fraction_bar', 'number_line', 'sequence', 'angle',
    'number_box', 'bar_chart', 'prime_tree', 'circle_radius', 'symmetry_shape',
    'story_flow', 'vocab_card', 'concept_chain', 'compare_card', 'cycle_ring',
    'timeline_bar', 'hierarchy_tree', 'shloka_pad', 'vyakaran_table'
  ];

  function renderDiagram(prob, revealed, total, sketchTitle) {
    const sh = prob.shape || {};
    const done = revealed >= total;
    let svgInner = '';
    let note = done ? 'Complete ✓' : `Step ${revealed} of ${total}`;

    switch (sh.type) {
      case 'rect':
      case 'square':
        svgInner = drawRectSquareSVG(prob, revealed, total);
        note = done ? prob.steps[total - 1].text : (revealed === 1 ? 'Step 1: Sketch given' : 'Step 2: Apply rule');
        break;
      case 'fraction_bar':
        note = done ? prob.steps[total - 1].text : (revealed === 1 ? 'Step 1: Visualise parts' : 'Step 2: Match & solve');
        svgInner += drawFractionBarSVG(sh.num, sh.den, 38, done ? 'rgba(21,128,61,0.28)' : 'rgba(30,58,138,0.24)', sh.label || `${sh.num}/${sh.den}`);
        if (sh.num2 !== undefined && sh.den2 && revealed >= 2) {
          svgInner += `<text x="120" y="96" text-anchor="middle" fill="#475569" font-size="14" font-weight="800">${esc(sh.op || '')}</text>`;
          svgInner += drawFractionBarSVG(sh.num2, sh.den2, 114, 'rgba(124,58,237,0.22)', `${sh.num2}/${sh.den2}`);
        }
        if (done) svgInner += `<text x="215" y="165" text-anchor="end" fill="#15803d" font-size="22" font-weight="800">✓</text>`;
        break;
      case 'number_line':
        note = done ? prob.steps[total - 1].text : (revealed === 1 ? 'Step 1: Mark start' : 'Step 2: Trace jump');
        svgInner = drawNumberLineSVG(sh, revealed, done);
        break;
      case 'sequence':
        note = done ? prob.steps[total - 1].text : 'Find the pattern';
        svgInner = drawSequenceSVG(sh, revealed, done);
        break;
      case 'angle':
        note = done ? prob.steps[total - 1].text : 'Measure the turn';
        svgInner = drawAngleSVG(sh, revealed, done);
        break;
      case 'number_box':
        note = done ? prob.steps[total - 1].text : 'Check the digits';
        svgInner = drawNumberBoxSVG(sh, done);
        break;
      case 'bar_chart':
        note = done ? prob.steps[total - 1].text : 'Compare bar heights';
        svgInner = drawBarChartSVG(sh, done);
        break;
      case 'prime_tree':
        note = done ? prob.steps[total - 1].text : 'Split into factors';
        svgInner = drawPrimeTreeSVG(sh, revealed, done);
        break;
      case 'circle_radius':
        note = done ? prob.steps[total - 1].text : 'Mark centre & radius';
        svgInner = drawCircleRadiusSVG(sh, revealed, done);
        break;
      case 'symmetry_shape':
        note = done ? prob.steps[total - 1].text : 'Check mirror fold lines';
        svgInner = drawSymmetrySVG(sh, revealed, done);
        break;
      case 'vocab_card':
        svgInner = drawVocabCardSVG(sh, revealed, done);
        note = done ? 'Answer ready ✓' : `Building step ${revealed} of ${total}`;
        break;
      case 'compare_card':
        svgInner = drawCompareCardSVG(sh, revealed, done);
        note = done ? 'Comparison complete ✓' : 'Spot the key difference';
        break;
      case 'cycle_ring':
        svgInner = drawCycleRingSVG(sh, revealed, done);
        note = done ? 'Cycle complete ✓' : 'Trace each stage';
        break;
      case 'timeline_bar':
        svgInner = drawTimelineBarSVG(sh, revealed, done);
        note = done ? 'Timeline mapped ✓' : 'Follow the sequence';
        break;
      case 'hierarchy_tree':
        svgInner = drawHierarchyTreeSVG(sh, revealed, done);
        note = done ? 'Structure complete ✓' : 'Break into levels';
        break;
      case 'shloka_pad':
        svgInner = drawShlokaPadSVG(sh, revealed, done);
        note = done ? 'भाव स्पष्ट ✓' : `चरण ${revealed} / ${total}`;
        break;
      case 'vyakaran_table':
        svgInner = drawVyakaranTableSVG(sh, revealed, done);
        note = done ? 'नियम पूर्ण ✓' : 'नियम और उदाहरण';
        break;
      case 'story_flow':
      case 'concept_chain':
      default:
        svgInner = drawFlowSVG(sh.nodes, revealed, done);
        note = done ? 'Answer ready ✓' : `Building step ${revealed} of ${total}`;
        break;
    }

    return `
      <div class="wb-diagram-col" aria-label="Live step diagram">
        <div class="wb-diagram-title">${esc(sketchTitle || 'Live Sketch')} · ${revealed}/${total}</div>
        <svg viewBox="0 0 240 186" width="230" height="178" aria-hidden="true">${svgInner}</svg>
        <div class="wb-diagram-note">${esc(note)}</div>
      </div>`;
  }

  const API = { SHAPE_TYPES, renderDiagram };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.DEVAM_WB_SHAPES = API;
})(typeof window !== 'undefined' ? window : globalThis);
