// ---------------------------------------------------------------------------
// SOCIAL SCIENCE MICRO-CONCEPT SVG PACK — All 16 concepts (Ch 1–16)
// Registered directly by conceptId for Quiz Answer Reveal (100% offline).
// ---------------------------------------------------------------------------
(function () {
  if (typeof window === 'undefined' || !window.DevamVisuals) return;

  window.DevamVisuals.registerConceptVisuals({
    'ssc1-grid': {
      caption: 'Latitude & Longitude Grid (15° = 1 hr)',
      svg: `<svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Earth latitude and longitude grid">
        <circle cx="180" cy="54" r="40" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.6"/>
        <line x1="140" y1="54" x2="220" y2="54" stroke="#34d399" stroke-width="2"/>
        <line x1="180" y1="14" x2="180" y2="94" stroke="#fbbf24" stroke-width="2"/>
        <ellipse cx="180" cy="54" rx="20" ry="40" fill="none" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="128" y="58" text-anchor="end" fill="#34d399" font-size="9" font-weight="700">Equator 0°</text>
        <text x="232" y="34" text-anchor="start" fill="#fbbf24" font-size="9" font-weight="700">Meridian 0°</text>
        <text x="180" y="106" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">IST = UTC + 5h 30m (82.5°E)</text>
      </svg>`
    },
    'ssc2-oceans': {
      caption: '7 Continents & 5 Oceans',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Earth surface covered by 71 percent oceans and 29 percent continents">
        <rect x="20" y="30" width="227" height="32" rx="6" fill="rgba(56,189,248,0.45)" stroke="#38bdf8"/>
        <rect x="247" y="30" width="93" height="32" rx="6" fill="rgba(52,211,153,0.45)" stroke="#34d399"/>
        <text x="133" y="50" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">5 Oceans (~71%)</text>
        <text x="293" y="50" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">7 Land (~29%)</text>
        <text x="180" y="82" text-anchor="middle" fill="currentColor" opacity="0.76" font-size="8.5">Largest ocean: Pacific · Largest continent: Asia</text>
      </svg>`
    },
    'ssc3-landforms': {
      caption: 'Three Major Landforms',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Elevation profile of Plain, Plateau and Mountain">
        <polyline points="20,76 116,76 138,44 218,44 246,72 288,18 334,76" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2.2"/>
        <text x="68" y="92" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Plain (flat)</text>
        <text x="178" y="92" text-anchor="middle" fill="#fbbf24" font-size="9.5" font-weight="700">Plateau (table)</text>
        <text x="288" y="92" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Mountain (peak)</text>
      </svg>`
    },
    'ssc4-timeline': {
      caption: 'BCE & CE Timeline (No Year Zero)',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="BCE and CE timeline with no year zero">
        <line x1="28" y1="50" x2="332" y2="50" stroke="currentColor" stroke-opacity="0.5" stroke-width="2"/>
        <line x1="180" y1="30" x2="180" y2="70" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="96" y="40" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">← BCE (counts down)</text>
        <text x="264" y="40" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">CE (counts up) →</text>
        <text x="180" y="84" text-anchor="middle" fill="#fbbf24" font-size="9" font-weight="700">1 BCE → 1 CE (No Year 0)</text>
      </svg>`
    },
    'ssc5-bharat': {
      caption: 'Evolution of India’s Names',
      svg: `<svg viewBox="0 0 360 96" class="ive-visual-svg" role="img" aria-label="Sapta Sindhu to Bharatavarsha to India">
        <rect x="8" y="28" width="82" height="38" rx="8" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/><text x="49" y="51" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">Sapta Sindhu</text>
        <line x1="90" y1="47" x2="100" y2="47" stroke="#fbbf24"/>
        <rect x="100" y="28" width="80" height="38" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399"/><text x="140" y="51" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">Jambudvipa</text>
        <line x1="180" y1="47" x2="190" y2="47" stroke="#34d399"/>
        <rect x="190" y="28" width="86" height="38" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="233" y="51" text-anchor="middle" fill="currentColor" font-size="8.5" font-weight="700">Bharatavarsha</text>
        <line x1="276" y1="47" x2="286" y2="47" stroke="#38bdf8"/>
        <rect x="286" y="28" width="66" height="38" rx="8" fill="rgba(167,139,250,0.18)" stroke="#a78bfa"/><text x="319" y="51" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">India</text>
      </svg>`
    },
    'ssc6-harappa': {
      caption: 'Harappan City Layout',
      svg: `<svg viewBox="0 0 360 110" class="ive-visual-svg" role="img" aria-label="Harappan city layout: raised Citadel and Lower Town">
        <rect x="28" y="28" width="96" height="58" rx="8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="76" y="53" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Citadel (West)</text>
        <text x="76" y="69" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Raised · Great Bath</text>
        <rect x="146" y="40" width="186" height="46" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
        <line x1="208" y1="40" x2="208" y2="86" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="3 2"/>
        <line x1="270" y1="40" x2="270" y2="86" stroke="#38bdf8" stroke-opacity="0.45" stroke-dasharray="3 2"/>
        <text x="239" y="61" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Lower Town (East)</text>
        <text x="239" y="75" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Grid streets · Covered drains</text>
      </svg>`
    },
    'ssc7-roots': {
      caption: 'India’s Cultural Roots',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Vedas, Upanishads, Buddhism and Jainism">
        <rect x="8" y="22" width="80" height="54" rx="10" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/><text x="48" y="53" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Vedas</text>
        <rect x="96" y="22" width="80" height="54" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/><text x="136" y="53" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="700">Upanishads</text>
        <rect x="184" y="22" width="80" height="54" rx="10" fill="rgba(52,211,153,0.12)" stroke="#34d399"/><text x="224" y="53" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Buddhism</text>
        <rect x="272" y="22" width="80" height="54" rx="10" fill="rgba(167,139,250,0.12)" stroke="#a78bfa"/><text x="312" y="53" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Jainism</text>
      </svg>`
    },
    'ssc8-unity': {
      caption: 'Unity in Diversity',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Shared unity across foods, languages, textiles and epics">
        <rect x="134" y="32" width="92" height="36" rx="18" fill="rgba(52,211,153,0.2)" stroke="#34d399"/>
        <text x="180" y="54" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Shared Unity</text>
        <text x="64" y="32" text-anchor="middle" fill="currentColor" font-size="9.5">Languages</text>
        <text x="296" y="32" text-anchor="middle" fill="currentColor" font-size="9.5">Cuisines</text>
        <text x="64" y="76" text-anchor="middle" fill="currentColor" font-size="9.5">Textiles</text>
        <text x="296" y="76" text-anchor="middle" fill="currentColor" font-size="9.5">Epics &amp; Arts</text>
      </svg>`
    },
    'ssc9-family': {
      caption: 'From Family to Community',
      svg: `<svg viewBox="0 0 360 108" class="ive-visual-svg" role="img" aria-label="Concentric circles of self, family and community">
        <ellipse cx="180" cy="54" rx="142" ry="42" fill="rgba(56,189,248,0.08)" stroke="#38bdf8"/>
        <text x="180" y="24" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Community</text>
        <ellipse cx="180" cy="56" rx="92" ry="28" fill="rgba(52,211,153,0.12)" stroke="#34d399"/>
        <text x="180" y="42" text-anchor="middle" fill="#34d399" font-size="9" font-weight="700">Family</text>
        <circle cx="180" cy="64" r="14" fill="rgba(251,191,36,0.22)" stroke="#fbbf24"/>
        <text x="180" y="68" text-anchor="middle" fill="#fbbf24" font-size="8.5" font-weight="700">You</text>
      </svg>`
    },
    'ssc10-democracy': {
      caption: 'Three Organs of Government',
      svg: `<svg viewBox="0 0 360 104" class="ive-visual-svg" role="img" aria-label="Legislature, Executive and Judiciary">
        <rect x="10" y="18" width="106" height="68" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
        <text x="63" y="44" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Legislature</text>
        <text x="63" y="64" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="8.5">Makes laws</text>
        <rect x="127" y="18" width="106" height="68" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399"/>
        <text x="180" y="44" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Executive</text>
        <text x="180" y="64" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="8.5">Implements laws</text>
        <rect x="244" y="18" width="106" height="68" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/>
        <text x="297" y="44" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Judiciary</text>
        <text x="297" y="64" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="8.5">Protects justice</text>
      </svg>`
    },
    'ssc11-rural': {
      caption: 'Three-Tier Panchayati Raj',
      svg: `<svg viewBox="0 0 360 112" class="ive-visual-svg" role="img" aria-label="Panchayati Raj pyramid: Zila Parishad, Block Samiti, Gram Panchayat">
        <rect x="108" y="12" width="144" height="26" rx="8" fill="rgba(167,139,250,0.18)" stroke="#a78bfa"/>
        <text x="180" y="29" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Zila Parishad (District)</text>
        <rect x="74" y="44" width="212" height="26" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/>
        <text x="180" y="61" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Panchayat Samiti (Block)</text>
        <rect x="38" y="76" width="284" height="26" rx="8" fill="rgba(52,211,153,0.16)" stroke="#34d399"/>
        <text x="180" y="93" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Gram Panchayat (Village)</text>
      </svg>`
    },
    'ssc12-urban': {
      caption: 'Urban Local Bodies by City Size',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Nagar Panchayat, Municipal Council and Municipal Corporation">
        <rect x="10" y="26" width="106" height="54" rx="10" fill="rgba(52,211,153,0.12)" stroke="#34d399"/>
        <text x="63" y="49" text-anchor="middle" fill="#34d399" font-size="9" font-weight="700">Nagar Panchayat</text>
        <text x="63" y="66" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8">Small town</text>
        <rect x="127" y="18" width="106" height="62" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
        <text x="180" y="45" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Municipal Council</text>
        <text x="180" y="62" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8">Medium city</text>
        <rect x="244" y="10" width="106" height="70" rx="10" fill="rgba(167,139,250,0.14)" stroke="#a78bfa"/>
        <text x="297" y="41" text-anchor="middle" fill="#a78bfa" font-size="9" font-weight="700">Municipal Corp.</text>
        <text x="297" y="58" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="8">Large metro</text>
      </svg>`
    },
    'ssc13-work': {
      caption: 'Economic vs Non-Economic Activities',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Paid economic work vs unpaid non-economic care work">
        <rect x="14" y="16" width="156" height="68" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399"/>
        <text x="92" y="42" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Economic (Paid)</text>
        <text x="92" y="62" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="8.5">Earns income / wages</text>
        <rect x="190" y="16" width="156" height="68" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24"/>
        <text x="268" y="42" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Non-Economic</text>
        <text x="268" y="62" text-anchor="middle" fill="currentColor" opacity="0.78" font-size="8.5">Care · Family · Seva</text>
      </svg>`
    },
    'ssc14-sectors': {
      caption: 'Primary → Secondary → Tertiary Chain',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Economic sectors value chain">
        <rect x="10" y="20" width="98" height="60" rx="10" fill="rgba(52,211,153,0.14)" stroke="#34d399"/>
        <text x="59" y="44" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Primary</text>
        <text x="59" y="62" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Farm · Mine</text>
        <line x1="108" y1="50" x2="131" y2="50" stroke="#34d399" stroke-width="2"/>
        <rect x="131" y="20" width="98" height="60" rx="10" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/>
        <text x="180" y="44" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Secondary</text>
        <text x="180" y="62" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Factories</text>
        <line x1="229" y1="50" x2="252" y2="50" stroke="#fbbf24" stroke-width="2"/>
        <rect x="252" y="20" width="98" height="60" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
        <text x="301" y="44" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Tertiary</text>
        <text x="301" y="62" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="8.5">Services</text>
      </svg>`
    },
    'ssc15-glossary': {
      caption: 'Four Strands of Social Science',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="History, Geography, Civics and Economics">
        <rect x="12" y="12" width="160" height="34" rx="8" fill="rgba(251,113,133,0.12)" stroke="#fb7185"/><text x="92" y="33" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">History · Past &amp; Sources</text>
        <rect x="188" y="12" width="160" height="34" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/><text x="268" y="33" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Geography · Earth &amp; Maps</text>
        <rect x="12" y="54" width="160" height="34" rx="8" fill="rgba(167,139,250,0.12)" stroke="#a78bfa"/><text x="92" y="75" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Civics · Governance</text>
        <rect x="188" y="54" width="160" height="34" rx="8" fill="rgba(52,211,153,0.12)" stroke="#34d399"/><text x="268" y="75" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Economics · Work &amp; Value</text>
      </svg>`
    },
    'ssc16-preamble': {
      caption: 'Core Ideals of the Preamble',
      svg: `<svg viewBox="0 0 360 100" class="ive-visual-svg" role="img" aria-label="Justice, Liberty, Equality and Fraternity">
        <rect x="8" y="22" width="80" height="54" rx="10" fill="rgba(251,191,36,0.14)" stroke="#fbbf24"/><text x="48" y="53" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">Justice</text>
        <rect x="96" y="22" width="80" height="54" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/><text x="136" y="53" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">Liberty</text>
        <rect x="184" y="22" width="80" height="54" rx="10" fill="rgba(52,211,153,0.14)" stroke="#34d399"/><text x="224" y="53" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">Equality</text>
        <rect x="272" y="22" width="80" height="54" rx="10" fill="rgba(167,139,250,0.14)" stroke="#a78bfa"/><text x="312" y="53" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">Fraternity</text>
      </svg>`
    }
  });
})();
