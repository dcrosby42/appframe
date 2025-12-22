const leftPanel = document.querySelector('[data-panel="left"]');
const bottomPanel = document.querySelector('[data-panel="bottom"]');
const palette = document.querySelector('[data-panel="palette"]');
const paletteInput = document.querySelector('[data-role="palette-input"]');
const paletteResults = document.querySelector('[data-role="palette-results"]');
const tabList = document.querySelector('[data-role="tab-list"]');
const editorContent = document.querySelector('[data-role="editor-content"]');
const fileList = document.querySelector('[data-role="file-list"]');

const bus = window.mitt ? window.mitt() : { on() {}, emit() {} };

const state = {
  docs: {},
  activeId: null,
  error: null,
  leftOpen: true,
  bottomOpen: true,
  paletteOpen: false,
  theme: 'system',
};

const paletteState = {
  items: [],
  selectedIndex: 0,
  query: '',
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

const renderTabs = () => {
  if (!tabList) return;
  tabList.innerHTML = '';
  Object.keys(state.docs).forEach((docId) => {
    const button = document.createElement('button');
    button.className = 'tab';
    button.type = 'button';
    button.role = 'tab';
    button.dataset.docId = docId;
    button.textContent = docId;
    if (docId === state.activeId) {
      button.classList.add('is-active');
    }
    tabList.appendChild(button);
  });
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
    button.textContent = docId;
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

const renderApp = () => {
  renderPanels();
  renderTabs();
  renderExplorer();
  renderEditor();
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
      items.push({ type: 'command', label: command.label, run: command.run });
    }
  });

  Object.keys(state.docs).forEach((docId) => {
    const content = state.docs[docId].toLowerCase();
    if (
      !normalized ||
      docId.toLowerCase().includes(normalized) ||
      content.includes(normalized)
    ) {
      items.push({ type: 'doc', label: `Open ${docId}`, docId });
    }
  });

  return items;
};

const renderPalette = (query) => {
  if (!paletteResults) return;
  paletteState.items = buildPaletteItems(query);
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
    button.textContent = item.label;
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

  if (target.matches('[data-role="tab-list"] .tab')) {
    const docId = target.dataset.docId;
    if (docId) {
      setActiveDoc(docId);
    }
  }

  if (target.matches('[data-role="file-list"] .file-button')) {
    const docId = target.dataset.docId;
    if (docId) {
      setActiveDoc(docId);
    }
  }

  if (target.classList.contains('command-palette')) {
    hidePalette();
  }

  if (target.matches('[data-role="palette-results"] .palette-item')) {
    const index = Number(target.dataset.index);
    if (!Number.isNaN(index)) {
      paletteState.selectedIndex = index;
      executePaletteSelection();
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

bus.on('state:change', renderApp);
renderApp();

const PERSIST_KEY = 'appframe:ui';

const persistState = () => {
  const payload = {
    leftOpen: state.leftOpen,
    bottomOpen: state.bottomOpen,
    activeId: state.activeId,
    theme: state.theme,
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
    });
  } catch (error) {
    localStorage.removeItem(PERSIST_KEY);
  }
};

bus.on('state:change', persistState);
