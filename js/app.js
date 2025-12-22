const leftPanel = document.querySelector('[data-panel="left"]');
const bottomPanel = document.querySelector('[data-panel="bottom"]');
const palette = document.querySelector('[data-panel="palette"]');
const paletteInput = document.querySelector('[data-role="palette-input"]');
const paletteResults = document.querySelector('[data-role="palette-results"]');
const tabList = document.querySelector('[data-role="tab-list"]');
const editorContent = document.querySelector('[data-role="editor-content"]');
const fileList = document.querySelector('[data-role="file-list"]');
const appShell = document.querySelector('.app');
const activityButtons = Array.from(document.querySelectorAll('[data-activity]'));
const sidebarViews = Array.from(document.querySelectorAll('[data-view]'));
const sidebarTitle = document.querySelector('[data-role="sidebar-title"]');
const searchInput = document.querySelector('[data-role="search-input"]');
const searchResults = document.querySelector('[data-role="search-results"]');

const bus = window.mitt ? window.mitt() : { on() {}, emit() {} };

const state = {
  docs: {},
  activeId: null,
  error: null,
  leftOpen: true,
  bottomOpen: true,
  paletteOpen: false,
  theme: 'system',
  activeActivity: 'explorer',
  searchQuery: '',
};

const paletteState = {
  items: [],
  selectedIndex: 0,
  query: '',
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[char] || char;
  });

const highlightMatch = (text, query) => {
  if (!query) return escapeHtml(text);
  const lower = text.toLowerCase();
  const needle = query.toLowerCase();
  const index = lower.indexOf(needle);
  if (index === -1) return escapeHtml(text);
  const before = escapeHtml(text.slice(0, index));
  const match = escapeHtml(text.slice(index, index + needle.length));
  const after = escapeHtml(text.slice(index + needle.length));
  return `${before}<mark class="match">${match}</mark>${after}`;
};

const buildSnippet = (text, query) => {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return cleaned.length > 90 ? `${cleaned.slice(0, 90)}...` : cleaned;
  }
  const lower = cleaned.toLowerCase();
  const index = lower.indexOf(needle);
  if (index === -1) {
    return cleaned.length > 90 ? `${cleaned.slice(0, 90)}...` : cleaned;
  }
  const start = Math.max(0, index - 30);
  const end = Math.min(cleaned.length, index + needle.length + 40);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < cleaned.length ? '...' : '';
  return `${prefix}${cleaned.slice(start, end)}${suffix}`;
};

const getDocBadge = (docId) => {
  const parts = docId.split('.');
  const ext = parts.length > 1 ? parts.pop() : 'file';
  return ext.slice(0, 3).toUpperCase();
};

const setState = (partial) => {
  Object.assign(state, partial);
  bus.emit('state:change', state);
};

const toggleLeft = () => {
  setState({ leftOpen: !state.leftOpen });
};

const toggleBottom = () => {
  setState({ bottomOpen: !state.bottomOpen });
};

const showPalette = () => {
  paletteState.query = '';
  paletteState.selectedIndex = 0;
  setState({ paletteOpen: true });
};

const hidePalette = () => {
  setState({ paletteOpen: false });
};

const isPaletteOpen = () => state.paletteOpen;

const setActiveDoc = (docId) => {
  if (!state.docs[docId]) return;
  setState({ activeId: docId });
};

const setActiveActivity = (activity) => {
  setState({ activeActivity: activity, leftOpen: true });
};

