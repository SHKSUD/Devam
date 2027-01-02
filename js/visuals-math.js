// ---------------------------------------------------------------------------
// MATHEMATICS MICRO-CONCEPT SVG PACK — All 37 concepts (Ch 1–10)
// Registered directly by conceptId for Quiz Answer Reveal (100% offline).
// ---------------------------------------------------------------------------
(function () {
  if (typeof window === 'undefined' || !window.DevamVisuals) return;

  window.DevamVisuals.registerConceptVisuals({
    'm1-sequences': {
      caption: 'Key Number Sequences',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Counting, odd, triangular and square sequences">
        <rect x="8" y="16" width="166" height="30" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/><text x="91" y="35" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Odd: 1, 3, 5, 7, 9…</text>
        <rect x="186" y="16" width="166" height="30" rx="8" fill="rgba(52,211,153,0.12)" stroke="#34d399"/><text x="269" y="35" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Square: 1, 4, 9, 16…</text>
        <rect x="8" y="56" width="166" height="30" rx="8" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/><text x="91" y="75" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Triangular: 1, 3, 6, 10…</text>
        <rect x="186" y="56" width="166" height="30" rx="8" fill="rgba(167,139,250,0.12)" stroke="#a78bfa"/><text x="269" y="75" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">Powers of 2: 1, 2, 4, 8…</text>
      </svg>`
    },
    'm1-visualise': {
      caption: 'Visual Dot Patterns',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Triangular and square dot arrays">
        <circle cx="80" cy="30" r="5" fill="#fbbf24"/><circle cx="70" cy="48" r="5" fill="#fbbf24"/><circle cx="90" cy="48" r="5" fill="#fbbf24"/>
        <circle cx="60" cy="66" r="5" fill="#fbbf24"/><circle cx="80" cy="66" r="5" fill="#fbbf24"/><circle cx="100" cy="66" r="5" fill="#fbbf24"/>
        <text x="80" y="88" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Triangular = 6</text>
        <circle cx="240" cy="30" r="5" fill="#38bdf8"/><circle cx="262" cy="30" r="5" fill="#38bdf8"/><circle cx="284" cy="30" r="5" fill="#38bdf8"/>
        <circle cx="240" cy="48" r="5" fill="#38bdf8"/><circle cx="262" cy="48" r="5" fill="#38bdf8"/><circle cx="284" cy="48" r="5" fill="#38bdf8"/>
        <circle cx="240" cy="66" r="5" fill="#38bdf8"/><circle cx="262" cy="66" r="5" fill="#38bdf8"/><circle cx="284" cy="66" r="5" fill="#38bdf8"/>
        <text x="262" y="88" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Square 3×3 = 9</text>
      </svg>`
    },
    'm1-relations': {
      caption: 'Consecutive Odds Sum to a Square',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Sum of odd numbers equals n squared">
        <rect x="20" y="22" width="144" height="52" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399"/>
        <text x="92" y="44" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">1 + 3 + 5 + 7</text>
        <text x="92" y="62" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="10">= 16 = 4²</text>
        <rect x="196" y="22" width="144" height="52" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/>
        <text x="268" y="44" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">T₃ + T₄ = 6 + 10</text>
        <text x="268" y="62" text-anchor="middle" fill="currentColor" opacity="0.8" font-size="10">= 16 = 4²</text>
      </svg>`
    },
    'm1-shapes': {
      caption: 'Regular Polygon Progression',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Triangle, Square, Pentagon and Hexagon progression">
        <polygon points="48,26 24,68 72,68" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="48" y="86" text-anchor="middle" fill="currentColor" font-size="9">3 sides</text>
        <rect x="112" y="28" width="40" height="40" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.6"/>
        <text x="132" y="86" text-anchor="middle" fill="currentColor" font-size="9">4 sides</text>
        <polygon points="222,26 244,42 236,68 208,68 200,42" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="222" y="86" text-anchor="middle" fill="currentColor" font-size="9">5 sides</text>
        <polygon points="310,25 332,37 332,60 310,72 288,60 288,37" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="1.6"/>
        <text x="310" y="86" text-anchor="middle" fill="currentColor" font-size="9">6 sides</text>
      </svg>`
    },
    'm2-point-line': {
      caption: 'Point · Segment · Line · Ray',
      svg: `<svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Point, line segment, line and ray">
        <circle cx="52" cy="36" r="4.5" fill="#fbbf24"/><text x="52" y="56" text-anchor="middle" fill="currentColor" font-size="9">Point</text>
        <line x1="112" y1="36" x2="178" y2="36" stroke="#38bdf8" stroke-width="2.2"/><circle cx="112" cy="36" r="3.5" fill="#38bdf8"/><circle cx="178" cy="36" r="3.5" fill="#38bdf8"/>
        <text x="145" y="56" text-anchor="middle" fill="currentColor" font-size="9">Segment (fixed)</text>
        <line x1="210" y1="36" x2="278" y2="36" stroke="#34d399" stroke-width="2.2"/>
        <text x="206" y="40" fill="#34d399" font-size="11">‹</text><text x="278" y="40" fill="#34d399" font-size="11">›</text>
        <text x="244" y="56" text-anchor="middle" fill="currentColor" font-size="9">Line (endless)</text>
        <line x1="112" y1="80" x2="220" y2="80" stroke="#a78bfa" stroke-width="2.2"/><circle cx="112" cy="80" r="3.5" fill="#a78bfa"/><text x="220" y="84" fill="#a78bfa" font-size="11">›</text>
        <text x="166" y="98" text-anchor="middle" fill="currentColor" font-size="9">Ray (1 fixed start →)</text>
      </svg>`
    },
    'm2-angle': {
      caption: 'Anatomy of an Angle',
      svg: `<svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Angle vertex and two arms">
        <line x1="120" y1="80" x2="250" y2="80" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="120" y1="80" x2="222" y2="22" stroke="#34d399" stroke-width="2.4"/>
        <path d="M 156 80 A 36 36 0 0 0 151 62" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.8"/>
        <circle cx="120" cy="80" r="4.5" fill="#fb7185"/>
        <text x="106" y="94" text-anchor="middle" fill="#fb7185" font-size="9.5" font-weight="700">Vertex</text>
        <text x="234" y="94" text-anchor="middle" fill="#38bdf8" font-size="9.5">Arm 1</text>
        <text x="236" y="24" text-anchor="start" fill="#34d399" font-size="9.5">Arm 2</text>
        <text x="172" y="70" fill="#fbbf24" font-size="9.5" font-weight="700">Turn</text>
      </svg>`
    },
    'm2-measure': {
      caption: 'Protractor Degree Scale (0°–180°)',
      svg: `<svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Half-circle protractor 0 to 180 degrees">
        <path d="M 90 88 A 90 90 0 0 1 270 88 Z" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="180" y1="88" x2="180" y2="10" stroke="#fbbf24" stroke-dasharray="3 3"/>
        <text x="76" y="92" text-anchor="end" fill="currentColor" font-size="9.5" font-weight="700">0°</text>
        <text x="180" y="10" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">90°</text>
        <text x="284" y="92" text-anchor="start" fill="currentColor" font-size="9.5" font-weight="700">180°</text>
        <text x="180" y="64" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9">Align baseline on 0° &amp; vertex on center</text>
      </svg>`
    },
    'm2-types': {
      caption: 'Angle Types by Degree Range',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Acute, right, obtuse, straight and reflex angles">
        <rect x="6" y="18" width="66" height="62" rx="8" fill="rgba(52,211,153,0.12)" stroke="#34d399"/><text x="39" y="45" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="700">Acute</text><text x="39" y="62" text-anchor="middle" fill="currentColor" font-size="8.5">&lt; 90°</text>
        <rect x="77" y="18" width="66" height="62" rx="8" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/><text x="110" y="45" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Right</text><text x="110" y="62" text-anchor="middle" fill="currentColor" font-size="8.5">= 90°</text>
        <rect x="148" y="18" width="66" height="62" rx="8" fill="rgba(244,114,182,0.12)" stroke="#f472b6"/><text x="181" y="45" text-anchor="middle" fill="#f472b6" font-size="9.5" font-weight="700">Obtuse</text><text x="181" y="62" text-anchor="middle" fill="currentColor" font-size="8.5">90–180°</text>
        <rect x="219" y="18" width="66" height="62" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/><text x="252" y="45" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Straight</text><text x="252" y="62" text-anchor="middle" fill="currentColor" font-size="8.5">= 180°</text>
        <rect x="290" y="18" width="64" height="62" rx="8" fill="rgba(167,139,250,0.12)" stroke="#a78bfa"/><text x="322" y="45" text-anchor="middle" fill="#a78bfa" font-size="9.5" font-weight="700">Reflex</text><text x="322" y="62" text-anchor="middle" fill="currentColor" font-size="8.5">180–360°</text>
      </svg>`
    },
    'm3-supercells': {
      caption: 'Supercell — Bigger Than All Neighbours',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Supercell strictly greater than left and right neighbours">
        <rect x="44" y="24" width="64" height="44" rx="8" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-opacity="0.3"/><text x="76" y="51" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">42</text>
        <rect x="148" y="18" width="64" height="56" rx="10" fill="rgba(52,211,153,0.24)" stroke="#34d399" stroke-width="2"/><text x="180" y="51" text-anchor="middle" fill="#34d399" font-size="15" font-weight="700">89</text>
        <rect x="252" y="24" width="64" height="44" rx="8" fill="rgba(148,163,184,0.14)" stroke="currentColor" stroke-opacity="0.3"/><text x="284" y="51" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">61</text>
        <text x="180" y="88" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="700">89 &gt; 42 and 89 &gt; 61 → Supercell</text>
      </svg>`
    },
    'm3-digits': {
      caption: 'Kaprekar Constant (6174) & Palindromes',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Kaprekar routine reaching 6174">
        <rect x="18" y="24" width="110" height="46" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="73" y="45" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Largest − Smallest</text><text x="73" y="60" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">4 distinct digits</text>
        <line x1="128" y1="47" x2="154" y2="47" stroke="#fbbf24" stroke-width="2"/>
        <rect x="154" y="24" width="76" height="46" rx="10" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="1.6"/><text x="192" y="52" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="700">6174</text>
        <rect x="248" y="24" width="96" height="46" rx="10" fill="rgba(167,139,250,0.14)" stroke="#a78bfa"/><text x="296" y="45" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Palindrome</text><text x="296" y="60" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">1221 = 1221</text>
      </svg>`
    },
    'm3-collatz': {
      caption: 'Collatz Rule → Always Hits 1',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Collatz conjecture rules for even and odd numbers">
        <rect x="14" y="20" width="120" height="54" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="74" y="43" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">If Even</text><text x="74" y="62" text-anchor="middle" fill="currentColor" font-size="10">n ÷ 2</text>
        <rect x="150" y="20" width="120" height="54" rx="10" fill="rgba(251,113,133,0.14)" stroke="#fb7185"/><text x="210" y="43" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">If Odd</text><text x="210" y="62" text-anchor="middle" fill="currentColor" font-size="10">3n + 1</text>
        <rect x="286" y="20" width="60" height="54" rx="10" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="316" y="52" text-anchor="middle" fill="#34d399" font-size="14" font-weight="700">→ 1</text>
      </svg>`
    },
    'm3-estimate': {
      caption: 'Rounding Rule on Number Line',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Rounding down 0-4 and rounding up 5-9">
        <line x1="36" y1="54" x2="324" y2="54" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>
        <line x1="180" y1="36" x2="180" y2="70" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="108" y="38" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">0–4: Round Down ←</text>
        <text x="252" y="38" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">→ 5–9: Round Up</text>
        <text x="180" y="84" text-anchor="middle" fill="#fbbf24" font-size="9">Midpoint (5) always rounds up</text>
      </svg>`
    },
    'm3-games': {
      caption: 'Winning Strategy — Work Backwards',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Control key target numbers to win">
        <rect x="14" y="28" width="76" height="38" rx="8" fill="rgba(167,139,250,0.14)" stroke="#a78bfa"/><text x="52" y="51" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">Start</text>
        <line x1="90" y1="47" x2="124" y2="47" stroke="#38bdf8" stroke-width="2"/>
        <rect x="124" y="28" width="108" height="38" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="178" y="51" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Safe Checkpoint</text>
        <line x1="232" y1="47" x2="266" y2="47" stroke="#34d399" stroke-width="2"/>
        <rect x="266" y="28" width="80" height="38" rx="8" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="306" y="51" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Target</text>
      </svg>`
    },
    'm4-organise': {
      caption: 'Tally Marks — Groups of 5',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Tally marks showing 5 plus 3 equals 8">
        <g stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round">
          <line x1="118" y1="26" x2="118" y2="62"/><line x1="130" y1="26" x2="130" y2="62"/>
          <line x1="142" y1="26" x2="142" y2="62"/><line x1="154" y1="26" x2="154" y2="62"/>
          <line x1="112" y1="58" x2="160" y2="30" stroke="#fbbf24"/>
          <line x1="192" y1="26" x2="192" y2="62"/><line x1="204" y1="26" x2="204" y2="62"/><line x1="216" y1="26" x2="216" y2="62"/>
        </g>
        <text x="180" y="84" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">5 + 3 = 8</text>
      </svg>`
    },
    'm4-pictograph': {
      caption: 'Pictograph — Always Check the Key',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Pictograph key where one star equals 5 items">
        <rect x="44" y="18" width="272" height="60" rx="12" fill="rgba(251,191,36,0.1)" stroke="#fbbf24"/>
        <text x="180" y="42" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Key: ★ = 5 students</text>
        <text x="180" y="64" text-anchor="middle" fill="currentColor" font-size="11">★ ★ ★  =  3 × 5 = 15 students</text>
      </svg>`
    },
    'm4-bargraph': {
      caption: 'Bar Graph — Equal Width & Uniform Scale',
      svg: `<svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Labeled bar graph example">
        <line x1="64" y1="18" x2="64" y2="84" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.6"/>
        <line x1="64" y1="84" x2="310" y2="84" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.6"/>
        <rect x="92" y="46" width="38" height="38" rx="4" fill="rgba(56,189,248,0.4)" stroke="#38bdf8"/>
        <rect x="160" y="24" width="38" height="60" rx="4" fill="rgba(52,211,153,0.4)" stroke="#34d399"/>
        <rect x="228" y="54" width="38" height="30" rx="4" fill="rgba(251,191,36,0.4)" stroke="#fbbf24"/>
        <text x="180" y="100" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9">Equal bar width · Equal gap · Zero-based scale</text>
      </svg>`
    },
    'm5-common': {
      caption: 'Common Multiples & Factors (Venn)',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Venn overlap showing common multiples of 4 and 6">
        <circle cx="144" cy="52" r="36" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
        <circle cx="216" cy="52" r="36" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.5"/>
        <text x="122" y="56" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">4, 8, 16</text>
        <text x="180" y="56" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">12, 24</text>
        <text x="238" y="56" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">6, 18</text>
        <text x="180" y="99" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Overlap = Common multiples (LCM = 12)</text>
      </svg>`
    },
    'm5-primes': {
      caption: 'Prime vs Composite Numbers',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Prime numbers have exactly two factors">
        <rect x="14" y="16" width="160" height="64" rx="12" fill="rgba(52,211,153,0.14)" stroke="#34d399"/>
        <text x="94" y="39" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Prime (2 factors)</text>
        <text x="94" y="61" text-anchor="middle" fill="currentColor" font-size="9.5">2, 3, 5, 7, 11, 13…</text>
        <rect x="186" y="16" width="160" height="64" rx="12" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/>
        <text x="266" y="39" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Composite (&gt; 2 factors)</text>
        <text x="266" y="61" text-anchor="middle" fill="currentColor" font-size="9.5">4, 6, 8, 9, 10, 12…</text>
      </svg>`
    },
    'm5-coprime': {
      caption: 'Co-Prime Numbers — HCF = 1',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Co-prime pair 8 and 15 share only factor 1">
        <circle cx="148" cy="48" r="30" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/>
        <circle cx="212" cy="48" r="30" fill="rgba(167,139,250,0.16)" stroke="#a78bfa"/>
        <text x="130" y="52" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">8</text>
        <text x="180" y="52" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">1</text>
        <text x="230" y="52" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">15</text>
        <text x="180" y="90" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9">Only common factor is 1</text>
      </svg>`
    },
    'm5-factorise': {
      caption: 'Prime Factor Tree (24)',
      svg: `<svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Example prime factor tree for 24">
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
      </svg>`
    },
    'm5-divisibility': {
      caption: 'Fast Divisibility Rules',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Divisibility rules for 2, 3, 5, 9 and 10">
        <rect x="8" y="12" width="108" height="34" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/><text x="62" y="33" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">÷2: Last 0,2,4,6,8</text>
        <rect x="126" y="12" width="108" height="34" rx="8" fill="rgba(52,211,153,0.12)" stroke="#34d399"/><text x="180" y="33" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">÷5: Last 0 or 5</text>
        <rect x="244" y="12" width="108" height="34" rx="8" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/><text x="298" y="33" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">÷10: Ends in 0</text>
        <rect x="44" y="54" width="128" height="34" rx="8" fill="rgba(167,139,250,0.12)" stroke="#a78bfa"/><text x="108" y="75" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">÷3: Sum ÷ 3</text>
        <rect x="188" y="54" width="128" height="34" rx="8" fill="rgba(251,113,133,0.12)" stroke="#fb7185"/><text x="252" y="75" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="600">÷9: Sum ÷ 9</text>
      </svg>`
    },
    'm6-perimeter': {
      caption: 'Perimeter = Outer Boundary',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Perimeter around rectangle boundary">
        <rect x="100" y="20" width="160" height="58" rx="4" fill="rgba(56,189,248,0.06)" stroke="#34d399" stroke-width="3" stroke-dasharray="7 3"/>
        <text x="180" y="53" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">P = 2 × (L + B)</text>
        <text x="180" y="92" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">Sum of all outer sides (cm, m)</text>
      </svg>`
    },
    'm6-area': {
      caption: 'Area = Inside Square Units',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Area filled with unit squares">
        <rect x="116" y="16" width="128" height="64" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="148" y1="16" x2="148" y2="80" stroke="#38bdf8" stroke-opacity="0.5"/>
        <line x1="180" y1="16" x2="180" y2="80" stroke="#38bdf8" stroke-opacity="0.5"/>
        <line x1="212" y1="16" x2="212" y2="80" stroke="#38bdf8" stroke-opacity="0.5"/>
        <line x1="116" y1="48" x2="244" y2="48" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="180" y="96" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">Area = L × B (4 × 2 = 8 sq units)</text>
      </svg>`
    },
    'm6-triangle': {
      caption: 'Triangle = Half of a Rectangle',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Diagonal splits rectangle into two equal triangles">
        <rect x="116" y="16" width="128" height="64" fill="rgba(148,163,184,0.1)" stroke="currentColor" stroke-opacity="0.4" stroke-dasharray="4 3"/>
        <polygon points="116,80 244,80 116,16" fill="rgba(52,211,153,0.32)" stroke="#34d399" stroke-width="2"/>
        <text x="180" y="96" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Area = ½ × base × height</text>
      </svg>`
    },
    'm7-units': {
      caption: 'Fractional Units — Equal Shares',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="One fourth equal fractional share">
        <rect x="60" y="28" width="60" height="36" fill="rgba(56,189,248,0.45)" stroke="#38bdf8"/>
        <rect x="120" y="28" width="60" height="36" fill="rgba(148,163,184,0.08)" stroke="#38bdf8"/>
        <rect x="180" y="28" width="60" height="36" fill="rgba(148,163,184,0.08)" stroke="#38bdf8"/>
        <rect x="240" y="28" width="60" height="36" fill="rgba(148,163,184,0.08)" stroke="#38bdf8"/>
        <text x="180" y="84" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">1 shaded out of 4 equal parts = ¼</text>
      </svg>`
    },
    'm7-numberline': {
      caption: 'Mixed Fractions on Number Line',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Number line showing 1 and 1 half equals 3 halves">
        <line x1="40" y1="54" x2="320" y2="54" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
        <line x1="60" y1="42" x2="60" y2="66" stroke="currentColor"/><text x="60" y="80" text-anchor="middle" fill="currentColor" font-size="10">0</text>
        <line x1="180" y1="42" x2="180" y2="66" stroke="currentColor"/><text x="180" y="80" text-anchor="middle" fill="currentColor" font-size="10">1</text>
        <line x1="300" y1="42" x2="300" y2="66" stroke="currentColor"/><text x="300" y="80" text-anchor="middle" fill="currentColor" font-size="10">2</text>
        <circle cx="240" cy="54" r="6" fill="#34d399"/>
        <text x="240" y="34" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">1½ = 3/2</text>
      </svg>`
    },
    'm7-equivalent': {
      caption: 'Equivalent Fractions (Same Length)',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="1/2 equals 2/4 equals 4/8">
        <rect x="60" y="16" width="120" height="18" fill="rgba(56,189,248,0.45)" stroke="#38bdf8"/><rect x="180" y="16" width="120" height="18" fill="none" stroke="#38bdf8"/><text x="312" y="29" fill="#38bdf8" font-size="9.5" font-weight="700">1/2</text>
        <rect x="60" y="42" width="120" height="18" fill="rgba(52,211,153,0.45)" stroke="#34d399"/><rect x="180" y="42" width="120" height="18" fill="none" stroke="#34d399"/><line x1="120" y1="42" x2="120" y2="60" stroke="#34d399"/><text x="312" y="55" fill="#34d399" font-size="9.5" font-weight="700">2/4</text>
        <rect x="60" y="68" width="120" height="18" fill="rgba(251,191,36,0.45)" stroke="#fbbf24"/><rect x="180" y="68" width="120" height="18" fill="none" stroke="#fbbf24"/><text x="312" y="81" fill="#fbbf24" font-size="9.5" font-weight="700">4/8</text>
      </svg>`
    },
    'm7-compare-add': {
      caption: 'Same Denominator First, Then Add',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="1/4 plus 2/4 equals 3/4">
        <rect x="60" y="28" width="60" height="34" fill="rgba(56,189,248,0.5)" stroke="#38bdf8"/>
        <rect x="120" y="28" width="120" height="34" fill="rgba(52,211,153,0.5)" stroke="#34d399"/>
        <rect x="240" y="28" width="60" height="34" fill="rgba(148,163,184,0.08)" stroke="currentColor" stroke-opacity="0.35"/>
        <text x="180" y="82" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">1/4 + 2/4 = 3/4 (denominator stays same)</text>
      </svg>`
    },
    'm8-circle': {
      caption: 'Circle Parts (d = 2r)',
      svg: `<svg viewBox="0 0 360 120" class="ive-visual-svg" role="img" aria-label="Circle showing center, radius and diameter">
        <circle cx="180" cy="58" r="44" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="2"/>
        <line x1="136" y1="58" x2="224" y2="58" stroke="#34d399" stroke-width="2"/>
        <line x1="180" y1="58" x2="211" y2="27" stroke="#fbbf24" stroke-width="2.2"/>
        <circle cx="180" cy="58" r="3.5" fill="currentColor"/>
        <text x="206" y="40" fill="#fbbf24" font-size="10" font-weight="700">r</text>
        <text x="180" y="73" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Diameter = 2r</text>
        <text x="180" y="114" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9">Every point is distance r from center O</text>
      </svg>`
    },
    'm8-rect': {
      caption: 'Rectangle — 4 Right Angles',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Rectangle with four 90 degree corners">
        <rect x="108" y="20" width="144" height="60" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
        <path d="M 108 32 L 120 32 L 120 20" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <path d="M 240 20 L 240 32 L 252 32" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <path d="M 108 68 L 120 68 L 120 80" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <path d="M 240 80 L 240 68 L 252 68" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="180" y="54" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">All corners = 90°</text>
      </svg>`
    },
    'm8-diagonals': {
      caption: 'Diagonals of a Rectangle',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Equal bisecting diagonals in a rectangle">
        <rect x="108" y="18" width="144" height="62" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="108" y1="18" x2="252" y2="80" stroke="#34d399" stroke-width="2"/>
        <line x1="252" y1="18" x2="108" y2="80" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="180" cy="49" r="4" fill="#fb7185"/>
        <text x="180" y="94" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9">Equal length &amp; bisect each other at midpoint</text>
      </svg>`
    },
    'm8-equidistant': {
      caption: 'Equidistant Points — Intersecting Arcs',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Equal compass arcs from A and B meet on perpendicular bisector">
        <line x1="104" y1="54" x2="256" y2="54" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.6"/>
        <circle cx="104" cy="54" r="4" fill="#38bdf8"/><text x="92" y="58" fill="#38bdf8" font-size="10" font-weight="700">A</text>
        <circle cx="256" cy="54" r="4" fill="#fbbf24"/><text x="268" y="58" fill="#fbbf24" font-size="10" font-weight="700">B</text>
        <line x1="180" y1="14" x2="180" y2="94" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="180" cy="24" r="3.5" fill="#34d399"/><circle cx="180" cy="84" r="3.5" fill="#34d399"/>
        <text x="180" y="102" text-anchor="middle" fill="#34d399" font-size="8.5" font-weight="700">Every point on green line has PA = PB</text>
      </svg>`
    },
    'm9-line': {
      caption: 'Lines of Symmetry',
      svg: `<svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Lines of symmetry in a square and triangle">
        <rect x="64" y="24" width="60" height="60" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="94" y1="14" x2="94" y2="94" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="54" y1="54" x2="134" y2="54" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="56" y1="16" x2="132" y2="92" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="132" y1="16" x2="56" y2="92" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="94" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Square: 4 lines</text>
        <polygon points="266,22 232,84 300,84" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="1.8"/>
        <line x1="266" y1="14" x2="266" y2="94" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="266" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Isosceles △: 1 line</text>
      </svg>`
    },
    'm9-rotation': {
      caption: 'Rotational Symmetry (Turn Angle)',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="90 degree rotational symmetry order 4">
        <circle cx="180" cy="48" r="32" fill="none" stroke="#a78bfa" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="162" y="30" width="36" height="36" rx="4" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="180" y="92" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Square matches every 90° (Order = 4)</text>
      </svg>`
    },
    'm10-negative': {
      caption: 'Numbers Below Zero',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Integers below zero: temperature and sea level">
        <rect x="14" y="20" width="156" height="56" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
        <text x="92" y="44" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">−5 °C &lt; 0 °C &lt; +5 °C</text>
        <text x="92" y="62" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Freezing winters</text>
        <rect x="190" y="20" width="156" height="56" rx="12" fill="rgba(251,113,133,0.12)" stroke="#fb7185"/>
        <text x="268" y="44" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">Below Sea Level</text>
        <text x="268" y="62" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8.5">Basement −1, −2 floors</text>
      </svg>`
    },
    'm10-integers': {
      caption: 'Integer Ordering (Left is Smaller)',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Ordered integer number line from -3 to +3">
        <line x1="36" y1="50" x2="324" y2="50" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
        <text x="64" y="68" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">−3</text>
        <text x="103" y="68" text-anchor="middle" fill="#fb7185" font-size="10.5">−2</text>
        <text x="142" y="68" text-anchor="middle" fill="#fb7185" font-size="10.5">−1</text>
        <text x="180" y="68" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">0</text>
        <text x="218" y="68" text-anchor="middle" fill="#34d399" font-size="10.5">+1</text>
        <text x="257" y="68" text-anchor="middle" fill="#34d399" font-size="10.5">+2</text>
        <text x="296" y="68" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">+3</text>
        <text x="180" y="28" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9.5">← Smaller &nbsp;&nbsp;|&nbsp;&nbsp; Greater →</text>
      </svg>`
    },
    'm10-tokens': {
      caption: 'Zero-Pair Token Model (+ and − Cancel)',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Positive and negative tokens cancel to zero">
        <circle cx="96" cy="44" r="14" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.6"/><text x="96" y="49" text-anchor="middle" fill="#34d399" font-size="16" font-weight="700">+</text>
        <text x="128" y="49" text-anchor="middle" fill="currentColor" font-size="13">+</text>
        <circle cx="160" cy="44" r="14" fill="rgba(251,113,133,0.28)" stroke="#fb7185" stroke-width="1.6"/><text x="160" y="49" text-anchor="middle" fill="#fb7185" font-size="16" font-weight="700">−</text>
        <text x="200" y="49" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">=</text>
        <circle cx="240" cy="44" r="14" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="1.6"/><text x="240" y="49" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="700">0</text>
        <text x="180" y="82" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="9.5">One (+) and one (−) cancel each other out</text>
      </svg>`
    }
  });
})();
