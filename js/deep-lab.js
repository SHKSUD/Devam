// FRONTIER DEEP LEARNING LAB (SpaceX / YC / Bio-Design / Civilizations)
// ---------------------------------------------------------------------------
const CRYPTO_PRIMES = [13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

function getDeepSimValues(mission) {
  if (!mission || !mission.sim || !Array.isArray(mission.sim.controls)) return {};
  const saved = appState.deepSimState[mission.id] || {};
  const out = {};
  mission.sim.controls.forEach(c => {
    out[c.key] = saved[c.key] !== undefined ? Number(saved[c.key]) : Number(c.default);
  });
  return out;
}

function computeDeepSimOutput(mission, vals) {
  if (!mission || !mission.sim) return { kpis: [], status: '', svgHtml: '' };
  const t = mission.sim.type;

  if (t === 'rocket_twr') {
    const thrust = Number(vals.thrustMN);
    const fuel = Number(vals.fuelTonnes);
    const dry = Number(vals.dryTonnes);
    const totalMass = fuel + dry;
    const weightMN = totalMass * 0.00981;
    const twr = thrust / weightMN;
    const netAccel = (twr - 1) * 9.81;
    const fuelPct = Math.round((fuel / totalMass) * 100);
    const liftoff = twr > 1.05;
    const optimal = twr >= 1.25;
    const status = optimal
      ? `🚀 LIFTOFF OPTIMAL · Net upward acceleration +${netAccel.toFixed(1)} m/s² (low gravity loss)`
      : (liftoff ? `⚠️ MARGINAL LIFTOFF · T/W ${twr.toFixed(2)} rises slowly (+${netAccel.toFixed(1)} m/s²) — wasting extra fuel fighting gravity`
      : `🛑 STUCK ON PAD · Earth pulls down ${weightMN.toFixed(1)} MN vs ${thrust.toFixed(0)} MN thrust!`);
    const ratioBar = Math.min(100, Math.round((twr / 2.5) * 100));
    return {
      status,
      tone: optimal ? 'good' : (liftoff ? 'warn' : 'bad'),
      kpis: [
        { label: 'Total Launch Mass', val: `${totalMass.toLocaleString()} t (${fuelPct}% fuel)` },
        { label: 'Downward Weight', val: `${weightMN.toFixed(1)} MN` },
        { label: 'Thrust-to-Weight (T/W)', val: `${twr.toFixed(2)}×` },
        { label: 'Net Liftoff Accel', val: `${netAccel >= 0 ? '+' : ''}${netAccel.toFixed(1)} m/s²` }
      ],
      svgHtml: `
        <svg viewBox="0 0 360 72" width="100%" style="max-width:420px;display:block;margin:8px auto 0;">
          <rect x="0" y="18" width="360" height="16" rx="8" fill="rgba(148,163,184,0.22)"/>
          <rect x="0" y="18" width="${Math.max(4, Math.round(ratioBar * 3.6))}" height="16" rx="8" fill="${optimal ? '#34D399' : (liftoff ? '#FBBF24' : '#FB7185')}"/>
          <line x1="144" y1="10" x2="144" y2="42" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3,2"/>
          <text x="144" y="58" text-anchor="middle" font-size="11" fill="currentColor">T/W = 1.0 Gravity Wall (Liftoff Threshold)</text>
        </svg>
      `
    };
  }

  if (t === 'heat_shield') {
    const v = Number(vals.entrySpeedKms);
    const thick = Number(vals.tileThicknessMm);
    const plasmaC = Math.round(28 * v * v + 120);
    const plasmaK = plasmaC + 273;
    const insulationDrop = Math.round((1 - Math.exp(-thick / 14)) * (plasmaC - 85));
    const innerC = Math.max(22, plasmaC - insulationDrop);
    const safe = innerC <= 175 && plasmaC <= 2600;
    const status = safe
      ? `🛡️ CABIN SAFE · ${thick}mm porous silica tiles drop ${plasmaC.toLocaleString()}°C plasma down to ${innerC}°C hull temp`
      : `🔥 THERMAL ALERT · Inner steel hull hits ${innerC}°C (>175°C safe structural limit) — thicken tiles or slow entry!`;
    const tileW = Math.round(24 + ((thick - 20) / 60) * 60);
    const tileX = 114;
    const tileMidX = tileX + tileW / 2;
    const hullX = tileX + tileW + 8;
    const hullW = Math.max(96, 370 - hullX);
    const hullMidX = hullX + hullW / 2;
    const plasmaGlow = Math.min(1, Math.max(0.35, (plasmaC - 400) / 2600));
    const hullCol = safe ? '#34D399' : '#FB7185';
    return {
      status,
      tone: safe ? 'good' : 'bad',
      kpis: [
        { label: 'Outer Plasma Temp', val: `${plasmaC.toLocaleString()} °C (${plasmaK.toLocaleString()} K)` },
        { label: 'Cryo Methane Inside Tank', val: '−162 °C (111 K)' },
        { label: 'Total Hull Temp Gradient', val: `${(plasmaC + 162).toLocaleString()} °C` },
        { label: 'Inner Hull Temp', val: `${innerC} °C` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 122" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <defs>
            <linearGradient id="dlPlasmaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#F97316" stop-opacity="${plasmaGlow.toFixed(2)}"/>
              <stop offset="100%" stop-color="#EF4444" stop-opacity="0.15"/>
            </linearGradient>
          </defs>
          <text x="${tileMidX.toFixed(1)}" y="15" text-anchor="middle" font-size="10" font-weight="700" fill="#38BDF8">SILICA TILE · ${thick} mm</text>
          <rect x="10" y="24" width="96" height="68" rx="10" fill="url(#dlPlasmaGrad)" stroke="#FB923C" stroke-width="1.2"/>
          <text x="58" y="53" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDBA74">SHOCK PLASMA</text>
          <text x="58" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">${plasmaC.toLocaleString()} °C</text>

          <rect x="${tileX}" y="24" width="${tileW}" height="68" rx="6" fill="rgba(148,163,184,0.22)" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,2"/>

          <rect x="${hullX}" y="24" width="${hullW}" height="68" rx="10" fill="rgba(56,189,248,0.10)" stroke="${hullCol}" stroke-width="1.8"/>
          <text x="${hullMidX.toFixed(1)}" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="${hullCol}">STEEL HULL: ${innerC} °C</text>
          <text x="${hullMidX.toFixed(1)}" y="67" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Cryo Tank: −162 °C</text>
          <text x="${hullMidX.toFixed(1)}" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="${hullCol}">${safe ? 'SAFE (≤ 175 °C)' : 'OVERHEAT (> 175 °C)'}</text>
          <text x="190" y="111" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.72">Trapped air pockets in porous silica drop ${insulationDrop.toLocaleString()} °C across ${thick} mm</text>
        </svg>
      `
    };
  }

  if (t === 'mars_window') {
    const angle = Number(vals.phaseAngleDeg);
    const missDeg = Math.abs(angle - 44);
    const hit = missDeg <= 4;
    const status = hit
      ? `🪐 OPTIMAL LAUNCH WINDOW · ${angle}° phase angle intercepts Mars smoothly along a Hohmann half-ellipse!`
      : `🛰️ ORBITAL MISS BY ${missDeg}° · Mars is ${angle < 44 ? 'behind' : 'too far ahead'} of intercept (~44° required)`;
    const radMars = ((angle - 90) * Math.PI) / 180;
    const radEarth = ((-90) * Math.PI) / 180;
    const mx = 100 + Math.cos(radMars) * 62;
    const my = 80 + Math.sin(radMars) * 62;
    const ex = 100 + Math.cos(radEarth) * 38;
    const ey = 80 + Math.sin(radEarth) * 38;
    return {
      status,
      tone: hit ? 'good' : (missDeg <= 12 ? 'warn' : 'bad'),
      kpis: [
        { label: 'Earth–Sun–Mars Angle', val: `${angle}°` },
        { label: 'Angle Type (Maths Ch 2)', val: angle < 90 ? (angle === 0 ? 'Zero' : 'Acute') : (angle === 90 ? 'Right' : (angle === 180 ? 'Straight' : 'Obtuse')) },
        { label: 'Target Hohmann Angle', val: '44° Acute' },
        { label: 'Angular Offset', val: `${missDeg}°` }
      ],
      svgHtml: `
        <svg viewBox="0 0 200 160" width="200" style="display:block;margin:6px auto 0;">
          <circle cx="100" cy="80" r="62" fill="none" stroke="rgba(251,113,133,0.45)" stroke-width="1.3" stroke-dasharray="4,3"/>
          <circle cx="100" cy="80" r="38" fill="none" stroke="rgba(56,189,248,0.5)" stroke-width="1.3"/>
          <line x1="100" y1="80" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#38BDF8" stroke-width="1.2"/>
          <line x1="100" y1="80" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#FB7185" stroke-width="1.2"/>
          <circle cx="100" cy="80" r="9" fill="#FBBF24"/>
          <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="5" fill="#38BDF8"/>
          <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5" fill="#FB7185"/>
          <text x="${ex + 8}" y="${ey + 4}" font-size="10" fill="currentColor">Earth</text>
          <text x="${mx + 7}" y="${my + 4}" font-size="10" fill="currentColor">Mars (${angle}°)</text>
        </svg>
      `
    };
  }

  if (t === 'yc_compounding') {
    const r = Number(vals.weeklyRatePct) / 100;
    const w = Number(vals.weeks);
    const expUsers = Math.round(100 * Math.pow(1 + r, w));
    const linUsers = Math.round(100 + w * (100 * r));
    const ratio = (expUsers / Math.max(1, linUsers)).toFixed(1);
    const doublingWks = Math.round(70 / Number(vals.weeklyRatePct));
    const maxY = Math.max(expUsers, linUsers, 200);
    const ptsExp = [];
    const ptsLin = [];
    for (let i = 0; i <= 12; i++) {
      const wk = (w * i) / 12;
      const x = 16 + (i / 12) * 320;
      const yE = 88 - ((100 * Math.pow(1 + r, wk)) / maxY) * 74;
      const yL = 88 - ((100 + wk * (100 * r)) / maxY) * 74;
      ptsExp.push(`${x.toFixed(1)},${yE.toFixed(1)}`);
      ptsLin.push(`${x.toFixed(1)},${yL.toFixed(1)}`);
    }
    return {
      status: `⚡ Exponential compounding beats linear growth by ${ratio}× in ${w} weeks (doubles every ~${doublingWks} weeks)!`,
      tone: 'good',
      kpis: [
        { label: 'Starting Cohort', val: '100 Users' },
        { label: 'Linear Addition Total', val: `${linUsers.toLocaleString()} Users` },
        { label: 'YC Compounding Total', val: `${expUsers.toLocaleString()} Users` },
        { label: 'Rule of 70 Doubling Time', val: `~${doublingWks} weeks` }
      ],
      svgHtml: `
        <svg viewBox="0 0 360 104" width="100%" style="max-width:420px;display:block;margin:6px auto 0;">
          <polyline fill="none" stroke="rgba(148,163,184,0.7)" stroke-width="2" stroke-dasharray="4,3" points="${ptsLin.join(' ')}"/>
          <polyline fill="none" stroke="#A855F7" stroke-width="2.8" points="${ptsExp.join(' ')}"/>
          <text x="18" y="16" font-size="10.5" fill="#A855F7" font-weight="700">Exponential ×(1 + ${vals.weeklyRatePct}%)^${w}: ${expUsers.toLocaleString()}</text>
          <text x="18" y="30" font-size="10" fill="currentColor" opacity="0.75">Linear +${vals.weeklyRatePct}/wk: ${linUsers.toLocaleString()}</text>
        </svg>
      `
    };
  }

  if (t === 'prime_lock') {
    const p = CRYPTO_PRIMES[Math.min(CRYPTO_PRIMES.length - 1, Math.max(0, Number(vals.primeIndexA)))];
    const q = CRYPTO_PRIMES[Math.min(CRYPTO_PRIMES.length - 1, Math.max(0, Number(vals.primeIndexB)))];
    const n = p * q;
    const totient = (p - 1) * (q - 1);
    const samePrime = p === q;
    const lockCol = samePrime ? '#FBBF24' : '#A855F7';
    return {
      status: samePrime
        ? `⚠️ Pick two DIFFERENT primes p ≠ q! When p = q = ${p}, √N cracks N in 1 step!`
        : `🔐 Public Lock N = ${n.toLocaleString()} sealed from secret primes ${p} × ${q} (Private Key Ring φ(N) = ${totient.toLocaleString()})`,
      tone: samePrime ? 'warn' : 'good',
      kpis: [
        { label: 'Secret Prime p', val: `${p}` },
        { label: 'Secret Prime q', val: `${q}` },
        { label: 'Public Lock N = p × q', val: `${n.toLocaleString()}` },
        { label: 'Euler Totient (p−1)(q−1)', val: `${totient.toLocaleString()}` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 108" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <rect x="10" y="18" width="112" height="62" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="1.4"/>
          <text x="66" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#38BDF8">SECRET PRIMES</text>
          <text x="66" y="63" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">p=${p}  ×  q=${q}</text>

          <line x1="126" y1="36" x2="210" y2="36" stroke="#34D399" stroke-width="2"/>
          <polygon points="210,36 202,31 202,41" fill="#34D399"/>
          <text x="168" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="#34D399">EASY (ms) →</text>

          <line x1="210" y1="62" x2="126" y2="62" stroke="#FB7185" stroke-width="1.8" stroke-dasharray="4,3"/>
          <polygon points="126,62 134,57 134,67" fill="#FB7185"/>
          <text x="168" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FB7185">${samePrime ? '⚠ √N CRACKS IT!' : '← HARD TRAPDOOR'}</text>

          <rect x="216" y="18" width="154" height="62" rx="10" fill="rgba(168,85,247,0.14)" stroke="${lockCol}" stroke-width="1.6"/>
          <text x="293" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="${lockCol}">PUBLIC LOCK N</text>
          <text x="293" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">${n.toLocaleString()}</text>
          <text x="293" y="73" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.78">φ(N) = ${totient.toLocaleString()}</text>
          <text x="190" y="99" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.72">Unique Prime Factorisation guarantees only (${p}, ${q}) unlocks N</text>
        </svg>
      `
    };
  }

  if (t === 'unit_economics') {
    const price = Number(vals.priceRs);
    const cost = Number(vals.costRs);
    const repeats = Number(vals.repeatOrders);
    const unitProfit = price - cost;
    const marginPct = Math.round((unitProfit / Math.max(1, price)) * 100);
    const ltvProfit = unitProfit * repeats;
    const cohort100 = ltvProfit * 100;
    const healthy = unitProfit > 0 && marginPct >= 30;
    const maxBar = Math.max(price, cost, 1);
    const priceW = Math.round((price / maxBar) * 230);
    const costW = Math.round((cost / maxBar) * 230);
    const profitCol = unitProfit <= 0 ? '#FB7185' : (healthy ? '#34D399' : '#FBBF24');
    return {
      status: unitProfit <= 0
        ? `🛑 NEGATIVE UNIT ECONOMICS · Losing ₹${Math.abs(unitProfit)} per order — scaling loses money faster!`
        : (healthy
          ? `💚 STRONG UNIT ECONOMICS · ₹${unitProfit}/order (${marginPct}% margin) × ${repeats} repeats = ₹${ltvProfit}/customer LTV`
          : `⚠️ THIN MARGIN (${marginPct}%) · Watch delivery & acquisition costs before scaling`),
      tone: unitProfit <= 0 ? 'bad' : (healthy ? 'good' : 'warn'),
      kpis: [
        { label: 'Profit per Order', val: `₹${unitProfit}` },
        { label: 'Gross Margin %', val: `${marginPct}%` },
        { label: 'Customer LTV Profit', val: `₹${ltvProfit.toLocaleString()}` },
        { label: '100-Customer Profit', val: `₹${cohort100.toLocaleString()}` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 108" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <text x="12" y="25" font-size="10.5" font-weight="700" fill="currentColor">Price (₹${price})</text>
          <rect x="96" y="13" width="${Math.max(12, priceW)}" height="16" rx="5" fill="#38BDF8"/>
          <text x="12" y="51" font-size="10.5" font-weight="700" fill="currentColor">Cost (₹${cost})</text>
          <rect x="96" y="39" width="${Math.max(12, costW)}" height="16" rx="5" fill="#FB7185" opacity="0.82"/>
          <rect x="12" y="68" width="356" height="28" rx="8" fill="rgba(148,163,184,0.14)" stroke="${profitCol}" stroke-width="1.4"/>
          <text x="190" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="${profitCol}">
            100-Customer Cohort (${repeats}× repeats): ${cohort100 >= 0 ? '+' : '−'}₹${Math.abs(cohort100).toLocaleString()}
          </text>
        </svg>
      `
    };
  }

  if (t === 'biomimicry_hex') {
    const A = Number(vals.cellAreaCm2);
    const pTri = 6 * Math.sqrt(A / Math.sqrt(3)); // 3*side where Area = sqrt(3)/4 * s^2 -> P = 6*sqrt(A/sqrt(3))
    const pSq = 4 * Math.sqrt(A);
    const pHex = 6 * Math.sqrt((2 * A) / (3 * Math.sqrt(3)));
    const pCirc = 2 * Math.sqrt(Math.PI * A);
    const savedVsTriPct = (((pTri - pHex) / pTri) * 100).toFixed(1);
    const savedVsSqPct = (((pSq - pHex) / pSq) * 100).toFixed(1);
    const scale = 0.65 + (Math.sqrt(A) / 10) * 0.45;
    const tH = 38 * scale;
    const tW = 44 * scale;
    const sqS = 34 * scale;
    const hR = 22 * scale;
    const hexPts = Array.from({ length: 6 }, (_, i) => {
      const ang = (Math.PI / 3) * i - Math.PI / 6;
      return `${(306 + Math.cos(ang) * hR).toFixed(1)},${(48 + Math.sin(ang) * hR).toFixed(1)}`;
    }).join(' ');
    return {
      status: `🐝 For ${A} cm², Regular Hexagon uses ${savedVsTriPct}% less wax than Triangle & ${savedVsSqPct}% less than Square (zero gaps)!`,
      tone: 'good',
      kpis: [
        { label: 'Triangle Perimeter', val: `${pTri.toFixed(1)} cm` },
        { label: 'Square Perimeter', val: `${pSq.toFixed(1)} cm` },
        { label: 'Hexagon Perimeter (Bees!)', val: `${pHex.toFixed(1)} cm` },
        { label: 'Circle Lower Bound (Leaves Gaps)', val: `${pCirc.toFixed(1)} cm` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 112" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <polygon points="70,${(48 - tH / 2).toFixed(1)} ${(70 - tW / 2).toFixed(1)},${(48 + tH / 2).toFixed(1)} ${(70 + tW / 2).toFixed(1)},${(48 + tH / 2).toFixed(1)}" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="2"/>
          <text x="70" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Triangle</text>
          <text x="70" y="106" text-anchor="middle" font-size="10" fill="#FB7185">P = ${pTri.toFixed(1)} cm</text>

          <rect x="${(188 - sqS / 2).toFixed(1)}" y="${(48 - sqS / 2).toFixed(1)}" width="${sqS.toFixed(1)}" height="${sqS.toFixed(1)}" rx="2" fill="rgba(251,191,36,0.16)" stroke="#FBBF24" stroke-width="2"/>
          <text x="188" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Square</text>
          <text x="188" y="106" text-anchor="middle" font-size="10" fill="#FBBF24">P = ${pSq.toFixed(1)} cm</text>

          <polygon points="${hexPts}" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="2.4"/>
          <text x="306" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#34D399">Hexagon ★</text>
          <text x="306" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#34D399">P = ${pHex.toFixed(1)} cm (Min!)</text>
        </svg>
      `
    };
  }

  if (t === 'water_loop') {
    const crew = Number(vals.crewCount);
    const eff = Number(vals.recycleEffPct) / 100;
    const annualNeedKg = crew * 3 * 365;
    const netSupplyKg = Math.round(annualNeedKg * (1 - eff));
    const savedKg = annualNeedKg - netSupplyKg;
    const moneySavedM = ((savedKg * 10000) / 1e6).toFixed(1);
    const recBarW = Math.round(eff * 320);
    const recCol = vals.recycleEffPct >= 90 ? '#34D399' : '#FBBF24';
    return {
      status: `💧 At ${vals.recycleEffPct}% recovery for ${crew} astronauts, closed-loop separation saves ${savedKg.toLocaleString()} kg of water (≈ $${moneySavedM}M in rocket launches/yr)!`,
      tone: vals.recycleEffPct >= 90 ? 'good' : 'warn',
      kpis: [
        { label: 'Total Crew Need / Year', val: `${annualNeedKg.toLocaleString()} kg` },
        { label: 'Fresh Rocket Makeup Needed', val: `${netSupplyKg.toLocaleString()} kg` },
        { label: 'Water Rescued in Orbit', val: `${savedKg.toLocaleString()} kg` },
        { label: 'Launch Cost Saved ($10k/kg)', val: `$${moneySavedM}M / yr` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 112" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <rect x="12" y="12" width="102" height="36" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="1.3"/>
          <text x="63" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">1. Filtration</text>
          <text x="126" y="34" text-anchor="middle" font-size="12" fill="#38BDF8">→</text>
          <rect x="138" y="12" width="106" height="36" rx="8" fill="rgba(168,85,247,0.14)" stroke="#A855F7" stroke-width="1.3"/>
          <text x="191" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">2. Distillation</text>
          <text x="256" y="34" text-anchor="middle" font-size="12" fill="#34D399">→</text>
          <rect x="268" y="12" width="100" height="36" rx="8" fill="rgba(52,211,153,0.16)" stroke="#34D399" stroke-width="1.4"/>
          <text x="318" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">3. Pure Water</text>

          <rect x="30" y="64" width="320" height="16" rx="8" fill="rgba(251,113,133,0.28)"/>
          <rect x="30" y="64" width="${Math.max(8, recBarW)}" height="16" rx="8" fill="${recCol}"/>
          <text x="190" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">
            Closed Loop: ${vals.recycleEffPct}% Rescued (${savedKg.toLocaleString()} kg) · ${100 - vals.recycleEffPct}% Rocket Makeup (${netSupplyKg.toLocaleString()} kg)
          </text>
        </svg>
      `
    };
  }

  if (t === 'eratosthenes') {
    const deg = Number(vals.shadowAngleDeg);
    const dist = Number(vals.cityDistKm);
    const mult = 360 / deg;
    const circKm = Math.round(mult * dist);
    const errPct = ((Math.abs(circKm - 40075) / 40075) * 100).toFixed(1);
    const visAngle = Math.min(54, Math.max(12, deg * 3.2));
    const rad = (visAngle * Math.PI) / 180;
    const cx = 135;
    const cy = 122;
    const r = 74;
    const sx = cx + r;
    const sy = cy;
    const ax = cx + Math.cos(-rad) * r;
    const ay = cy + Math.sin(-rad) * r;
    const obX = cx + Math.cos(-rad) * (r + 22);
    const obY = cy + Math.sin(-rad) * (r + 22);
    return {
      status: `🌍 Eratosthenes Est.: 360° ÷ ${deg}° = ${mult.toFixed(1)}× slices ⇒ ${circKm.toLocaleString()} km circumference (${errPct}% vs modern Earth 40,075 km)!`,
      tone: Number(errPct) <= 5 ? 'good' : 'warn',
      kpis: [
        { label: '360° Circle Multiplier', val: `${mult.toFixed(1)}×` },
        { label: 'Estimated Circumference', val: `${circKm.toLocaleString()} km` },
        { label: 'Estimated Earth Radius', val: `${Math.round(circKm / (2 * Math.PI)).toLocaleString()} km` },
        { label: 'Error vs Satellite 40,075 km', val: `${errPct}%` }
      ],
      svgHtml: `
        <svg viewBox="0 0 380 140" width="100%" style="max-width:440px;display:block;margin:10px auto 0;">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="1.6"/>
          <line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="${cx}" y1="${cy}" x2="${obX.toFixed(1)}" y2="${obY.toFixed(1)}" stroke="#38BDF8" stroke-width="1.6"/>
          <line x1="255" y1="${sy}" x2="${sx + 4}" y2="${sy}" stroke="#FBBF24" stroke-width="1.6"/>
          <line x1="255" y1="${obY.toFixed(1)}" x2="${obX.toFixed(1)}" y2="${obY.toFixed(1)}" stroke="#FBBF24" stroke-width="1.6"/>
          <text x="318" y="${((sy + obY) / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#FBBF24">☀ Parallel Sun Rays</text>
          <circle cx="${sx}" cy="${sy}" r="3.5" fill="#34D399"/>
          <text x="${sx + 8}" y="${sy + 14}" font-size="9.5" fill="#34D399">Syene (0°)</text>
          <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.5" fill="#FBBF24"/>
          <text x="${(obX + 8).toFixed(1)}" y="${(obY - 4).toFixed(1)}" font-size="9.5" font-weight="700" fill="#FBBF24">Alexandria (θ=${deg}°)</text>
          <text x="${cx + 22}" y="${cy - 8}" font-size="10" font-weight="800" fill="#38BDF8">θ = ${deg}°</text>
          <text x="190" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Arc = ${dist} km × (360° ÷ ${deg}°) = ${circKm.toLocaleString()} km</text>
        </svg>
      `
    };
  }

  return { kpis: [], status: '', svgHtml: '' };
}

function selectDeepVertical(verticalId, stayOnHome = false) {
  appState.deepVertical = verticalId || 'ALL';
  const missions = DEEP_LEARNING_DATA.missions || [];
  if (!stayOnHome) {
    const match = appState.deepVertical === 'ALL'
      ? missions[0]
      : missions.find(m => m.vertical === appState.deepVertical);
    if (match) appState.activeDeepMissionId = match.id;
    renderDeepLearningLab();
  } else {
    renderIveHome();
  }
}

function openDeepMission(missionId) {
  const missions = DEEP_LEARNING_DATA.missions || [];
  const target = missions.find(m => m.id === missionId) || missions[0];
  if (!target) return;
  appState.activeDeepMissionId = target.id;
  switchTab('deep');
}

function onDeepSimInput(missionId, key, value, unit) {
  if (!appState.deepSimState[missionId]) appState.deepSimState[missionId] = {};
  appState.deepSimState[missionId][key] = Number(value);

  const valLabel = document.getElementById(`deepSimVal_${key}`);
  if (valLabel) {
    if (key === 'primeIndexA' || key === 'primeIndexB') {
      valLabel.textContent = String(CRYPTO_PRIMES[Math.min(CRYPTO_PRIMES.length - 1, Math.max(0, Number(value)))]);
    } else {
      valLabel.textContent = `${value}${unit ? ' ' + unit : ''}`;
    }
  }

  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  const outEl = document.getElementById('deepSimBody');
  if (m && outEl) {
    const res = computeDeepSimOutput(m, getDeepSimValues(m));
    outEl.innerHTML = renderDeepSimBodyHtml(res);
  }
}

function renderDeepSimBodyHtml(res) {
  return `
    <div class="deep-sim-status ${res.tone || 'good'}">${escapeHtml(res.status || '')}</div>
    <div class="deep-sim-kpis">
      ${(res.kpis || []).map(k => `
        <div class="deep-sim-kpi">
          <div class="deep-kpi-label">${escapeHtml(k.label)}</div>
          <div class="deep-kpi-val">${escapeHtml(k.val)}</div>
        </div>
      `).join('')}
    </div>
    ${res.svgHtml || ''}
  `;
}

function renderCognitivePillarBadgesHtml(cog, compact = false) {
  if (!cog || typeof getCognitivePillar !== 'function') return '';
  const p1 = getCognitivePillar(cog.primary);
  const p2 = getCognitivePillar(cog.secondary);
  const chips = [p1, p2].filter(Boolean).map((p, idx) => `
    <span class="cog-pillar-chip ${idx === 0 ? 'primary' : 'secondary'}" style="--cog-col:${p.accent};" title="${escapeHtml(p.subtitle)}: ${escapeHtml(p.kidPrompt)}">
      <span>${p.icon}</span>
      <span>${escapeHtml(compact ? p.shortLabel : p.label)}</span>
    </span>
  `).join('');
  return chips;
}

function selectDeepPrediction(missionId, optIdx) {
  appState.deepPredictionDraft[missionId] = optIdx;
  const opts = document.querySelectorAll(`.cog-predict-opt[data-mission="${missionId}"]`);
  if (opts.length) {
    opts.forEach((btn) => {
      const isSel = Number(btn.dataset.optIdx) === optIdx;
      btn.classList.toggle('selected', isSel);
      const radio = btn.querySelector('.cog-predict-radio');
      if (radio) radio.textContent = isSel ? '●' : '○';
    });
    return;
  }
  const scrollY = window.scrollY;
  renderDeepLearningLab();
  window.scrollTo({ top: scrollY, behavior: 'instant' });
}

function nudgeDeepPredictionGate() {
  const card = document.getElementById('deepPredictCard');
  if (!card) return;
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.classList.remove('cog-predict-nudge');
  void card.offsetWidth;
  card.classList.add('cog-predict-nudge');
  if (typeof showToast === 'function') {
    showToast('🔬 Pick a 10-second prediction above (or tap Free Explore) to unlock sliders!');
  }
}

function lockDeepPrediction(missionId) {
  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  if (!m || !m.cognitive || !m.cognitive.prediction) return;
  const draft = appState.deepPredictionDraft[missionId];
  if (draft === undefined || draft === null) {
    if (typeof showToast === 'function') showToast('Pick a quick prediction first!');
    return;
  }
  const pred = m.cognitive.prediction;
  const prev = appState.deepPredictions[missionId];
  const isFirstLock = !(prev && prev.tested);

  appState.deepPredictions[missionId] = {
    pickedIdx: draft,
    expectedIdx: pred.expectedIdx,
    matched: draft === pred.expectedIdx,
    tested: true,
    revised: Boolean(prev && prev.revised),
    lockedAt: Date.now()
  };
  idbPutProgress('deep_predictions', appState.deepPredictions);

  // Apply targetSimPreset to live simulator so student immediately tests their hypothesis
  if (pred.targetSimPreset && typeof pred.targetSimPreset === 'object') {
    appState.deepSimState[missionId] = Object.assign(
      {},
      getDeepSimValues(m),
      pred.targetSimPreset
    );
  }

  if (isFirstLock && typeof recordCognitiveSignal === 'function') {
    recordCognitiveSignal('scientific_rationality', 2);
  }
  if (typeof showToast === 'function') {
    showToast(draft === pred.expectedIdx
      ? '🔬 Prediction matched reality! +2 Scientific Rationality'
      : '🔬 Surprise result! Compare your prediction vs. simulator (+2 Scientific Rationality)');
  }
  renderDeepLearningLab();
}

function acknowledgePredictionSurprise(missionId) {
  const entry = appState.deepPredictions[missionId];
  if (!entry || entry.revised) return;
  entry.revised = true;
  idbPutProgress('deep_predictions', appState.deepPredictions);
  if (typeof recordCognitiveSignal === 'function') recordCognitiveSignal('metacognition', 2);
  if (typeof showToast === 'function') showToast('🪞 Mental model upgraded! +2 Metacognition');
  renderDeepLearningLab();
}

function bypassDeepPredictionGate(missionId) {
  appState.deepGateBypassed[missionId] = true;
  renderDeepLearningLab();
}

function resetDeepPrediction(missionId) {
  delete appState.deepPredictions[missionId];
  delete appState.deepPredictionDraft[missionId];
  delete appState.deepGateBypassed[missionId];
  idbPutProgress('deep_predictions', appState.deepPredictions);
  renderDeepLearningLab();
}

function advanceDeepScaffoldStep(missionId) {
  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  const steps = (m && m.cognitive && m.cognitive.scaffoldSteps) || [];
  if (!steps.length) return;
  const cur = Number(appState.deepScaffoldStep[missionId]) || 0;
  const next = cur >= steps.length ? 0 : cur + 1;
  appState.deepScaffoldStep[missionId] = next;
  if (next === 1 && typeof ensureCognitiveLog === 'function') {
    const log = ensureCognitiveLog();
    if (!log.scaffoldedMissions[missionId]) {
      log.scaffoldedMissions[missionId] = true;
      recordCognitiveSignal('step_decomposition', 2);
    }
  }
  renderDeepLearningLab();
}

let _deepReflTimer = null;
function onDeepReflectionInput(missionId, rawVal) {
  const statusEl = document.getElementById(`deepReflStatus_${missionId}`);
  if (statusEl) statusEl.textContent = 'Saving…';
  clearTimeout(_deepReflTimer);
  _deepReflTimer = setTimeout(() => {
    const prev = appState.deepReflections[missionId];
    const wasCredited = Boolean(prev && prev.credited);
    const text = String(rawVal || '').trim();
    const shouldCredit = !wasCredited && text.length >= 15;
    appState.deepReflections[missionId] = {
      text,
      updatedAt: Date.now(),
      credited: wasCredited || shouldCredit
    };
    idbPutProgress('deep_reflections', appState.deepReflections);
    if (shouldCredit && typeof recordCognitiveSignal === 'function') {
      recordCognitiveSignal('epistemic_curiosity', 2);
      recordCognitiveSignal('metacognition', 1);
    }
    const el = document.getElementById(`deepReflStatus_${missionId}`);
    if (el) el.textContent = text ? '✓ Saved to Mind Log (DevamStudyDB)' : 'Auto-saves locally';
  }, 380);
}

function toggleDeepHint(missionId) {
  appState.deepHintOpen[missionId] = !appState.deepHintOpen[missionId];
  renderDeepLearningLab();
}

function pickDeepChallengeOption(missionId, optIdx) {
  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  if (!m || !m.challenge) return;
  const wasMastered = Boolean(appState.deepMastered[missionId]);
  appState.deepChallengePicks[missionId] = optIdx;
  if (optIdx === m.challenge.correct) {
    appState.deepMastered[missionId] = true;
    idbPutProgress('deep_mastered', appState.deepMastered);
    recordStudyActivity('revisions');
    if (!wasMastered && m.cognitive && typeof recordCognitiveSignal === 'function') {
      if (m.cognitive.primary) recordCognitiveSignal(m.cognitive.primary, 3);
      if (m.cognitive.secondary) recordCognitiveSignal(m.cognitive.secondary, 2);
      recordCognitiveSignal('deep_focus', 1);
    }
    showToast('Frontier mission mastered! +1 First-Principles insight.');
  }
  renderDeepLearningLab();
}

function sendDeepPromptToScratchpad(missionId) {
  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  if (!m) return;
  const note = `\n\n[Deep Learning · ${m.title}]\n${m.builderPrompt}\nMy thoughts:\n- `;
  const prev = typeof getScratchpadText === 'function' ? getScratchpadText() : '';
  const next = (prev ? prev.trimEnd() : '') + note;
  if (typeof saveScratchpadText === 'function') {
    saveScratchpadText(next);
  } else {
    const ta = document.getElementById('scratchpadInput');
    if (ta) {
      ta.value = next;
      ta.dispatchEvent(new Event('input'));
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(m.builderPrompt).catch(() => {});
  }
  switchTab('notebook');
  const taAfter = document.getElementById('scratchpadInput');
  if (taAfter) {
    taAfter.value = next;
    taAfter.scrollTop = taAfter.scrollHeight;
  }
  showToast('Frontier synthesis prompt saved to Scratchpad!');
}

function setDeepStage(stage) {
  appState.deepStage = ['principles', 'simulate', 'deduce', 'reflect', 'all'].includes(stage) ? stage : 'principles';
  renderDeepLearningLab();
  const wb = document.querySelector('.deep-workbench-card');
  if (wb) wb.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function stepDeepMission(delta) {
  const missions = DEEP_LEARNING_DATA.missions || [];
  const activeV = appState.deepVertical || 'ALL';
  const visible = activeV === 'ALL' ? missions : missions.filter(m => m.vertical === activeV);
  if (!visible.length) return;
  const idx = Math.max(0, visible.findIndex(m => m.id === appState.activeDeepMissionId));
  const nextIdx = (idx + delta + visible.length) % visible.length;
  appState.activeDeepMissionId = visible[nextIdx].id;
  appState.deepStage = null;
  renderDeepLearningLab();
}

function resetDeepSimValues(missionId) {
  delete appState.deepSimState[missionId];
  const m = (DEEP_LEARNING_DATA.missions || []).find(x => x.id === missionId);
  if (m && m.sim && Array.isArray(m.sim.controls)) {
    m.sim.controls.forEach(c => {
      const slider = document.getElementById(`deepSlider_${c.key}`);
      if (slider) slider.value = String(c.default);
      const lbl = document.getElementById(`deepSimVal_${c.key}`);
      if (lbl) {
        lbl.textContent = (c.key === 'primeIndexA' || c.key === 'primeIndexB')
          ? String(CRYPTO_PRIMES[Math.min(CRYPTO_PRIMES.length - 1, Math.max(0, Number(c.default)))])
          : `${c.default}${c.unit ? ' ' + c.unit : ''}`;
      }
    });
    const outEl = document.getElementById('deepSimBody');
    if (outEl) outEl.innerHTML = renderDeepSimBodyHtml(computeDeepSimOutput(m, getDeepSimValues(m)));
  }
  if (typeof showToast === 'function') showToast('↺ Simulator reset to default values');
}

function toggleDeepFocusMode(forceState) {
  const next = typeof forceState === 'boolean' ? forceState : !appState.deepFocusMode;
  appState.deepFocusMode = next;
  document.body.classList.toggle('deep-focus-active', next);
  renderDeepLearningLab();
}

function renderDeepLearningLab() {
  const el = document.getElementById('deepLearningPage');
  if (!el) return;

  const verts = DEEP_LEARNING_DATA.verticals || [];
  const missions = DEEP_LEARNING_DATA.missions || [];
  if (!missions.length) {
    el.innerHTML = '<div class="ive-page-wrap"><p>Deep Learning modules are loading...</p></div>';
    return;
  }

  const activeV = appState.deepVertical || 'ALL';
  const visibleMissions = activeV === 'ALL' ? missions : missions.filter(m => m.vertical === activeV);
  const current = missions.find(m => m.id === appState.activeDeepMissionId) || visibleMissions[0] || missions[0];
  const currentIdx = Math.max(0, visibleMissions.findIndex(m => m.id === current.id));
  const vMeta = verts.find(v => v.id === current.vertical) || {};

  const vals = getDeepSimValues(current);
  const simRes = computeDeepSimOutput(current, vals);
  const picked = appState.deepChallengePicks[current.id];
  const isSolved = Boolean(appState.deepMastered[current.id]);
  const hintOpen = Boolean(appState.deepHintOpen[current.id]);
  const masteredCount = missions.filter(m => appState.deepMastered[m.id]).length;
  const cog = current.cognitive || null;
  const predData = cog && cog.prediction ? cog.prediction : null;
  const predState = (appState.deepPredictions && appState.deepPredictions[current.id]) || null;
  const predDraft = appState.deepPredictionDraft ? appState.deepPredictionDraft[current.id] : undefined;
  const gateOpen = Boolean(!predData || (predState && predState.tested) || (appState.deepGateBypassed && appState.deepGateBypassed[current.id]));
  const scaffoldSteps = (cog && Array.isArray(cog.scaffoldSteps)) ? cog.scaffoldSteps : [];
  const scaffoldShown = Number(appState.deepScaffoldStep && appState.deepScaffoldStep[current.id]) || 0;
  const savedRefl = (appState.deepReflections && appState.deepReflections[current.id] && appState.deepReflections[current.id].text) || '';
  const isFocus = Boolean(appState.deepFocusMode);
  document.body.classList.toggle('deep-focus-active', isFocus);

  const stage = appState.deepStage || ((predState && predState.tested) || isSolved ? 'simulate' : 'principles');
  const showAll = stage === 'all';
  const simDone = Boolean((predState && predState.tested) || (appState.deepGateBypassed && appState.deepGateBypassed[current.id]));
  const reflDone = savedRefl.trim().length >= 10;

  const stages = [
    { id: 'principles', num: '1', label: 'Principles', done: simDone || isSolved },
    { id: 'simulate', num: '2', label: 'Predict & Sim', done: simDone },
    { id: 'deduce', num: '3', label: 'Deduce', done: isSolved },
    { id: 'reflect', num: '4', label: 'Reflect', done: reflDone }
  ];

  el.innerHTML = `
    <div class="ive-page-wrap deep-lab-wrap">
      <div class="ive-back-row deep-topbar-row">
        <button class="ive-back-link" data-back-default="Learn" onclick="goBackSmart('learn')">‹ Back</button>
        <div class="deep-topbar-actions">
          ${DEEP_LEARNING_DATA.isFallbackClass6 ? `
            <button class="btn-suave" style="font-size:11.5px;padding:5px 10px;" onclick="setActiveClass('6')" title="Switch workspace back to Class VI">
              Class VI Labs · Switch ›
            </button>
          ` : ''}
          <div class="deep-mission-stepper" role="group" aria-label="Step through missions">
            <button type="button" class="deep-step-arrow" onclick="stepDeepMission(-1)" aria-label="Previous mission">‹</button>
            <span class="deep-step-count">${currentIdx + 1} / ${visibleMissions.length}</span>
            <button type="button" class="deep-step-arrow" onclick="stepDeepMission(1)" aria-label="Next mission">›</button>
          </div>
          <button type="button" class="btn-suave ${isFocus ? 'primary' : ''}" style="font-size:12px;padding:6px 11px;" onclick="toggleDeepFocusMode()" title="Hide navigation &amp; mission strip for distraction-free lab focus">
            ${isFocus ? '✕ Exit Focus' : '⛶ Focus'}
          </button>
          <span class="deep-lab-score-pill">★ <strong>${masteredCount}/${missions.length}</strong></span>
        </div>
      </div>

      <div class="ive-page-header deep-hero-header" style="margin-bottom:14px;">
        <div>
          <h1 class="ive-page-title">Frontier Deep Learning Lab</h1>
          <p class="ive-page-sub">First-principles derivations &amp; live simulators bridging Class VI NCERT to SpaceX, YC startups, biomimicry &amp; ancient planetary math.</p>
        </div>
      </div>

      <!-- Vertical Filter Strip -->
      <div class="deep-vert-pills" style="margin-bottom:10px;">
        <button class="pill-filter-btn ${activeV === 'ALL' ? 'active' : ''}" onclick="selectDeepVertical('ALL', false)">All (${missions.length})</button>
        ${verts.map(v => `
          <button class="pill-filter-btn ${activeV === v.id ? 'active' : ''}" onclick="selectDeepVertical('${v.id}', false)">${v.icon} ${escapeHtml(v.label.split('&')[0].trim())}</button>
        `).join('')}
      </div>

      <!-- Single-Row Scrollable Mission Rail (Zero Multi-Row Clutter) -->
      <div class="deep-mission-rail-wrap">
        <div class="deep-mission-rail" role="tablist" aria-label="Select deep learning mission">
          ${visibleMissions.map((m, idx) => `
            <button class="deep-mission-pill ${m.id === current.id ? 'active' : ''} ${appState.deepMastered[m.id] ? 'mastered' : ''}" onclick="appState.deepStage=null; openDeepMission('${m.id}')">
              <span class="deep-mission-idx">${appState.deepMastered[m.id] ? '✓' : idx + 1}</span>
              <span>${escapeHtml(m.title)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Active Mission Workbench -->
      <div class="deep-workbench-card">
        <div class="deep-wb-header">
          <div class="deep-wb-badges">
            <span class="deep-vert-tag" style="--v-col:${vMeta.accent || '#38BDF8'};">${vMeta.icon || '✦'} ${escapeHtml(vMeta.label || '')}</span>
            <span class="deep-diff-pill">${escapeHtml(current.difficulty)}</span>
            ${isSolved ? '<span class="deep-mastered-pill">✓ Mastered</span>' : ''}
          </div>
          <button class="btn-suave" onclick="openDeepSplitChapter('${current.ncert.subjectId}', ${current.ncert.chapterNum})">
            ◫ Split-View ${escapeHtml(current.ncert.label)} ›
          </button>
        </div>

        <h2 class="deep-wb-title">${escapeHtml(current.title)}</h2>
        <p class="deep-wb-sub">${escapeHtml(current.subtitle)}</p>

        <!-- 4-Stage Guided Progress Stepper + All View Toggle -->
        <div class="deep-stage-bar" role="tablist" aria-label="Mission stages">
          <div class="deep-stage-pills">
            ${stages.map(st => `
              <button type="button" class="deep-stage-btn ${stage === st.id ? 'active' : ''} ${st.done ? 'done' : ''}" role="tab" aria-selected="${stage === st.id}" onclick="setDeepStage('${st.id}')">
                <span class="deep-stage-dot">${st.done ? '✓' : st.num}</span>
                <span>${st.label}</span>
              </button>
            `).join('')}
          </div>
          <button type="button" class="deep-stage-all-btn ${showAll ? 'active' : ''}" onclick="setDeepStage('${showAll ? 'simulate' : 'all'}')" title="Show all 4 mission stages on one page">
            ${showAll ? 'Focused View' : 'Show All'}
          </button>
        </div>

        ${(stage === 'principles' || showAll) ? `
          ${cog ? `
            <div class="cog-workout-banner">
              <div class="cog-workout-chips">
                ${renderCognitivePillarBadgesHtml(cog, false)}
              </div>
              <div class="cog-workout-text"><strong>🏋️ Mental Workout:</strong> ${escapeHtml(cog.mentalWorkout || '')}</div>
            </div>
          ` : ''}
          <div class="deep-why-box">
            <strong>Why top engineers &amp; founders care:</strong> ${escapeHtml(current.whyItMatters)}
          </div>

          <!-- 3-Step First-Principles Ladder -->
          <div class="deep-fp-grid">
            ${current.firstPrinciples.map(fp => `
              <div class="deep-fp-card">
                <div class="deep-fp-step">${escapeHtml(fp.step)}</div>
                <div class="deep-fp-title">${escapeHtml(fp.title)}</div>
                <p class="deep-fp-body">${escapeHtml(fp.body)}</p>
              </div>
            `).join('')}
          </div>
          ${!showAll ? `
            <div class="deep-stage-footer">
              <span class="deep-stage-hint">Ready to test this law yourself?</span>
              <button type="button" class="ive-btn-primary-pill" style="padding:10px 20px;font-size:13.5px;" onclick="setDeepStage('simulate')">
                Next: Predict &amp; Simulate ›
              </button>
            </div>
          ` : ''}
        ` : ''}

        ${(stage === 'simulate' || showAll) ? `
          <!-- Think-First 10-Second Prediction Gate -->
          ${predData ? `
            <div id="deepPredictCard" class="cog-predict-card ${predState && predState.tested ? 'tested' : ''}">
              <div class="cog-predict-head">
                <div>
                  <div class="cog-predict-kicker">🔬 STEP 0 · THINK FIRST (10-SECOND PREDICTION GATE)</div>
                  <div class="cog-predict-q">${escapeHtml(predData.prompt)}</div>
                </div>
                ${predState && predState.tested ? `<button class="btn-suave" style="font-size:11px;padding:4px 10px;" onclick="resetDeepPrediction('${current.id}')">↻ Re-test</button>` : ''}
              </div>
              ${predState && predState.tested ? `
                <div class="cog-predict-result ${predState.matched ? 'matched' : 'surprised'}">
                  <div>
                    <strong>${predState.matched ? '✓ Prediction Matched Reality!' : '⚡ Interesting Surprise — Scientists Love This!'}</strong>
                    <div style="font-size:12.5px;margin-top:4px;color:var(--text-secondary);">
                      Your bet: <em>${escapeHtml(predData.options[predState.pickedIdx] || '')}</em> · Reality: <strong>${escapeHtml(predData.insight)}</strong>
                    </div>
                  </div>
                  ${!predState.matched && !predState.revised ? `
                    <button class="btn-suave primary" style="font-size:11.5px;padding:5px 11px;white-space:nowrap;" onclick="acknowledgePredictionSurprise('${current.id}')">🪞 Aha — I See Why!</button>
                  ` : (predState.revised ? '<span class="cog-revised-tag">✓ Mental Model Upgraded</span>' : '')}
                </div>
              ` : `
                <div class="cog-predict-opts">
                  ${predData.options.map((opt, oi) => `
                    <button type="button" class="cog-predict-opt ${predDraft === oi ? 'selected' : ''}" data-mission="${current.id}" data-opt-idx="${oi}" onclick="selectDeepPrediction('${current.id}', ${oi})">
                      <span class="cog-predict-radio">${predDraft === oi ? '●' : '○'}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `).join('')}
                </div>
                <div class="cog-predict-actions">
                  <button type="button" class="btn-suave primary" onclick="lockDeepPrediction('${current.id}')">🔒 Lock Prediction &amp; Test on Simulator</button>
                  ${!gateOpen ? `<button type="button" class="link-btn-minimal" onclick="bypassDeepPredictionGate('${current.id}')">Skip to Free Explore ›</button>` : ''}
                </div>
              `}
            </div>
          ` : ''}

          <!-- Live Parameter Simulator -->
          <div class="deep-sim-card ${gateOpen ? '' : 'cog-sim-softlocked'}" ${gateOpen ? '' : `onclick="if(event.target.closest('.deep-sim-controls')) nudgeDeepPredictionGate();"`}>
            <div class="deep-sim-head">
              <h3>🎛️ ${escapeHtml(current.sim.title)}</h3>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="deep-sim-badge">${gateOpen ? 'Live Interactive' : '🔒 Prediction Gate Active'}</span>
                ${gateOpen
                  ? `<button type="button" class="btn-suave" style="font-size:11px;padding:4px 9px;" onclick="resetDeepSimValues('${current.id}')" title="Reset sliders to defaults">↺ Reset</button>`
                  : `<button type="button" class="btn-suave" style="font-size:11px;padding:4px 9px;" onclick="event.stopPropagation(); bypassDeepPredictionGate('${current.id}')">Unlock Free Explore</button>`}
              </div>
            </div>
            ${current.sim.targetGoal ? `<div class="deep-sim-goal">🎯 ${escapeHtml(current.sim.targetGoal)}</div>` : ''}

            <div class="deep-sim-controls">
              ${current.sim.controls.map(c => {
                const curVal = vals[c.key];
                const dispVal = (c.key === 'primeIndexA' || c.key === 'primeIndexB')
                  ? String(CRYPTO_PRIMES[Math.min(CRYPTO_PRIMES.length - 1, Math.max(0, curVal))])
                  : `${curVal}${c.unit ? ' ' + c.unit : ''}`;
                return `
                  <div class="deep-slider-row">
                    <div class="deep-slider-top">
                      <label for="deepSlider_${c.key}">${escapeHtml(c.label)}</label>
                      <strong id="deepSimVal_${c.key}">${escapeHtml(dispVal)}</strong>
                    </div>
                    <input
                      id="deepSlider_${c.key}"
                      type="range"
                      min="${c.min}"
                      max="${c.max}"
                      step="${c.step}"
                      value="${curVal}"
                      oninput="onDeepSimInput('${current.id}', '${c.key}', this.value, '${escapeJs(c.unit || '')}')"
                    />
                  </div>
                `;
              }).join('')}
            </div>

            <div id="deepSimBody">
              ${renderDeepSimBodyHtml(simRes)}
            </div>
          </div>
          ${!showAll ? `
            <div class="deep-stage-footer">
              <button type="button" class="btn-suave" onclick="setDeepStage('principles')">‹ Principles</button>
              <button type="button" class="ive-btn-primary-pill" style="padding:10px 20px;font-size:13.5px;" onclick="setDeepStage('deduce')">
                Next: Deduction Check ›
              </button>
            </div>
          ` : ''}
        ` : ''}

        ${(stage === 'deduce' || showAll) ? `
          <!-- Frontier Socratic Deduction Challenge -->
          <div class="deep-challenge-card">
            <div class="deep-sim-head">
              <h3>🧠 First-Principles Deduction Check</h3>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${scaffoldSteps.length ? `
                  <button class="btn-suave ${scaffoldShown > 0 ? 'primary' : ''}" onclick="advanceDeepScaffoldStep('${current.id}')">
                    🪜 ${scaffoldShown === 0 ? `Break Into Steps (${scaffoldSteps.length})` : (scaffoldShown < scaffoldSteps.length ? `Next Step (${scaffoldShown}/${scaffoldSteps.length}) ›` : `Hide Steps (${scaffoldSteps.length}/${scaffoldSteps.length})`)}
                  </button>
                ` : ''}
                <button class="btn-suave" onclick="toggleDeepHint('${current.id}')">
                  ${hintOpen ? 'Hide Hint' : '💡 Socratic Hint'}
                </button>
              </div>
            </div>
            <p class="deep-challenge-q">${escapeHtml(current.challenge.q)}</p>
            ${scaffoldShown > 0 ? `
              <div class="cog-scaffold-drawer">
                <div class="cog-scaffold-kicker">🪜 STEP-WISE DECOMPOSITION (${scaffoldShown} of ${scaffoldSteps.length})</div>
                ${scaffoldSteps.slice(0, scaffoldShown).map(st => `<div class="cog-scaffold-step">${escapeHtml(st)}</div>`).join('')}
              </div>
            ` : ''}
            ${hintOpen ? `<div class="deep-hint-box"><strong>Hint:</strong> ${escapeHtml(current.challenge.hint)}</div>` : ''}
            <div class="deep-options-grid">
              ${current.challenge.options.map((opt, idx) => {
                let cls = '';
                if (picked !== undefined) {
                  if (idx === current.challenge.correct) cls = 'correct';
                  else if (idx === picked) cls = 'wrong';
                }
                return `
                  <button class="deep-opt-btn ${cls}" onclick="pickDeepChallengeOption('${current.id}', ${idx})">
                    <span class="deep-opt-letter">${String.fromCharCode(65 + idx)}.</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${picked !== undefined ? `
              <div class="deep-explain-box ${picked === current.challenge.correct ? 'is-right' : ''}">
                <strong>${picked === current.challenge.correct ? '✓ Spot-on first-principles deduction!' : '✗ Check the underlying law:'}</strong>
                ${escapeHtml(current.challenge.explain)}
              </div>
            ` : ''}
          </div>
          ${!showAll ? `
            <div class="deep-stage-footer">
              <button type="button" class="btn-suave" onclick="setDeepStage('simulate')">‹ Simulator</button>
              <button type="button" class="ive-btn-primary-pill" style="padding:10px 20px;font-size:13.5px;" onclick="setDeepStage('reflect')">
                Next: Synthesize &amp; Reflect ›
              </button>
            </div>
          ` : ''}
        ` : ''}

        ${(stage === 'reflect' || showAll) ? `
          <!-- Builder / Founder Synthesis + 1-Line Curiosity Reflection Log -->
          <div class="deep-builder-box cog-builder-stack">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;width:100%;">
              <div style="flex:1;min-width:240px;">
                <div class="deep-fp-step">04 · SYNTHESIZE &amp; BUILD</div>
                <p class="deep-builder-text">${escapeHtml(current.builderPrompt)}</p>
              </div>
              <button class="btn-suave primary" onclick="sendDeepPromptToScratchpad('${current.id}')">
                ✍️ Write Answer in Scratchpad ›
              </button>
            </div>
            <div class="cog-reflection-box">
              <div class="cog-reflection-head">
                <label for="deepReflInput_${current.id}">🔭 1-Line Curiosity / Reflection Note: <span>${escapeHtml((cog && cog.reflectionPrompt) || 'What pattern did you notice?')}</span></label>
                <span class="cog-reflection-status" id="deepReflStatus_${current.id}">${savedRefl ? '✓ Saved to Mind Log (DevamStudyDB)' : 'Auto-saves locally'}</span>
              </div>
              <input
                type="text"
                class="cog-reflection-input"
                id="deepReflInput_${current.id}"
                value="${escapeHtml(savedRefl)}"
                placeholder="Write 1 sentence on the pattern, trade-off, or 'what-if' question you noticed…"
                oninput="onDeepReflectionInput('${current.id}', this.value)"
              />
            </div>
          </div>
          ${!showAll ? `
            <div class="deep-stage-footer">
              <button type="button" class="btn-suave" onclick="setDeepStage('deduce')">‹ Deduction Check</button>
              <button type="button" class="ive-btn-primary-pill" style="padding:10px 20px;font-size:13.5px;" onclick="stepDeepMission(1)">
                Next Mission ›
              </button>
            </div>
          ` : ''}
        ` : ''}
      </div>
    </div>
  `;

  // Keep active mission pill scrolled into view inside the single-row rail
  const activePill = el.querySelector('.deep-mission-pill.active');
  if (activePill && typeof activePill.scrollIntoView === 'function') {
    activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