const renderTabs = () => {
  if (!tabList) return;
  tabList.innerHTML = '';
  Object.keys(state.docs).forEach((docId) => {
    const button = document.createElement('button');
    button.className = 'tab';
    button.type = 'button';
    button.role = 'tab';
    button.dataset.docId = docId;
    const badge = document.createElement('span');
    badge.className = 'tab-badge';
    badge.textContent = getDocBadge(docId);
    const label = document.createElement('span');
    label.textContent = docId;
    button.appendChild(badge);
    button.appendChild(label);
    if (docId === state.activeId) {
      button.classList.add('is-active');
    }
    tabList.appendChild(button);
  });

  const activeTab = tabList.querySelector('.tab.is-active');
  if (activeTab) {
    requestAnimationFrame(() => {
      activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }
};

const renderExplorer = () => {
  if (!fileList) return;
  fileList.innerHTML = '';
  Object.keys(state.docs).forEach((docId) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'file-button';
    button.dataset.docId = docId;
    const badge = document.createElement('span');
    badge.className = 'file-badge';
    badge.textContent = getDocBadge(docId);
    const label = document.createElement('span');
    label.textContent = docId;
    button.appendChild(badge);
    button.appendChild(label);
    if (docId === state.activeId) {
      button.classList.add('is-active');
    }
    item.appendChild(button);
    fileList.appendChild(item);
  });
};

const renderEditor = () => {
  if (!editorContent) return;
  editorContent.innerHTML = '';

  if (state.error) {
    const message = document.createElement('p');
    message.textContent = state.error;
    editorContent.appendChild(message);
    return;
  }

  if (!state.activeId) {
    const message = document.createElement('p');
    message.textContent = 'No document selected.';
    editorContent.appendChild(message);
    return;
  }

  const heading = document.createElement('h3');
  heading.textContent = state.activeId;
  const body = document.createElement('pre');
  body.textContent = state.docs[state.activeId];
  body.style.whiteSpace = 'pre-wrap';
  body.style.margin = '12px 0 0';
  editorContent.appendChild(heading);
  editorContent.appendChild(body);
};

const renderPanels = () => {
  if (appShell) {
    appShell.classList.toggle('is-sidebar-collapsed', !state.leftOpen);
  }
  if (leftPanel) {
    leftPanel.classList.toggle('is-collapsed', !state.leftOpen);
  }
  if (bottomPanel) {
    bottomPanel.classList.toggle('is-collapsed', !state.bottomOpen);
  }
  if (palette) {
    palette.classList.toggle('is-hidden', !state.paletteOpen);
    palette.setAttribute('aria-hidden', state.paletteOpen ? 'false' : 'true');
  }
  if (state.paletteOpen && paletteInput) {
    paletteInput.focus();
  }
  if (state.theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else if (state.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
};

const renderActivity = () => {
  activityButtons.forEach((button) => {
    const activity = button.dataset.activity;
    button.classList.toggle('is-active', activity === state.activeActivity);
  });

  sidebarViews.forEach((view) => {
    view.classList.toggle('is-hidden', view.dataset.view !== state.activeActivity);
  });

  if (sidebarTitle) {
    sidebarTitle.textContent =
      state.activeActivity === 'search' ? 'Search' : 'Explorer';
  }
};

const buildSearchItems = (query) => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return Object.keys(state.docs)
    .filter((docId) => {
      const content = state.docs[docId].toLowerCase();
      return docId.toLowerCase().includes(normalized) || content.includes(normalized);
    })
    .map((docId) => ({
      docId,
      title: docId,
      snippet: buildSnippet(state.docs[docId], normalized),
    }));
};

const renderSearchResults = () => {
  if (!searchResults) return;
  const query = state.searchQuery.trim();
  searchResults.innerHTML = '';
  if (searchInput) {
    searchInput.value = state.searchQuery;
  }

  if (!query) {
    const empty = document.createElement('div');
    empty.className = 'search-item';
    empty.textContent = 'Type to search documents.';
    searchResults.appendChild(empty);
    return;
  }

  const items = buildSearchItems(query);
  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'search-item';
    empty.textContent = 'No results.';
    searchResults.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'search-item';
    button.dataset.docId = item.docId;
    if (item.docId === state.activeId) {
      button.classList.add('is-active');
    }
    const titleHtml = highlightMatch(item.title, query);
    const snippetHtml = highlightMatch(item.snippet, query);
    button.innerHTML = `<span class="palette-title">${titleHtml}</span><span class="palette-snippet">${snippetHtml}</span>`;
    searchResults.appendChild(button);
  });
};

