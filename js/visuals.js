// ---------------------------------------------------------------------------
// OFFLINE INLINE-SVG VISUAL ENGINE FOR QUIZZES (Math, Science, Social Science)
// Zero external dependencies, theme-safe, supports dynamic parametric diagrams
// and 1:1 micro-concept SVGs registered by subject packs (visuals-*.js).
// ---------------------------------------------------------------------------
(function () {
  const CONCEPT_VISUALS = Object.create(null);

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function registerConceptVisuals(map) {
    if (!map || typeof map !== 'object') return;
    Object.keys(map).forEach((k) => {
      CONCEPT_VISUALS[k] = map[k];
    });
  }

  function getByConceptId(conceptId) {
    if (!conceptId) return null;
    const entry = CONCEPT_VISUALS[conceptId];
    if (!entry) return null;
    return {
      kind: 'concept',
      key: conceptId,
      reveal: entry.reveal || 'answer',
      caption: entry.caption || '',
      hasImg: Boolean(entry.img)
    };
  }

  function renderParametricSvg(type, p, mode) {
    const isAns = mode === 'answer';

    if (type === 'square_grid') {
      const n = Math.max(2, Math.min(9, Number(p.n) || 4));
      const step = Math.min(22, 132 / n);
      const gridW = step * (n - 1);
      const startX = 180 - gridW / 2;
      const startY = 82 - gridW / 2;
      let dots = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const fill = (r === n - 1 || c === n - 1) && isAns ? '#34d399' : '#38bdf8';
          dots += `<circle cx="${(startX + c * step).toFixed(1)}" cy="${(startY + r * step).toFixed(1)}" r="${Math.max(4, step * 0.28).toFixed(1)}" fill="${fill}" opacity="0.92"/>`;
        }
      }
      return `
        <svg viewBox="0 0 360 156" class="ive-visual-svg" role="img" aria-label="${n} by ${n} dot grid">
          <rect x="${(startX - 14).toFixed(1)}" y="${(startY - 14).toFixed(1)}" width="${(gridW + 28).toFixed(1)}" height="${(gridW + 28).toFixed(1)}" rx="10" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/>
          ${dots}
          <text x="180" y="148" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600" opacity="0.85">${n} × ${n}${isAns ? ` = ${n * n}` : ' = ?'}</text>
        </svg>`;
    }

    if (type === 'angle_arc') {
      const deg = Math.max(10, Math.min(170, Number(p.deg) || 60));
      const cx = 180;
      const cy = 122;
      const rRay = 92;
      const rArc = 34;
      const rad = (deg * Math.PI) / 180;
      const x2 = cx + rRay * Math.cos(rad);
      const y2 = cy - rRay * Math.sin(rad);
      const ax2 = cx + rArc * Math.cos(rad);
      const ay2 = cy - rArc * Math.sin(rad);
      const strokeCol = deg < 90 ? '#34d399' : deg === 90 ? '#fbbf24' : '#f472b6';
      const rightBox = deg === 90
        ? `<path d="M ${cx + 18} ${cy} L ${cx + 18} ${cy - 18} L ${cx} ${cy - 18}" fill="none" stroke="${strokeCol}" stroke-width="2"/>`
        : `<path d="M ${cx + rArc} ${cy} A ${rArc} ${rArc} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="rgba(56,189,248,0.14)" stroke="${strokeCol}" stroke-width="2"/>`;
      const lblX = cx + 52 * Math.cos(rad / 2);
      const lblY = cy - 52 * Math.sin(rad / 2);
      const kind = deg < 90 ? 'Acute (< 90°)' : deg === 90 ? 'Right (= 90°)' : 'Obtuse (> 90°)';
      return `
        <svg viewBox="0 0 360 152" class="ive-visual-svg" role="img" aria-label="Angle of ${deg} degrees">
          <path d="M ${cx - 88} ${cy} A 88 88 0 0 1 ${cx + 88} ${cy}" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 4" stroke-width="1.2"/>
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 92}" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3" stroke-width="1.2"/>
          <text x="${cx}" y="${cy - 98}" text-anchor="middle" fill="currentColor" opacity="0.5" font-size="9.5">90°</text>
          <line x1="${cx}" y1="${cy}" x2="${cx + rRay}" y2="${cy}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeCol}" stroke-width="2.6" stroke-linecap="round"/>
          ${rightBox}
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>
          <text x="${lblX.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" fill="${strokeCol}" font-size="12" font-weight="700">${deg}°</text>
          <text x="180" y="144" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="11" font-weight="600">${isAns ? kind : 'Compare with the 90° dashed line'}</text>
        </svg>`;
    }

    if (type === 'bar_chart') {
      const nums = Array.isArray(p.nums) && p.nums.length ? p.nums.map(Number) : [4, 8, 12, 16];
      const maxVal = Math.max(...nums, 1);
      const mean = nums.reduce((s, x) => s + x, 0) / nums.length;
      const baseLine = 118;
      const chartH = 82;
      const barW = 38;
      const gap = 22;
      const totalW = nums.length * barW + (nums.length - 1) * gap;
      const startX = 180 - totalW / 2;
      const meanY = baseLine - (mean / maxVal) * chartH;
      const bars = nums.map((val, i) => {
        const h = Math.max(8, (val / maxVal) * chartH);
        const x = startX + i * (barW + gap);
        const y = baseLine - h;
        return `
          <rect x="${x}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="6" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="${x + barW / 2}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">${val}</text>
          <text x="${x + barW / 2}" y="${baseLine + 14}" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9.5">D${i + 1}</text>
        `;
      }).join('');
      return `
        <svg viewBox="0 0 360 150" class="ive-visual-svg" role="img" aria-label="Bar chart of ${nums.join(', ')}">
          <line x1="${startX - 18}" y1="${baseLine}" x2="${startX + totalW + 18}" y2="${baseLine}" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/>
          ${bars}
          ${isAns ? `
            <line x1="${startX - 16}" y1="${meanY.toFixed(1)}" x2="${startX + totalW + 16}" y2="${meanY.toFixed(1)}" stroke="#34d399" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="${startX + totalW + 20}" y="${(meanY + 4).toFixed(1)}" fill="#34d399" font-size="10.5" font-weight="700">Mean ${mean}</text>
          ` : ''}
          <text x="180" y="144" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="10">${isAns ? `Sum ÷ ${nums.length} = ${mean}` : 'Find the level (mean) height across all bars'}</text>
        </svg>`;
    }

    if (type === 'rect_perimeter') {
      const L = Number(p.L) || 12;
      const B = Number(p.B) || 6;
      const ratio = Math.max(0.35, Math.min(0.75, B / Math.max(L, 1)));
      const rw = 176;
      const rh = Math.round(rw * ratio);
      const rx = 180 - rw / 2;
      const ry = 70 - rh / 2;
      const perim = 2 * (L + B);
      return `
        <svg viewBox="0 0 360 150" class="ive-visual-svg" role="img" aria-label="Rectangle ${L} cm by ${B} cm">
          <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="4" fill="rgba(56,189,248,0.12)" stroke="${isAns ? '#34d399' : '#38bdf8'}" stroke-width="${isAns ? '3' : '2'}" ${isAns ? 'stroke-dasharray="7 3"' : ''}/>
          <text x="180" y="${ry - 8}" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Length = ${L} cm</text>
          <text x="180" y="${ry + rh + 16}" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10">${L} cm</text>
          <text x="${rx - 10}" y="${ry + rh / 2 + 4}" text-anchor="end" fill="currentColor" font-size="11" font-weight="700">${B} cm</text>
          <text x="${rx + rw + 10}" y="${ry + rh / 2 + 4}" text-anchor="start" fill="currentColor" opacity="0.6" font-size="10">${B} cm</text>
          <text x="180" y="${ry + rh / 2 + 4}" text-anchor="middle" fill="${isAns ? '#34d399' : 'currentColor'}" opacity="${isAns ? '1' : '0.68'}" font-size="11.5" font-weight="700">${isAns ? `P = 2(${L}+${B}) = ${perim} cm` : 'Boundary = ?'}</text>
        </svg>`;
    }

    if (type === 'fraction_bar') {
      const num = Math.max(1, Number(p.num) || 1);
      const den = Math.max(2, Number(p.den) || 4);
      const barW = 280;
      const cellW = barW / den;
      const startX = 40;
      let cells = '';
      for (let i = 0; i < den; i++) {
        const filled = i < num;
        cells += `<rect x="${(startX + i * cellW).toFixed(1)}" y="46" width="${cellW.toFixed(1)}" height="46" fill="${filled ? 'rgba(56,189,248,0.45)' : 'rgba(148,163,184,0.08)'}" stroke="#38bdf8" stroke-width="1.6"/>`;
      }
      const pct = Math.round((num / den) * 100);
      return `
        <svg viewBox="0 0 360 132" class="ive-visual-svg" role="img" aria-label="Fraction bar ${num} out of ${den}">
          <text x="180" y="30" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">${num} / ${den} shaded</text>
          ${cells}
          <text x="40" y="109" text-anchor="start" fill="currentColor" opacity="0.6" font-size="10">0%</text>
          <text x="180" y="109" text-anchor="middle" fill="${isAns ? '#34d399' : 'currentColor'}" opacity="${isAns ? '1' : '0.6'}" font-size="11" font-weight="700">${isAns ? `${pct}%` : '50%'}</text>
          <text x="320" y="109" text-anchor="end" fill="currentColor" opacity="0.6" font-size="10">100%</text>
        </svg>`;
    }

    if (type === 'number_line_int') {
      const start = Number(p.start);
      const move = Number(p.move);
      const res = start + move;
      const minV = Math.min(start, res) - 2;
      const maxV = Math.max(start, res) + 2;
      const span = Math.max(4, maxV - minV);
      const xOf = (v) => 34 + ((v - minV) / span) * 292;
      let ticks = '';
      for (let v = minV; v <= maxV; v++) {
        const x = xOf(v);
        const isZero = v === 0;
        const showLbl = span <= 14 || v === start || v === 0 || (isAns && v === res) || v % 2 === 0;
        ticks += `<line x1="${x.toFixed(1)}" y1="${isZero ? 72 : 76}" x2="${x.toFixed(1)}" y2="${isZero ? 92 : 88}" stroke="${isZero ? '#fbbf24' : 'currentColor'}" stroke-opacity="${isZero ? '0.95' : '0.55'}" stroke-width="${isZero ? '2' : '1.2'}"/>`;
        if (showLbl) {
          ticks += `<text x="${x.toFixed(1)}" y="106" text-anchor="middle" fill="${isZero ? '#fbbf24' : 'currentColor'}" opacity="${isZero ? '1' : '0.78'}" font-size="9.5" font-weight="${v === start || (isAns && v === res) ? '700' : '500'}">${v}</text>`;
        }
      }
      const sx = xOf(start);
      const ex = xOf(res);
      return `
        <svg viewBox="0 0 360 128" class="ive-visual-svg" role="img" aria-label="Integer number line from ${start} moving ${move} right">
          <line x1="22" y1="82" x2="338" y2="82" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
          ${ticks}
          <path d="M ${sx.toFixed(1)} 70 Q ${((sx + ex) / 2).toFixed(1)} 20 ${ex.toFixed(1)} 68" fill="none" stroke="${isAns ? '#34d399' : '#38bdf8'}" stroke-width="2.4" stroke-linecap="round"/>
          <polygon points="${ex.toFixed(1)},72 ${(ex - 6).toFixed(1)},62 ${(ex + 5).toFixed(1)},63" fill="${isAns ? '#34d399' : '#38bdf8'}"/>
          <text x="${((sx + ex) / 2).toFixed(1)}" y="34" text-anchor="middle" fill="${isAns ? '#34d399' : '#38bdf8'}" font-size="11.5" font-weight="700">+${move} steps →</text>
          <circle cx="${sx.toFixed(1)}" cy="82" r="5" fill="#fb7185"/>
          <circle cx="${ex.toFixed(1)}" cy="82" r="5" fill="${isAns ? '#34d399' : '#38bdf8'}"/>
          <text x="180" y="122" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="10.5" font-weight="600">${isAns ? `(${start}) + ${move} = ${res}` : `Start at ${start}, jump +${move}`}</text>
        </svg>`;
    }

    if (type === 'broken_ruler') {
      const s = parseFloat(p.startCm) || 2.0;
      const e = parseFloat(p.endCm) || 11.0;
      const trueLen = (e - s).toFixed(1);
      return `
        <svg viewBox="0 0 360 128" class="ive-visual-svg" role="img" aria-label="Broken ruler from ${s} cm to ${e} cm">
          <rect x="64" y="34" width="212" height="18" rx="3" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>
          <polygon points="276,34 294,43 276,52" fill="#fed7aa" stroke="#d97706" stroke-width="1"/>
          <polygon points="288,40 294,43 288,46" fill="#334155"/>
          <line x1="64" y1="52" x2="64" y2="70" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/>
          <line x1="294" y1="52" x2="294" y2="70" stroke="#34d399" stroke-width="1.8" stroke-dasharray="3 2"/>
          <path d="M 30 68 L 330 68 L 330 100 L 30 100 L 36 89 L 27 80 Z" fill="rgba(148,163,184,0.2)" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>
          <line x1="64" y1="68" x2="64" y2="83" stroke="#fb7185" stroke-width="2"/>
          <text x="64" y="95" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">${s} cm</text>
          <line x1="294" y1="68" x2="294" y2="83" stroke="#34d399" stroke-width="2"/>
          <text x="294" y="95" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">${e} cm</text>
          <line x1="64" y1="22" x2="294" y2="22" stroke="${isAns ? '#34d399' : '#38bdf8'}" stroke-width="1.8"/>
          <text x="179" y="17" text-anchor="middle" fill="${isAns ? '#34d399' : '#38bdf8'}" font-size="11" font-weight="700">${isAns ? `${e} − ${s} = ${trueLen} cm` : 'True length = ?'}</text>
        </svg>`;
    }

    if (type === 'thermometer') {
      if (p.sub === 'least_count') {
        const divs = Math.max(2, Number(p.divs) || 10);
        const startX = 56;
        const endX = 304;
        const w = endX - startX;
        let ticks = '';
        for (let i = 0; i <= divs; i++) {
          const x = startX + (i / divs) * w;
          const major = i === 0 || i === divs || i === Math.floor(divs / 2);
          ticks += `<line x1="${x.toFixed(1)}" y1="${major ? 50 : 58}" x2="${x.toFixed(1)}" y2="76" stroke="${major ? 'currentColor' : '#38bdf8'}" stroke-width="${major ? '2' : '1.2'}"/>`;
        }
        return `
          <svg viewBox="0 0 360 120" class="ive-visual-svg" role="img" aria-label="Thermometer scale with ${divs} divisions between 10 and 30 C">
            <rect x="44" y="54" width="272" height="22" rx="11" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
            ${ticks}
            <text x="${startX}" y="94" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">10 °C</text>
            <text x="${endX}" y="94" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">30 °C</text>
            <text x="180" y="34" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">${divs} equal divisions (span = 20 °C)</text>
            <text x="180" y="112" text-anchor="middle" fill="${isAns ? '#34d399' : 'currentColor'}" opacity="${isAns ? '1' : '0.7'}" font-size="10.5" font-weight="600">${isAns ? `20 ÷ ${divs} = ${(20 / divs).toFixed(1)} °C per mark` : '1 small mark = ? °C'}</text>
          </svg>`;
      }
      const c = Number(p.c) || 25;
      const pct = Math.max(0.1, Math.min(0.95, c / 60));
      const mercW = Math.round(pct * 220);
      return `
        <svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Thermometer showing ${c} degrees Celsius">
          <circle cx="58" cy="54" r="20" fill="#ef4444" opacity="0.9"/>
          <rect x="70" y="42" width="242" height="24" rx="12" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5"/>
          <rect x="68" y="48" width="${mercW}" height="12" rx="6" fill="#ef4444"/>
          <text x="${Math.min(286, 68 + mercW)}" y="34" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">${c} °C</text>
          <text x="180" y="88" text-anchor="middle" fill="${isAns ? '#34d399' : 'currentColor'}" opacity="${isAns ? '1' : '0.75'}" font-size="11" font-weight="600">${isAns ? `${c} + 273.15 = ${(c + 273.15).toFixed(2)} K` : 'T(K) = T(°C) + 273.15'}</text>
        </svg>`;
    }

    if (type === 'longitude_globe') {
      const deg = Number(p.deg) || 30;
      const isEast = p.dir === 'E';
      const hrs = Math.round(deg / 15);
      const targetX = isEast ? 236 : 124;
      const targetTime = isEast ? `${hrs}:00 PM` : `${12 - hrs}:00 AM`;
      return `
        <svg viewBox="0 0 360 132" class="ive-visual-svg" role="img" aria-label="Globe showing ${deg} degrees ${p.dir} from Greenwich">
          <circle cx="180" cy="60" r="46" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6"/>
          <line x1="180" y1="14" x2="180" y2="106" stroke="#fbbf24" stroke-width="2"/>
          <ellipse cx="180" cy="60" rx="22" ry="46" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"/>
          <path d="M 180 60 L ${targetX} 60" stroke="${isAns ? '#34d399' : '#fb7185'}" stroke-width="2.4"/>
          <circle cx="180" cy="60" r="4" fill="#fbbf24"/>
          <circle cx="${targetX}" cy="60" r="4.5" fill="${isAns ? '#34d399' : '#fb7185'}"/>
          <text x="180" y="120" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">0° Greenwich (12:00 PM)</text>
          <text x="${isEast ? 292 : 68}" y="64" text-anchor="middle" fill="${isAns ? '#34d399' : '#fb7185'}" font-size="11" font-weight="700">${deg}°${p.dir}</text>
          <text x="${isEast ? 292 : 68}" y="80" text-anchor="middle" fill="currentColor" opacity="0.82" font-size="10">${isAns ? targetTime : (isEast ? 'Ahead (+)' : 'Behind (−)')}</text>
        </svg>`;
    }

    if (type === 'timeline_bce_ce') {
      const bce = Number(p.bce) || 300;
      const ce = Number(p.ce) || 200;
      const diff = bce + ce - 1;
      return `
        <svg viewBox="0 0 360 116" class="ive-visual-svg" role="img" aria-label="Historical timeline from ${bce} BCE to ${ce} CE">
          <line x1="26" y1="60" x2="334" y2="60" stroke="currentColor" stroke-opacity="0.45" stroke-width="2.2"/>
          <line x1="180" y1="38" x2="180" y2="82" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
          <text x="180" y="30" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">No Year 0</text>
          <text x="180" y="96" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="9">1 BCE | 1 CE</text>
          <circle cx="78" cy="60" r="6" fill="#fb7185"/>
          <text x="78" y="46" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">${bce} BCE</text>
          <circle cx="282" cy="60" r="6" fill="#34d399"/>
          <text x="282" y="46" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">${ce} CE</text>
          <line x1="78" y1="76" x2="282" y2="76" stroke="${isAns ? '#34d399' : '#38bdf8'}" stroke-width="1.8"/>
          <text x="180" y="110" text-anchor="middle" fill="${isAns ? '#34d399' : 'currentColor'}" opacity="${isAns ? '1' : '0.78'}" font-size="10.5" font-weight="700">${isAns ? `${bce} + ${ce} − 1 = ${diff} yrs` : 'Span = ? years'}</text>
        </svg>`;
    }

    return '';
  }

  function resolveConceptVisual(subjectId, chapterNum, text, conceptId) {
    const ch = Number(chapterNum) || 0;
    const t = String(text || '').toLowerCase();

    // 0. Topic-specific image override (e.g. Herb/Shrub/Tree questions under s2-plants)
    if (subjectId === 'SCIENCE' && ch === 2 && /\b(herb|herbs|shrub|shrubs|tree|trees|mint|coriander|rose|woody stem|thick trunk|bushy)\b/.test(t) && CONCEPT_VISUALS['s2-herbs-shrubs']) {
      return getByConceptId('s2-herbs-shrubs');
    }

    // 1. Exact 1:1 micro-conceptId match (highest precision)
    if (conceptId && CONCEPT_VISUALS[conceptId]) {
      return getByConceptId(conceptId);
    }

    // 2. Keyword fallback for legacy/blueprint questions without conceptId
    if (subjectId === 'SCIENCE') {
      if (ch === 13) {
        if (/pinhole|inverted/.test(t) && CONCEPT_VISUALS['s13-pinhole']) return getByConceptId('s13-pinhole');
        return getByConceptId('s13-shadow');
      }
      if (ch === 1) return getByConceptId(/everywhere|kitchen|daily/.test(t) ? 's1-everywhere' : 's1-method');
      if (ch === 2) {
        if (/desert|cactus|mountain|pine|aquatic|lotus|adapt|habitat/.test(t)) return getByConceptId('s2-habitat');
        if (/animal|bird|fish|wing|fin|vertebrate/.test(t)) return getByConceptId('s2-animals');
        if (/biodivers|variet|ecosystem/.test(t)) return getByConceptId('s2-biodiversity');
        return getByConceptId('s2-plants');
      }
      if (ch === 3) {
        if (/iodine|starch|copper|violet|oily|test/.test(t)) return getByConceptId('s3-tests');
        if (/scurvy|rickets|goitre|beriberi|anaemia|night blind|deficienc|balanced/.test(t)) return getByConceptId('s3-balanced');
        if (/millet|ragi|jowar|bajra/.test(t)) return getByConceptId('s3-millets');
        return getByConceptId('s3-nutrients');
      }
      if (ch === 4) {
        if (/compass|direction|suspend|north-south/.test(t)) return getByConceptId('s4-compass');
        if (/magnetic|non-magnetic|iron|nickel|cobalt|wood|plastic/.test(t)) return getByConceptId('s4-materials');
        return getByConceptId('s4-poles');
      }
      if (ch === 5) {
        if (/motion|linear|circular|rotat|oscillat|pendulum/.test(t)) return getByConceptId('s5-motion');
        if (/parallax|eye|zero|correct|ruler/.test(t)) return getByConceptId('s5-measure');
        return getByConceptId('s5-units');
      }
      if (ch === 6) {
        if (/matter|mass|volume|space/.test(t)) return getByConceptId('s6-matter');
        if (/classif|group|sort/.test(t)) return getByConceptId('s6-classify');
        return getByConceptId('s6-properties');
      }
      if (ch === 7) return getByConceptId(/clinical|kink|lab|thermometer|35|42|110/.test(t) ? 's7-thermometers' : 's7-temp');
      if (ch === 8) {
        if (/cycle|cloud|rain|precipit/.test(t)) return getByConceptId('s8-cycle');
        if (/evap|cool|matka|wind|surface/.test(t)) return getByConceptId('s8-evap');
        return getByConceptId('s8-states');
      }
      if (ch === 9) {
        if (/sediment|decant|filtrat|funnel|filter/.test(t)) return getByConceptId('s9-liquids');
        if (/churn|butter|salt|magnet/.test(t)) return getByConceptId('s9-other');
        return getByConceptId('s9-grains');
      }
      if (ch === 10) {
        if (/germinat|seed|sprout/.test(t)) return getByConceptId('s10-germination');
        if (/frog|tadpole|mosquito|life cycle|larva|pupa/.test(t)) return getByConceptId('s10-lifecycle');
        return getByConceptId('s10-living');
      }
      if (ch === 11) return getByConceptId(/renew|coal|petroleum|fossil|exhaust/.test(t) ? 's11-renewable' : 's11-resources');
      if (ch === 12) {
        if (/pole star|dhruva|saptarishi|orion|constellation/.test(t)) return getByConceptId('s12-stars');
        if (/galax|milky way|universe/.test(t)) return getByConceptId('s12-universe');
        return getByConceptId('s12-solar');
      }
    }

    if (subjectId === 'MATH') {
      if (ch === 1) return getByConceptId(/shape|polygon|triangle/.test(t) ? 'm1-shapes' : 'm1-sequences');
      if (ch === 2) return getByConceptId(/ray|segment|point|line/.test(t) ? 'm2-point-line' : (/protractor|degree/.test(t) ? 'm2-measure' : 'm2-types'));
      if (ch === 3) return getByConceptId(/collatz/.test(t) ? 'm3-collatz' : (/kaprekar|palindrome|digit/.test(t) ? 'm3-digits' : 'm3-estimate'));
      if (ch === 4) return getByConceptId(/pictograph/.test(t) ? 'm4-pictograph' : (/bar/.test(t) ? 'm4-bargraph' : 'm4-organise'));
      if (ch === 5) return getByConceptId(/divisib/.test(t) ? 'm5-divisibility' : (/factor/.test(t) ? 'm5-factorise' : (/co-prime|coprime/.test(t) ? 'm5-coprime' : 'm5-primes')));
      if (ch === 6) return getByConceptId(/triangle/.test(t) ? 'm6-triangle' : (/area/.test(t) ? 'm6-area' : 'm6-perimeter'));
      if (ch === 7) return getByConceptId(/equival/.test(t) ? 'm7-equivalent' : (/number line|mixed/.test(t) ? 'm7-numberline' : 'm7-units'));
      if (ch === 8) return getByConceptId(/diagonal/.test(t) ? 'm8-diagonals' : (/equidist|bisect/.test(t) ? 'm8-equidistant' : (/square|rect/.test(t) ? 'm8-rect' : 'm8-circle')));
      if (ch === 9) return getByConceptId(/rotat|turn/.test(t) ? 'm9-rotation' : 'm9-line');
      if (ch === 10) return getByConceptId(/token|add|subtract/.test(t) ? 'm10-tokens' : (/negative|below/.test(t) ? 'm10-negative' : 'm10-integers'));
    }

    if (subjectId === 'SSC' && ch >= 1 && ch <= 16) {
      const sscMap = {
        1: 'ssc1-grid', 2: 'ssc2-oceans', 3: 'ssc3-landforms', 4: 'ssc4-timeline',
        5: 'ssc5-bharat', 6: 'ssc6-harappa', 7: 'ssc7-roots', 8: 'ssc8-unity',
        9: 'ssc9-family', 10: 'ssc10-democracy', 11: 'ssc11-rural', 12: 'ssc12-urban',
        13: 'ssc13-work', 14: 'ssc14-sectors', 15: 'ssc15-glossary', 16: 'ssc16-preamble'
      };
      return getByConceptId(sscMap[ch]);
    }

    return null;
  }

  function renderQuizVisual(spec, mode = 'prompt') {
    if (!spec) return '';
    let mediaHtml = '';
    if (spec.kind === 'concept') {
      const entry = CONCEPT_VISUALS[spec.key];
      if (entry && entry.img) {
        mediaHtml = `<img class="ive-visual-img" src="${esc(entry.img)}" alt="${esc(entry.alt || entry.caption || 'Concept diagram')}" loading="lazy" decoding="async" />`;
      } else if (entry && entry.svg) {
        mediaHtml = entry.svg;
      }
    } else {
      mediaHtml = renderParametricSvg(spec.type, spec.params || {}, mode);
    }
    if (!mediaHtml) return '';
    const isImg = Boolean(spec.kind === 'concept' && CONCEPT_VISUALS[spec.key] && CONCEPT_VISUALS[spec.key].img);
    const caption = spec.caption ? `<span class="ive-visual-caption">${esc(spec.caption)}</span>` : '';
    if (isImg) {
      return `
      <div class="ive-quiz-visual-card is-img ${mode === 'answer' ? 'is-answer' : ''}">
        <div class="ive-visual-img-frame">
          ${mediaHtml}
          <button type="button" class="ive-visual-zoom-fab" onclick="DevamVisuals.openZoom(this.closest('.ive-quiz-visual-card'))" aria-label="Expand image" title="Expand image">⤢</button>
        </div>
        ${caption ? `<div class="ive-visual-img-cap">${caption}</div>` : ''}
      </div>`;
    }
    return `
      <div class="ive-quiz-visual-card ${mode === 'answer' ? 'is-answer' : ''}">
        <div class="ive-visual-svg-wrap">${mediaHtml}</div>
        <div class="ive-visual-foot">
          ${caption}
          <button type="button" class="ive-visual-zoom-btn" onclick="DevamVisuals.openZoom(this.closest('.ive-quiz-visual-card'))" aria-label="Expand diagram" title="Expand diagram">⤢</button>
        </div>
      </div>`;
  }

  function openZoom(cardEl) {
    if (!cardEl) return;
    const imgEl = cardEl.querySelector('img');
    const svgEl = cardEl.querySelector('svg');
    if (!imgEl && !svgEl) return;
    let modal = document.getElementById('iveVisualZoomModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'iveVisualZoomModal';
      modal.className = 'ive-visual-zoom-modal';
      modal.innerHTML = `
        <div class="ive-visual-zoom-sheet" role="dialog" aria-modal="true" aria-label="Expanded Diagram">
          <button type="button" class="ive-visual-zoom-close" aria-label="Close diagram">✕</button>
          <div class="ive-visual-zoom-body"></div>
        </div>`;
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.ive-visual-zoom-close')) {
          modal.classList.remove('open');
        }
      });
      document.body.appendChild(modal);
    }
    const body = modal.querySelector('.ive-visual-zoom-body');
    const cap = cardEl.querySelector('.ive-visual-caption');
    const mediaOut = imgEl
      ? `<img class="ive-visual-zoom-img" src="${esc(imgEl.getAttribute('src') || '')}" alt="${esc(imgEl.getAttribute('alt') || '')}" />`
      : svgEl.outerHTML;
    body.innerHTML = mediaOut + (cap ? `<div class="ive-visual-zoom-cap">${esc(cap.textContent)}</div>` : '');
    modal.classList.add('open');
  }

  window.DevamVisuals = {
    registerConceptVisuals,
    getByConceptId,
    resolveConceptVisual,
    renderQuizVisual,
    openZoom
  };
})();
