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
    return {
      status,
      tone: safe ? 'good' : 'bad',
      kpis: [
        { label: 'Outer Plasma Temp', val: `${plasmaC.toLocaleString()} °C (${plasmaK.toLocaleString()} K)` },
        { label: 'Cryo Methane Inside Tank', val: '−162 °C (111 K)' },
        { label: 'Total Hull Temp Gradient', val: `${(plasmaC + 162).toLocaleString()} °C` },
        { label: 'Inner Hull Temp', val: `${innerC} °C` }
      ],
      svgHtml: ''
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
      svgHtml: ''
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
      svgHtml: ''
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
    return {
      status: `🐝 For ${A} cm², Regular Hexagon uses ${savedVsTriPct}% less wax than Triangle & ${savedVsSqPct}% less than Square (zero gaps)!`,
      tone: 'good',
      kpis: [
        { label: 'Triangle Perimeter', val: `${pTri.toFixed(1)} cm` },
        { label: 'Square Perimeter', val: `${pSq.toFixed(1)} cm` },
        { label: 'Hexagon Perimeter (Bees!)', val: `${pHex.toFixed(1)} cm` },
        { label: 'Circle Lower Bound (Leaves Gaps)', val: `${pCirc.toFixed(1)} cm` }
      ],
      svgHtml: ''
    };
  }

  if (t === 'water_loop') {
    const crew = Number(vals.crewCount);
    const eff = Number(vals.recycleEffPct) / 100;
    const annualNeedKg = crew * 3 * 365;
    const netSupplyKg = Math.round(annualNeedKg * (1 - eff));
    const savedKg = annualNeedKg - netSupplyKg;
    const moneySavedM = ((savedKg * 10000) / 1e6).toFixed(1);
    return {
      status: `💧 At ${vals.recycleEffPct}% recovery for ${crew} astronauts, closed-loop separation saves ${savedKg.toLocaleString()} kg of water (≈ $${moneySavedM}M in rocket launches/yr)!`,
      tone: vals.recycleEffPct >= 90 ? 'good' : 'warn',
      kpis: [
        { label: 'Total Crew Need / Year', val: `${annualNeedKg.toLocaleString()} kg` },
        { label: 'Fresh Rocket Makeup Needed', val: `${netSupplyKg.toLocaleString()} kg` },
        { label: 'Water Rescued in Orbit', val: `${savedKg.toLocaleString()} kg` },
        { label: 'Launch Cost Saved ($10k/kg)', val: `$${moneySavedM}M / yr` }
      ],
      svgHtml: ''
    };
  }

  if (t === 'eratosthenes') {
    const deg = Number(vals.shadowAngleDeg);
    const dist = Number(vals.cityDistKm);
    const mult = 360 / deg;
    const circKm = Math.round(mult * dist);
    const errPct = ((Math.abs(circKm - 40075) / 40075) * 100).toFixed(1);
    return {
      status: `🌍 Eratosthenes Est.: 360° ÷ ${deg}° = ${mult.toFixed(1)}× slices ⇒ ${circKm.toLocaleString()} km circumference (${errPct}% vs modern Earth 40,075 km)!`,
      tone: Number(errPct) <= 5 ? 'good' : 'warn',
      kpis: [
        { label: '360° Circle Multiplier', val: `${mult.toFixed(1)}×` },
        { label: 'Estimated Circumference', val: `${circKm.toLocaleString()} km` },
        { label: 'Estimated Earth Radius', val: `${Math.round(circKm / (2 * Math.PI)).toLocaleString()} km` },
        { label: 'Error vs Satellite 40,075 km', val: `${errPct}%` }
      ],
      svgHtml: ''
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
  renderDeepLearningLab();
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
    const vals = getDeepSimValues(m);
    Object.keys(pred.targetSimPreset).forEach(k => { vals[k] = pred.targetSimPreset[k]; });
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
  const ta = document.getElementById('scratchpadInput');
  if (ta) {
    ta.value = (ta.value || '') + note;
    ta.dispatchEvent(new Event('input'));
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(m.builderPrompt).catch(() => {});
  }
  switchTab('notebook');
  showToast('Frontier synthesis prompt added to Scratchpad!');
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

  el.innerHTML = `
    <div class="ive-page-wrap">
      <div class="ive-back-row">
        <button class="ive-back-link" onclick="navigateToDestination('home')">‹ Home</button>
        <span class="deep-lab-score-pill">★ Frontier Mastery: <strong>${masteredCount}/${missions.length}</strong></span>
      </div>

      <div class="ive-page-header" style="margin-bottom:20px;">
        <div>
          <h1 class="ive-page-title">Frontier Deep Learning Lab</h1>
          <p class="ive-page-sub">First-principles derivations &amp; live simulators bridging Class VI NCERT to SpaceX, YC startups, biomimicry &amp; ancient planetary math.</p>
        </div>
      </div>

      <!-- Vertical Tabs -->
      <div class="deep-vert-pills" style="margin-bottom:14px;">
        <button class="pill-filter-btn ${activeV === 'ALL' ? 'active' : ''}" onclick="selectDeepVertical('ALL', false)">All Verticals (${missions.length})</button>
        ${verts.map(v => `
          <button class="pill-filter-btn ${activeV === v.id ? 'active' : ''}" onclick="selectDeepVertical('${v.id}', false)">${v.icon} ${escapeHtml(v.label)}</button>
        `).join('')}
      </div>

      <!-- Mission Switcher Pills -->
      <div class="deep-mission-pills" role="tablist" aria-label="Select deep learning mission">
        ${visibleMissions.map(m => `
          <button class="deep-mission-pill ${m.id === current.id ? 'active' : ''} ${appState.deepMastered[m.id] ? 'mastered' : ''}" onclick="openDeepMission('${m.id}')">
            ${appState.deepMastered[m.id] ? '✓ ' : ''}${escapeHtml(m.title)}
          </button>
        `).join('')}
      </div>

      <!-- Active Mission Workbench -->
      <div class="deep-workbench-card">
        <div class="deep-wb-header">
          <div class="deep-wb-badges">
            <span class="deep-vert-tag" style="--v-col:${vMeta.accent || '#38BDF8'};">${vMeta.icon || '✦'} ${escapeHtml(vMeta.label || '')}</span>
            <span class="deep-diff-pill">${escapeHtml(current.difficulty)}</span>
            ${isSolved ? '<span class="deep-mastered-pill">✓ Frontier Mastered</span>' : ''}
          </div>
          <button class="btn-suave" onclick="openDeepSplitChapter('${current.ncert.subjectId}', ${current.ncert.chapterNum})">
            ◫ Split-View ${escapeHtml(current.ncert.label)} ›
          </button>
        </div>

        <h2 class="deep-wb-title">${escapeHtml(current.title)}</h2>
        <p class="deep-wb-sub">${escapeHtml(current.subtitle)}</p>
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

        <!-- Think-First 10-Second Prediction Gate -->
        ${predData ? `
          <div class="cog-predict-card ${predState && predState.tested ? 'tested' : ''}">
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
                  <button type="button" class="cog-predict-opt ${predDraft === oi ? 'selected' : ''}" onclick="selectDeepPrediction('${current.id}', ${oi})">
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
        <div class="deep-sim-card ${gateOpen ? '' : 'cog-sim-softlocked'}">
          <div class="deep-sim-head">
            <h3>🎛️ ${escapeHtml(current.sim.title)}</h3>
            <span class="deep-sim-badge">${gateOpen ? 'Live Interactive Physics / Math' : '🔒 Lock a 10s Prediction Above (or Skip)'}</span>
          </div>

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
      </div>
    </div>
  `;
}