const renderApp = () => {
  renderPanels();
  renderActivity();
  renderTabs();
  renderExplorer();
  renderEditor();
  renderSearchResults();
  if (state.paletteOpen) {
    renderPalette(paletteState.query);
  }
};

const commands = [
  {
    id: 'toggle-left',
    label: 'Toggle sidebar',
    run: toggleLeft,
  },
  {
    id: 'toggle-bottom',
    label: 'Toggle bottom panel',
    run: toggleBottom,
  },
  {
    id: 'close-palette',
    label: 'Close command palette',
    run: hidePalette,
  },
  {
    id: 'toggle-theme',
    label: 'Toggle theme',
    run: () => {
      const nextTheme =
        state.theme === 'light' ? 'dark' : state.theme === 'dark' ? 'system' : 'light';
      setState({ theme: nextTheme });
      persistState();
    },
  },
];

const buildPaletteItems = (query) => {
  const normalized = query.trim().toLowerCase();
  const items = [];

  commands.forEach((command) => {
    if (!normalized || command.label.toLowerCase().includes(normalized)) {
      items.push({
        type: 'command',
        title: command.label,
        snippet: 'Command',
        run: command.run,
      });
    }
  });

  Object.keys(state.docs).forEach((docId) => {
    const content = state.docs[docId].toLowerCase();
    if (
      !normalized ||
      docId.toLowerCase().includes(normalized) ||
      content.includes(normalized)
    ) {
      items.push({
        type: 'doc',
        title: `Open ${docId}`,
        docId,
        snippet: buildSnippet(state.docs[docId], normalized),
      });
    }
  });

  return items;
};

const renderPalette = (query) => {
  if (!paletteResults) return;
  paletteState.items = buildPaletteItems(query);
  if (paletteState.selectedIndex >= paletteState.items.length) {
    paletteState.selectedIndex = 0;
  }
  paletteResults.innerHTML = '';

  if (paletteState.items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'palette-item';
    empty.textContent = 'No results.';
    paletteResults.appendChild(empty);
    return;
  }

  paletteState.items.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'palette-item';
    button.dataset.index = String(index);
    const titleHtml = highlightMatch(item.title, query);
    const snippetHtml = highlightMatch(item.snippet || '', query);
    button.innerHTML = `<span class="palette-title">${titleHtml}</span>`;
    if (item.snippet) {
      button.innerHTML += `<span class="palette-snippet">${snippetHtml}</span>`;
    }
    if (index === paletteState.selectedIndex) {
      button.classList.add('is-active');
    }
    paletteResults.appendChild(button);
  });

  if (paletteInput) {
    paletteInput.value = query;
  }
};

const movePaletteSelection = (direction) => {
  if (!paletteState.items.length) return;
  const lastIndex = paletteState.items.length - 1;
  const nextIndex = paletteState.selectedIndex + direction;
  paletteState.selectedIndex =
    nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
  renderPalette(paletteState.query);
};

const executePaletteSelection = () => {
  const item = paletteState.items[paletteState.selectedIndex];
  if (!item) return;
  if (item.type === 'command') {
    item.run();
    return;
  }
  if (item.type === 'doc') {
    setActiveDoc(item.docId);
    hidePalette();
  }
};

