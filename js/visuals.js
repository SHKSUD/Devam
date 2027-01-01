// ---------------------------------------------------------------------------
// OFFLINE INLINE-SVG VISUAL ENGINE FOR QUIZZES (Math, Science, Social Science)
// Zero external dependencies, theme-safe, supports dynamic parametric diagrams
// and concept diagrams revealed inline or on Hint / Answer.
// ---------------------------------------------------------------------------
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
          <!-- Pencil -->
          <rect x="64" y="34" width="212" height="18" rx="3" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>
          <polygon points="276,34 294,43 276,52" fill="#fed7aa" stroke="#d97706" stroke-width="1"/>
          <polygon points="288,40 294,43 288,46" fill="#334155"/>
          <!-- Dashed guides -->
          <line x1="64" y1="52" x2="64" y2="70" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/>
          <line x1="294" y1="52" x2="294" y2="70" stroke="#34d399" stroke-width="1.8" stroke-dasharray="3 2"/>
          <!-- Broken Ruler body -->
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
      const modeSub = p.sub || 'kelvin';
      if (modeSub === 'least_count') {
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

  function renderConceptSvg(key) {
    const map = {
      sci_method: `
        <svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Scientific Method Flowchart">
          <rect x="6" y="26" width="62" height="44" rx="10" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.5"/>
          <text x="37" y="46" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">1. Observe</text>
          <text x="37" y="60" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Notice</text>
          <line x1="68" y1="48" x2="82" y2="48" stroke="#34d399" stroke-width="2"/>
          <rect x="82" y="26" width="62" height="44" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="113" y="46" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">2. Ask</text>
          <text x="113" y="60" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Why?</text>
          <line x1="144" y1="48" x2="158" y2="48" stroke="#38bdf8" stroke-width="2"/>
          <rect x="158" y="26" width="62" height="44" rx="10" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="1.5"/>
          <text x="189" y="46" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">3. Predict</text>
          <text x="189" y="60" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Guess</text>
          <line x1="220" y1="48" x2="234" y2="48" stroke="#a78bfa" stroke-width="2"/>
          <rect x="234" y="26" width="56" height="44" rx="10" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
          <text x="262" y="46" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">4. Test</text>
          <text x="262" y="60" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Fair test</text>
          <line x1="290" y1="48" x2="302" y2="48" stroke="#fbbf24" stroke-width="2"/>
          <rect x="302" y="26" width="52" height="44" rx="10" fill="rgba(251,113,133,0.16)" stroke="#fb7185" stroke-width="1.5"/>
          <text x="328" y="46" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">5. Learn</text>
          <text x="328" y="60" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Result</text>
        </svg>`,
      sci_venation: `
        <svg viewBox="0 0 360 124" class="ive-visual-svg" role="img" aria-label="Reticulate vs Parallel Venation and Roots">
          <rect x="8" y="8" width="166" height="108" rx="12" fill="rgba(52,211,153,0.09)" stroke="rgba(52,211,153,0.45)" stroke-width="1.2"/>
          <text x="91" y="25" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Reticulate + Taproot</text>
          <ellipse cx="62" cy="62" rx="22" ry="29" fill="rgba(16,185,129,0.24)" stroke="#34d399" stroke-width="1.5"/>
          <line x1="62" y1="35" x2="62" y2="91" stroke="#34d399" stroke-width="1.4"/>
          <line x1="62" y1="50" x2="46" y2="44" stroke="#34d399" stroke-width="1"/>
          <line x1="62" y1="50" x2="78" y2="44" stroke="#34d399" stroke-width="1"/>
          <line x1="62" y1="68" x2="45" y2="61" stroke="#34d399" stroke-width="1"/>
          <line x1="62" y1="68" x2="79" y2="61" stroke="#34d399" stroke-width="1"/>
          <line x1="128" y1="40" x2="128" y2="94" stroke="#fbbf24" stroke-width="2.6"/>
          <line x1="128" y1="56" x2="112" y2="66" stroke="#fbbf24" stroke-width="1.3"/>
          <line x1="128" y1="65" x2="146" y2="75" stroke="#fbbf24" stroke-width="1.3"/>
          <text x="91" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">Mango, Pea, Hibiscus</text>
          <rect x="186" y="8" width="166" height="108" rx="12" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.45)" stroke-width="1.2"/>
          <text x="269" y="25" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Parallel + Fibrous</text>
          <ellipse cx="238" cy="62" rx="16" ry="30" fill="rgba(14,165,233,0.24)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="238" y1="33" x2="238" y2="91" stroke="#38bdf8" stroke-width="1.2"/>
          <line x1="230" y1="39" x2="230" y2="85" stroke="#38bdf8" stroke-width="1"/>
          <line x1="246" y1="39" x2="246" y2="85" stroke="#38bdf8" stroke-width="1"/>
          <line x1="306" y1="42" x2="288" y2="90" stroke="#fbbf24" stroke-width="1.5"/>
          <line x1="306" y1="42" x2="299" y2="94" stroke="#fbbf24" stroke-width="1.5"/>
          <line x1="306" y1="42" x2="313" y2="94" stroke="#fbbf24" stroke-width="1.5"/>
          <line x1="306" y1="42" x2="324" y2="90" stroke="#fbbf24" stroke-width="1.5"/>
          <text x="269" y="106" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">Grass, Wheat, Maize</text>
        </svg>`,
      sci_nutrients: `
        <svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Balanced Diet Nutrients">
          <rect x="8" y="8" width="80" height="94" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.4"/>
          <text x="48" y="32" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Carbs</text>
          <text x="48" y="49" text-anchor="middle" fill="#fbbf24" font-size="9">Energy</text>
          <text x="48" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Rice, Wheat</text>
          <text x="48" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Potato</text>
          <rect x="96" y="8" width="80" height="94" rx="12" fill="rgba(251,113,133,0.12)" stroke="#fb7185" stroke-width="1.4"/>
          <text x="136" y="32" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Proteins</text>
          <text x="136" y="49" text-anchor="middle" fill="#fb7185" font-size="9">Growth</text>
          <text x="136" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Dal, Milk</text>
          <text x="136" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Eggs, Paneer</text>
          <rect x="184" y="8" width="80" height="94" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="224" y="32" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Fats</text>
          <text x="224" y="49" text-anchor="middle" fill="#38bdf8" font-size="9">Stored Energy</text>
          <text x="224" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Ghee, Nuts</text>
          <text x="224" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Oil, Butter</text>
          <rect x="272" y="8" width="80" height="94" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.4"/>
          <text x="312" y="32" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Vit. &amp; Min.</text>
          <text x="312" y="49" text-anchor="middle" fill="#34d399" font-size="9">Protection</text>
          <text x="312" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Fruits</text>
          <text x="312" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Green Veg.</text>
        </svg>`,
      sci_magnets: `
        <svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Magnet Poles Attract and Repel">
          <rect x="10" y="10" width="162" height="88" rx="12" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.45)" stroke-width="1.2"/>
          <text x="91" y="28" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Unlike Poles Attract</text>
          <rect x="28" y="44" width="28" height="26" rx="4" fill="#ef4444"/><text x="42" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="56" y="44" width="28" height="26" rx="4" fill="#3b82f6"/><text x="70" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="91" y="61" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">→←</text>
          <rect x="98" y="44" width="28" height="26" rx="4" fill="#ef4444"/><text x="112" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="126" y="44" width="28" height="26" rx="4" fill="#3b82f6"/><text x="140" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="91" y="86" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">S pulls N together</text>
          <rect x="188" y="10" width="162" height="88" rx="12" fill="rgba(251,113,133,0.08)" stroke="rgba(251,113,133,0.45)" stroke-width="1.2"/>
          <text x="269" y="28" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Like Poles Repel</text>
          <rect x="206" y="44" width="28" height="26" rx="4" fill="#3b82f6"/><text x="220" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <rect x="234" y="44" width="28" height="26" rx="4" fill="#ef4444"/><text x="248" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <text x="269" y="61" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">←→</text>
          <rect x="276" y="44" width="28" height="26" rx="4" fill="#ef4444"/><text x="290" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>
          <rect x="304" y="44" width="28" height="26" rx="4" fill="#3b82f6"/><text x="318" y="61" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>
          <text x="269" y="86" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">N pushes N away</text>
        </svg>`,
      sci_transparency: `
        <svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Transparent, Translucent and Opaque light rays">
          <rect x="8" y="10" width="108" height="88" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="62" y="28" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Transparent</text>
          <line x1="22" y1="54" x2="102" y2="54" stroke="#fbbf24" stroke-width="2.4"/>
          <rect x="58" y="38" width="8" height="32" fill="rgba(56,189,248,0.35)" stroke="#38bdf8"/>
          <text x="62" y="86" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Clear glass, water</text>
          <rect x="126" y="10" width="108" height="88" rx="10" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" stroke-width="1.2"/>
          <text x="180" y="28" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Translucent</text>
          <line x1="140" y1="54" x2="176" y2="54" stroke="#fbbf24" stroke-width="2.4"/>
          <line x1="184" y1="54" x2="220" y2="54" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.7"/>
          <rect x="176" y="38" width="8" height="32" fill="rgba(167,139,250,0.55)" stroke="#a78bfa"/>
          <text x="180" y="86" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Frosted glass, oil paper</text>
          <rect x="244" y="10" width="108" height="88" rx="10" fill="rgba(251,113,133,0.08)" stroke="#fb7185" stroke-width="1.2"/>
          <text x="298" y="28" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Opaque</text>
          <line x1="258" y1="54" x2="294" y2="54" stroke="#fbbf24" stroke-width="2.4"/>
          <rect x="294" y="38" width="10" height="32" fill="#475569" stroke="#fb7185"/>
          <text x="298" y="86" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Wood, wall, metal</text>
        </svg>`,
      sci_water_states: `
        <svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="States of Water">
          <rect x="10" y="26" width="90" height="52" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="55" y="49" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Solid (Ice)</text>
          <text x="55" y="64" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Fixed shape</text>
          <line x1="100" y1="43" x2="134" y2="43" stroke="#fbbf24" stroke-width="2"/>
          <text x="117" y="37" text-anchor="middle" fill="#fbbf24" font-size="8">Melt</text>
          <line x1="134" y1="62" x2="100" y2="62" stroke="#38bdf8" stroke-width="2"/>
          <text x="117" y="76" text-anchor="middle" fill="#38bdf8" font-size="8">Freeze</text>
          <rect x="135" y="26" width="90" height="52" rx="12" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.5"/>
          <text x="180" y="49" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Liquid</text>
          <text x="180" y="64" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Flows, fits jar</text>
          <line x1="225" y1="43" x2="259" y2="43" stroke="#fbbf24" stroke-width="2"/>
          <text x="242" y="37" text-anchor="middle" fill="#fbbf24" font-size="8">Boil / Evap.</text>
          <line x1="259" y1="62" x2="225" y2="62" stroke="#a78bfa" stroke-width="2"/>
          <text x="242" y="76" text-anchor="middle" fill="#a78bfa" font-size="8">Condense</text>
          <rect x="260" y="26" width="90" height="52" rx="12" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="1.5"/>
          <text x="305" y="49" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Vapour</text>
          <text x="305" y="64" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Spreads freely</text>
        </svg>`,
      sci_separation: `
        <svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Separation methods overview">
          <rect x="8" y="12" width="80" height="78" rx="10" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.3"/>
          <text x="48" y="34" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Winnowing</text>
          <text x="48" y="54" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Wind lifts</text>
          <text x="48" y="68" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">light husk</text>
          <rect x="96" y="12" width="80" height="78" rx="10" fill="rgba(251,191,36,0.1)" stroke="#fbbf24" stroke-width="1.3"/>
          <text x="136" y="34" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Sieving</text>
          <text x="136" y="54" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Mesh sorts</text>
          <text x="136" y="68" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">by size</text>
          <rect x="184" y="12" width="80" height="78" rx="10" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="1.3"/>
          <text x="224" y="34" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="700">Filtration</text>
          <text x="224" y="54" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Filter traps</text>
          <text x="224" y="68" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">insoluble solid</text>
          <rect x="272" y="12" width="80" height="78" rx="10" fill="rgba(167,139,250,0.1)" stroke="#a78bfa" stroke-width="1.3"/>
          <text x="312" y="34" text-anchor="middle" fill="#a78bfa" font-size="9.5" font-weight="700">Evaporation</text>
          <text x="312" y="54" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Recovers</text>
          <text x="312" y="68" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">dissolved salt</text>
        </svg>`,
      sci_solar: `
        <svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Solar System planet order">
          <circle cx="24" cy="50" r="18" fill="#fbbf24"/>
          <circle cx="64" cy="50" r="4.5" fill="#94a3b8"/>
          <circle cx="92" cy="50" r="7" fill="#f59e0b"/>
          <circle cx="124" cy="50" r="7.5" fill="#38bdf8"/>
          <circle cx="154" cy="50" r="5.5" fill="#ef4444"/>
          <circle cx="196" cy="50" r="14" fill="#d97706"/>
          <ellipse cx="242" cy="50" rx="22" ry="6" fill="none" stroke="#fde68a" stroke-width="2"/>
          <circle cx="242" cy="50" r="10.5" fill="#eab308"/>
          <circle cx="288" cy="50" r="8" fill="#67e8f9"/>
          <circle cx="326" cy="50" r="7.8" fill="#3b82f6"/>
          <text x="24" y="84" text-anchor="middle" fill="#fbbf24" font-size="8">Sun</text>
          <text x="64" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Mer</text>
          <text x="92" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Ven</text>
          <text x="124" y="84" text-anchor="middle" fill="#38bdf8" font-size="7.5" font-weight="700">Earth</text>
          <text x="154" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Mars</text>
          <text x="196" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Jup</text>
          <text x="242" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Sat</text>
          <text x="288" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Ura</text>
          <text x="326" y="84" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="7.5">Nep</text>
        </svg>`,
      sci_shadow: `
        <svg viewBox="0 0 360 110" class="ive-visual-svg" role="img" aria-label="Shadow formation with light source, opaque object and screen">
          <circle cx="44" cy="54" r="14" fill="#fbbf24"/>
          <line x1="58" y1="46" x2="174" y2="34" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="58" y1="62" x2="174" y2="74" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="174" y1="34" x2="300" y2="20" stroke="#fbbf24" stroke-width="1.2" opacity="0.5"/>
          <line x1="174" y1="74" x2="300" y2="88" stroke="#fbbf24" stroke-width="1.2" opacity="0.5"/>
          <rect x="168" y="34" width="12" height="40" rx="2" fill="#64748b" stroke="#cbd5e1" stroke-width="1.2"/>
          <rect x="298" y="14" width="10" height="80" rx="2" fill="rgba(148,163,184,0.22)" stroke="currentColor" stroke-opacity="0.4"/>
          <rect x="298" y="20" width="10" height="68" fill="#0f172a"/>
          <text x="44" y="92" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Light Source</text>
          <text x="174" y="92" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Opaque Object</text>
          <text x="303" y="104" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Shadow</text>
        </svg>`,
      math_circle: `
        <svg viewBox="0 0 360 124" class="ive-visual-svg" role="img" aria-label="Circle showing center, radius and diameter">
          <circle cx="180" cy="60" r="46" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="2"/>
          <line x1="134" y1="60" x2="226" y2="60" stroke="#34d399" stroke-width="2"/>
          <line x1="180" y1="60" x2="213" y2="27" stroke="#fbbf24" stroke-width="2.2"/>
          <circle cx="180" cy="60" r="3.5" fill="currentColor"/>
          <text x="205" y="42" fill="#fbbf24" font-size="10" font-weight="700">Radius (r)</text>
          <text x="180" y="75" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Diameter (d = 2r)</text>
          <text x="180" y="118" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9.5">Every point on the circle is distance r from center O</text>
        </svg>`,
      math_symmetry: `
        <svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Lines of symmetry in a square and triangle">
          <rect x="64" y="24" width="60" height="60" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="94" y1="14" x2="94" y2="94" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="54" y1="54" x2="134" y2="54" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="56" y1="16" x2="132" y2="92" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="132" y1="16" x2="56" y2="92" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="94" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Square: 4 lines</text>
          <polygon points="266,22 232,84 300,84" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="1.8"/>
          <line x1="266" y1="14" x2="266" y2="94" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="266" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Isosceles △: 1 line</text>
        </svg>`,
      math_primes: `
        <svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Example prime factor tree for 24">
          <circle cx="180" cy="22" r="15" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="180" y="26" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">24</text>
          <line x1="168" y1="33" x2="132" y2="54" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="192" y1="33" x2="228" y2="54" stroke="currentColor" stroke-opacity="0.45"/>
          <circle cx="132" cy="60" r="13" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.5"/>
          <text x="132" y="64" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">2</text>
          <circle cx="228" cy="60" r="13" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="228" y="64" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">12</text>
          <line x1="218" y1="70" x2="196" y2="90" stroke="currentColor" stroke-opacity="0.45"/>
          <line x1="238" y1="70" x2="260" y2="90" stroke="currentColor" stroke-opacity="0.45"/>
          <circle cx="196" cy="94" r="11" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.5"/>
          <text x="196" y="98" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">2</text>
          <text x="260" y="98" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">6 → 2×3</text>
        </svg>`,
      ssc_compass: `
        <svg viewBox="0 0 360 118" class="ive-visual-svg" role="img" aria-label="Compass Rose cardinal and intercardinal directions">
          <circle cx="180" cy="59" r="38" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.4"/>
          <line x1="180" y1="18" x2="180" y2="100" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
          <line x1="139" y1="59" x2="221" y2="59" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
          <polygon points="180,22 174,56 186,56" fill="#fb7185"/>
          <text x="180" y="13" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">N</text>
          <text x="180" y="114" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">S</text>
          <text x="232" y="63" text-anchor="start" fill="currentColor" font-size="11" font-weight="700">E</text>
          <text x="128" y="63" text-anchor="end" fill="currentColor" font-size="11" font-weight="700">W</text>
          <text x="218" y="29" text-anchor="start" fill="currentColor" opacity="0.68" font-size="9">NE</text>
          <text x="142" y="29" text-anchor="end" fill="currentColor" opacity="0.68" font-size="9">NW</text>
          <text x="218" y="94" text-anchor="start" fill="currentColor" opacity="0.68" font-size="9">SE</text>
          <text x="142" y="94" text-anchor="end" fill="currentColor" opacity="0.68" font-size="9">SW</text>
        </svg>`,
      ssc_harappa: `
        <svg viewBox="0 0 360 110" class="ive-visual-svg" role="img" aria-label="Harappan city layout: raised Citadel and Lower Town">
          <rect x="28" y="28" width="96" height="58" rx="8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
          <text x="76" y="53" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Citadel (West)</text>
          <text x="76" y="69" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Raised · Great Bath</text>
          <rect x="146" y="40" width="186" height="46" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="208" y1="40" x2="208" y2="86" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="3 2"/>
          <line x1="270" y1="40" x2="270" y2="86" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="3 2"/>
          <text x="239" y="61" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Lower Town (East)</text>
          <text x="239" y="75" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Grid streets · Covered drains</text>
        </svg>`
    };
    return map[key] || '';
  }

  function resolveConceptVisual(subjectId, chapterNum, text) {
    const ch = Number(chapterNum) || 0;
    const t = String(text || '').toLowerCase();
    if (subjectId === 'SCIENCE') {
      if (ch === 1 && /method|observ|question|predict|experiment/.test(t)) return { kind: 'concept', key: 'sci_method', reveal: 'hint', caption: 'Scientific Method' };
      if (ch === 2 || /venation|taproot|fibrous|reticulate|parallel/.test(t)) return { kind: 'concept', key: 'sci_venation', reveal: 'hint', caption: 'Leaf Venation & Root Type' };
      if (ch === 3 || /nutrient|carbohydrate|protein|vitamin|mineral|balanced diet|starch|deficiency/.test(t)) return { kind: 'concept', key: 'sci_nutrients', reveal: 'hint', caption: 'Balanced Diet Nutrients' };
      if (ch === 4 || /magnet|pole|attract|repel|compass/.test(t)) return { kind: 'concept', key: 'sci_magnets', reveal: 'hint', caption: 'Magnetic Poles Rule' };
      if (ch === 6 && /transparent|translucent|opaque|light/.test(t)) return { kind: 'concept', key: 'sci_transparency', reveal: 'hint', caption: 'Light Transmission' };
      if (ch === 8 || /evaporat|condens|freezing|melting|water vapour|states of water/.test(t)) return { kind: 'concept', key: 'sci_water_states', reveal: 'hint', caption: 'States of Water' };
      if (ch === 9 || /winnow|siev|filtrat|decant|sediment|separat|evaporation/.test(t)) return { kind: 'concept', key: 'sci_separation', reveal: 'hint', caption: 'Separation Methods' };
      if (ch === 12 || /planet|solar system|jupiter|saturn|mercury|venus|mars|neptune/.test(t)) return { kind: 'concept', key: 'sci_solar', reveal: 'hint', caption: 'Solar System Order' };
      if (ch === 13 || /shadow|opaque|pinhole|eclipse/.test(t)) return { kind: 'concept', key: 'sci_shadow', reveal: 'hint', caption: 'Shadow Geometry' };
    }
    if (subjectId === 'MATH') {
      if (ch === 5 && /prime|factor tree|composite|hcf|lcm/.test(t)) return { kind: 'concept', key: 'math_primes', reveal: 'hint', caption: 'Factor Tree Example' };
      if (ch === 8 || /radius|diameter|compass|circle/.test(t)) return { kind: 'concept', key: 'math_circle', reveal: 'hint', caption: 'Circle Parts (d = 2r)' };
      if (ch === 9 || /symmetr|mirror|reflection/.test(t)) return { kind: 'concept', key: 'math_symmetry', reveal: 'hint', caption: 'Lines of Symmetry' };
    }
    if (subjectId === 'SSC') {
      if ((ch === 1 || ch === 2) && /compass|cardinal|north|south|east|west|direction/.test(t)) return { kind: 'concept', key: 'ssc_compass', reveal: 'hint', caption: 'Cardinal Directions' };
      if (ch === 6 || /harapp|citadel|lower town|drain|indus/.test(t)) return { kind: 'concept', key: 'ssc_harappa', reveal: 'hint', caption: 'Harappan City Plan' };
    }
    return null;
  }

  function renderQuizVisual(spec, mode = 'prompt') {
    if (!spec) return '';
    const svg = spec.kind === 'concept'
      ? renderConceptSvg(spec.key)
      : renderParametricSvg(spec.type, spec.params || {}, mode);
    if (!svg) return '';
    const caption = spec.caption ? `<span class="ive-visual-caption">${esc(spec.caption)}</span>` : '';
    const uid = `vis_${Math.random().toString(36).slice(2, 8)}`;
    return `
      <div class="ive-quiz-visual-card ${mode === 'answer' ? 'is-answer' : ''}" id="${uid}">
        <div class="ive-visual-svg-wrap">${svg}</div>
        <div class="ive-visual-foot">
          ${caption}
          <button type="button" class="ive-visual-zoom-btn" onclick="DevamVisuals.openZoom(this.closest('.ive-quiz-visual-card'))" aria-label="Expand diagram" title="Expand diagram">⤢</button>
        </div>
      </div>`;
  }

  function openZoom(cardEl) {
    if (!cardEl) return;
    const svgEl = cardEl.querySelector('svg');
    if (!svgEl) return;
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
    body.innerHTML = svgEl.outerHTML + (cap ? `<div class="ive-visual-zoom-cap">${esc(cap.textContent)}</div>` : '');
    modal.classList.add('open');
  }

  // Namespace helper (no dataset arrays leaked to window.*)
  window.DevamVisuals = {
    resolveConceptVisual,
    renderQuizVisual,
    openZoom
  };
})();
