/**
 * Devam Shared Authentic Pronunciation Engine
 * Zero-build, 100% offline-ready using Web Speech API (smart BCP-47 voice picker)
 * with optional local MP3/M4A override (AUDIO/{LANG}/{key}.mp3).
 */
(function (global) {
  'use strict';

  const LANG_PROFILES = {
    ENGLISH:  { tags: ['en-IN', 'en-GB', 'en-US'], defaultRate: 0.96, label: 'English',  hint: 'en-IN / en-GB' },
    HINDI:    { tags: ['hi-IN'],                   defaultRate: 0.92, label: 'Hindi',    hint: 'hi-IN' },
    SANSKRIT: { tags: ['sa-IN', 'hi-IN'],          defaultRate: 0.84, label: 'Sanskrit', hint: 'sa-IN → hi-IN fallback' },
    JAPANESE: { tags: ['ja-JP'],                   defaultRate: 0.88, label: 'Japanese', hint: 'ja-JP' },
    FRENCH:   { tags: ['fr-FR', 'fr-CA', 'fr'],    defaultRate: 0.90, label: 'French',   hint: 'fr-FR' }
  };

  let cachedVoices = [];
  let activeAudio = null;
  let speaking = false;

  function loadVoices() {
    if (!('speechSynthesis' in global)) return [];
    try {
      cachedVoices = global.speechSynthesis.getVoices() || [];
    } catch (e) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if ('speechSynthesis' in global) {
    loadVoices();
    if (typeof global.speechSynthesis.addEventListener === 'function') {
      global.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

  function isLanguageSubject(subjectId) {
    const id = String(subjectId || '').toUpperCase();
    return Boolean(LANG_PROFILES[id]);
  }

  function getProfile(subjectId) {
    const id = String(subjectId || '').toUpperCase();
    return LANG_PROFILES[id] || LANG_PROFILES.ENGLISH;
  }

  function rankVoice(v, targetTag) {
    let score = 0;
    const vl = (v.lang || '').toLowerCase();
    const tl = targetTag.toLowerCase();
    const name = (v.name || '').toLowerCase();
    if (vl === tl) score += 100;
    else if (vl.startsWith(tl.split('-')[0])) score += 60;
    if (v.localService) score += 12;
    if (/enhanced|premium|natural|neural|google|kyoko|otoya|lekha|rishi|veena|samantha|thomas|amelie|audrey|aurelie|french/.test(name)) score += 20;
    return score;
  }

  function pickVoice(subjectId) {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return { voice: null, lang: getProfile(subjectId).tags[0], isFallback: false };
    const profile = getProfile(subjectId);
    for (let i = 0; i < profile.tags.length; i++) {
      const tag = profile.tags[i];
      const base = tag.split('-')[0].toLowerCase();
      const matches = voices.filter(v => (v.lang || '').toLowerCase().startsWith(base));
      if (matches.length) {
        matches.sort((a, b) => rankVoice(b, tag) - rankVoice(a, tag));
        return { voice: matches[0], lang: matches[0].lang || tag, isFallback: i > 0 };
      }
    }
    return { voice: null, lang: profile.tags[0], isFallback: true };
  }

  function cleanTextForSpeech(text, subjectId) {
    let s = String(text || '');
    s = s.replace(/<[^>]+>/g, ' ');
    s = s.replace(/^[•\-*▸▹›→↳✓\d.)\s]+/, '');
    // For Japanese/Hindi/Sanskrit, strip trailing English gloss inside parentheses when script characters exist
    const id = String(subjectId || '').toUpperCase();
    if (id === 'JAPANESE' && /[\u3040-\u30ff\u4e00-\u9faf]/.test(s)) {
      s = s.replace(/\([^)]*[A-Za-z][^)]*\)/g, ' ');
    }
    if (id === 'FRENCH') {
      s = s.replace(/\([^)]*\)/g, ' ');
    }
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function stop() {
    speaking = false;
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function speakWithTts(text, opts) {
    if (!('speechSynthesis' in global)) {
      if (opts.onEnd) opts.onEnd(false);
      return false;
    }
    const clean = cleanTextForSpeech(text, opts.subjectId);
    if (!clean) {
      if (opts.onEnd) opts.onEnd(false);
      return false;
    }
    const profile = getProfile(opts.subjectId);
    const picked = pickVoice(opts.subjectId);
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = opts.lang || picked.lang;
    if (picked.voice) utter.voice = picked.voice;
    const baseRate = typeof opts.rate === 'number' ? opts.rate : profile.defaultRate;
    utter.rate = opts.slow ? Math.max(0.58, +(baseRate * 0.72).toFixed(2)) : baseRate;
    utter.pitch = 1.0;

    speaking = true;
    if (opts.onStart) opts.onStart(picked);
    utter.onend = () => {
      speaking = false;
      if (opts.onEnd) opts.onEnd(true);
    };
    utter.onerror = () => {
      speaking = false;
      if (opts.onEnd) opts.onEnd(false);
    };
    try {
      global.speechSynthesis.cancel();
      global.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      speaking = false;
      if (opts.onEnd) opts.onEnd(false);
      return false;
    }
  }

  function speak(text, options) {
    const opts = options || {};
    stop();

    if (opts.audioUrl) {
      try {
        const audio = new Audio(opts.audioUrl);
        activeAudio = audio;
        speaking = true;
        if (opts.onStart) opts.onStart({ lang: getProfile(opts.subjectId).tags[0], isNativeAudio: true });
        audio.onended = () => {
          speaking = false;
          activeAudio = null;
          if (opts.onEnd) opts.onEnd(true);
        };
        audio.onerror = () => {
          activeAudio = null;
          speakWithTts(text, opts);
        };
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            activeAudio = null;
            speakWithTts(text, opts);
          });
        }
        return true;
      } catch (e) {
        activeAudio = null;
      }
    }
    return speakWithTts(text, opts);
  }

  function getStatusLabel(subjectId) {
    const picked = pickVoice(subjectId);
    const id = String(subjectId || '').toUpperCase();
    if (!picked.voice) return getProfile(id).hint;
    if (id === 'SANSKRIT' && picked.isFallback) return `${picked.lang} fallback`;
    return `${picked.lang} · ${(picked.voice.name || 'Voice').split(' ')[0]}`;
  }

  global.DevamPronounce = {
    isLanguageSubject,
    getProfile,
    pickVoice,
    cleanTextForSpeech,
    getStatusLabel,
    speak,
    stop,
    isSpeaking: () => speaking
  };
})(typeof window !== 'undefined' ? window : globalThis);