const loadDocs = async () => {
  try {
    const response = await fetch('data/text-docs.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to load docs (${response.status})`);
    }
    const docs = await response.json();
    setState({
      docs,
      activeId: Object.keys(docs)[0] || null,
      error: null,
    });
  } catch (error) {
    setState({ error: 'Unable to load documents. Check the data file.' });
  }
};

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const activityButton = target.closest('[data-activity]');
  if (activityButton) {
    const activity = activityButton.getAttribute('data-activity');
    if (activity) {
      setActiveActivity(activity);
    }
  }

  const accordionTrigger = target.closest('.accordion-trigger');
  if (accordionTrigger) {
    const item = accordionTrigger.closest('.accordion-item');
    if (item) {
      item.classList.toggle('is-collapsed');
      const expanded = !item.classList.contains('is-collapsed');
      accordionTrigger.setAttribute('aria-expanded', String(expanded));
    }
  }

  if (target.matches('[data-action="toggle-left"]')) {
    toggleLeft();
  }

  if (target.matches('[data-action="toggle-bottom"]')) {
    toggleBottom();
  }

  if (target.matches('[data-action="toggle-palette"]')) {
    showPalette();
  }

  if (target.matches('[data-action="toggle-theme"]')) {
    const nextTheme =
      state.theme === 'light' ? 'dark' : state.theme === 'dark' ? 'system' : 'light';
    setState({ theme: nextTheme });
    persistState();
  }

  const tabButton = target.closest('[data-role="tab-list"] .tab');
  if (tabButton) {
    const docId = tabButton.getAttribute('data-doc-id');
    if (docId) {
      setActiveDoc(docId);
    }
  }

  const fileButton = target.closest('[data-role="file-list"] .file-button');
  if (fileButton) {
    const docId = fileButton.getAttribute('data-doc-id');
    if (docId) {
      setActiveDoc(docId);
    }
  }

  if (target.classList.contains('command-palette')) {
    hidePalette();
  }

  const paletteButton = target.closest('[data-role="palette-results"] .palette-item');
  if (paletteButton) {
    const index = Number(paletteButton.getAttribute('data-index'));
    if (!Number.isNaN(index)) {
      paletteState.selectedIndex = index;
      executePaletteSelection();
    }
  }

  const searchButton = target.closest('[data-role="search-results"] .search-item');
  if (searchButton) {
    const docId = searchButton.getAttribute('data-doc-id');
    if (docId) {
      setActiveDoc(docId);
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    hidePalette();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
    event.preventDefault();
    showPalette();
  }

  if (isPaletteOpen()) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      movePaletteSelection(1);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      movePaletteSelection(-1);
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      executePaletteSelection();
    }
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
    event.preventDefault();
    toggleLeft();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'j') {
    event.preventDefault();
    toggleBottom();
  }

  if ((event.metaKey || event.ctrlKey) && event.key === '1') {
    event.preventDefault();
    setActiveActivity('explorer');
  }

  if ((event.metaKey || event.ctrlKey) && event.key === '2') {
    event.preventDefault();
    setActiveActivity('search');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  restoreState();
  loadDocs();
});

if (paletteInput) {
  paletteInput.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    paletteState.query = target.value;
    renderPalette(paletteState.query);
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    setState({ searchQuery: target.value });
  });
}

bus.on('state:change', renderApp);
renderApp();

const PERSIST_KEY = 'appframe:ui';

const persistState = () => {
  const payload = {
    leftOpen: state.leftOpen,
    bottomOpen: state.bottomOpen,
    activeId: state.activeId,
    theme: state.theme,
    activeActivity: state.activeActivity,
  };
  localStorage.setItem(PERSIST_KEY, JSON.stringify(payload));
};

const restoreState = () => {
  const raw = localStorage.getItem(PERSIST_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    setState({
      leftOpen:
        typeof parsed.leftOpen === 'boolean' ? parsed.leftOpen : state.leftOpen,
      bottomOpen:
        typeof parsed.bottomOpen === 'boolean'
          ? parsed.bottomOpen
          : state.bottomOpen,
      activeId: typeof parsed.activeId === 'string' ? parsed.activeId : state.activeId,
      theme:
        parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
          ? parsed.theme
          : state.theme,
      activeActivity:
        parsed.activeActivity === 'search' || parsed.activeActivity === 'explorer'
          ? parsed.activeActivity
          : state.activeActivity,
    });
  } catch (error) {
    localStorage.removeItem(PERSIST_KEY);
  }
};

bus.on('state:change', persistState);
