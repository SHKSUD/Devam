// Initializer
document.addEventListener('DOMContentLoaded', () => {
  applySkin(appState.skin, true);
  if (appState.parentMode) {
    document.body.classList.add('parent-mode-active');
  }
  initClassSwitcher();
  initNavigation();
  initSearch();
  initScratchpad();
  initMusicPlayer();
  initTouchSwipeNavigation();
  window.addEventListener('message', handleLabPostMessage);

  // Lazy View Rendering: Route first, then render only the active boot view
  handleHashRoute();
  if (!renderedTabs.has(appState.activeTab || 'home')) {
    renderViewForTab(appState.activeTab || 'home', true);
  }

  // Hydrate durable progress from IndexedDB & register Offline PWA Service Worker
  hydrateFromIndexedDB();
  initPWAAndOffline();

  // Deduplicated URL hash / history listener
  window.addEventListener('hashchange', handleHashRoute);
  window.addEventListener('popstate', handleHashRoute);

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReaderModal();
      closeGeminiVideoModal();
      if (document.body.classList.contains('deep-focus-active') && typeof toggleDeepFocusMode === 'function') {
        toggleDeepFocusMode(false);
      }
      if (document.body.classList.contains('ive-focus-mode')) {
        exitFocusView();
      }
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      navigateToDestination('more');
      setTimeout(() => {
        const input = document.getElementById('moreQuickSearchInput');
        if (input) input.focus();
      }, 60);
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'j' || e.key === 'J')) {
      e.preventDefault();
      switchTab('formulas');
    }
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === 'ArrowLeft') handleGlobalSwipeStep(-1);
      if (e.key === 'ArrowRight') handleGlobalSwipeStep(1);
    }
  });
});

