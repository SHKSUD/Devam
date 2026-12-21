/**
 * Class registry — the list of classes the app knows about.
 *
 * To add a new class (e.g. Class 7):
 *   1. Create classes/class7/ with curriculum.js, quiz.js, reference.js
 *      (copy the class6 files as a template; each ends with registerClassData('7', {...})).
 *   2. Put its PDFs in their own folder (e.g. CLASS_7/ALL_CHAPTERS/...) and point paths there.
 *   3. Add <script> tags for the new files in index.html.
 *   4. Set `available: true` for it below.
 */
const CLASS_REGISTRY = [
  { id: '6', label: 'Class 6', roman: 'VI', session: '2026–2027', available: true },
  { id: '7', label: 'Class 7', roman: 'VII', session: '2027–2028', available: false },
  { id: '10', label: 'Class 10 (Board)', roman: 'X', session: '2026–2027', available: true }
];

const CLASS_DATA = {};
const ACTIVE_CLASS_KEY = 'study_active_class';

function registerClassData(classId, part) {
  CLASS_DATA[classId] = Object.assign(CLASS_DATA[classId] || {}, part);
}

/** Add one subject's concepts to a class (lets each subject live in its own file). */
function registerConcepts(classId, subjectId, chapters, onlyFillGaps = false) {
  const data = CLASS_DATA[classId] = CLASS_DATA[classId] || {};
  data.concepts = data.concepts || {};
  if (!onlyFillGaps || !data.concepts[subjectId]) {
    data.concepts[subjectId] = chapters;
  } else {
    const target = data.concepts[subjectId];
    Object.keys(chapters).forEach(ch => {
      if (!target[ch] || !target[ch].length) target[ch] = chapters[ch];
    });
  }
}

/** Register an official term/annual exam blueprint for a class and subject without polluting window.*. */
function registerExamBlueprint(classId, subjectId, blueprint) {
  const data = CLASS_DATA[classId] = CLASS_DATA[classId] || {};
  data.examBlueprints = data.examBlueprints || {};
  data.examBlueprints[subjectId] = blueprint;
}

function getActiveClass() {
  let id = null;
  try { id = localStorage.getItem(ACTIVE_CLASS_KEY); } catch (e) {}
  let meta = CLASS_REGISTRY.find(c => c.id === id && c.available && CLASS_DATA[c.id]);
  if (!meta) meta = CLASS_REGISTRY.find(c => c.available && CLASS_DATA[c.id]) || CLASS_REGISTRY[0];
  return { ...meta, data: CLASS_DATA[meta.id] || {} };
}

function setActiveClass(classId) {
  try { localStorage.setItem(ACTIVE_CLASS_KEY, classId); } catch (e) {}
  window.location.reload();
}

/** Storage key scoped to a class, so progress for Class 6 and Class 7 never mixes. */
function classStorageKey(name, classId) {
  return `study_${name}_c${classId}`;
}

/**
 * Canonical 8 Cognitive Mind-Building Pillars shared across all classes,
 * Deep Learning simulators, Interactive Labs, and Parent Command Center insights.
 */
const COGNITIVE_PILLARS = [
  {
    id: 'logical_deduction',
    order: 1,
    label: 'Logical Deduction',
    shortLabel: 'Deduction',
    subtitle: 'First-Principles Reasoning',
    icon: '🧠',
    accent: '#38BDF8',
    kidPrompt: 'Reason from core laws instead of memorizing rules.'
  },
  {
    id: 'step_decomposition',
    order: 2,
    label: 'Step-Wise Decomposition',
    shortLabel: 'Decomposition',
    subtitle: 'Algorithmic Problem Solving',
    icon: '🪜',
    accent: '#818CF8',
    kidPrompt: 'Break a big problem into small, clear steps.'
  },
  {
    id: 'scientific_rationality',
    order: 3,
    label: 'Scientific Rationality',
    shortLabel: 'Rationality',
    subtitle: 'Predict → Test → Revise',
    icon: '🔬',
    accent: '#34D399',
    kidPrompt: 'Lock a prediction first, test it, and learn from surprises.'
  },
  {
    id: 'divergent_creativity',
    order: 4,
    label: 'Divergent Creativity',
    shortLabel: 'Creativity',
    subtitle: 'Analogical & "What-If" Thinking',
    icon: '✨',
    accent: '#F472B6',
    kidPrompt: 'Connect ideas across nature, space, and everyday life.'
  },
  {
    id: 'epistemic_curiosity',
    order: 5,
    label: 'Epistemic Curiosity',
    shortLabel: 'Curiosity',
    subtitle: 'Question Framing & Exploration',
    icon: '🔭',
    accent: '#FBBF24',
    kidPrompt: 'Ask "why?" and explore extreme edge cases.'
  },
  {
    id: 'systems_thinking',
    order: 6,
    label: 'Systems Thinking',
    shortLabel: 'Systems',
    subtitle: 'Cause-and-Effect & Trade-Offs',
    icon: '⚙️',
    accent: '#A855F7',
    kidPrompt: 'See how changing one variable ripples through the whole system.'
  },
  {
    id: 'metacognition',
    order: 7,
    label: 'Metacognition',
    shortLabel: 'Metacognition',
    subtitle: 'Self-Debugging & Calm Error Analysis',
    icon: '🪞',
    accent: '#2DD4BF',
    kidPrompt: 'Spot your own traps calmly and upgrade your mental model.'
  },
  {
    id: 'deep_focus',
    order: 8,
    label: 'Deep Focus Stamina',
    shortLabel: 'Deep Focus',
    subtitle: 'Sustained Attention',
    icon: '🎯',
    accent: '#FB923C',
    kidPrompt: 'Stay locked on one hard problem until it clicks.'
  }
];

function getCognitivePillar(pillarId) {
  return COGNITIVE_PILLARS.find(p => p.id === pillarId) || null;
}
