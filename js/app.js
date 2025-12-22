const leftPanel = document.querySelector('[data-panel="left"]');
const bottomPanel = document.querySelector('[data-panel="bottom"]');
const palette = document.querySelector('[data-panel="palette"]');
const paletteInput = document.querySelector('[data-role="palette-input"]');
const paletteResults = document.querySelector('[data-role="palette-results"]');
const tabList = document.querySelector('[data-role="tab-list"]');
const editorContent = document.querySelector('[data-role="editor-content"]');

const state = {
  docs: {},
  activeId: null,
  error: null,
};

const paletteState = {
  items: [],
  selectedIndex: 0,
};

const toggleLeft = () => {
  if (!leftPanel) return;
  leftPanel.classList.toggle('is-collapsed');
};

const toggleBottom = () => {
  if (!bottomPanel) return;
  bottomPanel.classList.toggle('is-collapsed');
};

const showPalette = () => {
  if (!palette) return;
  palette.classList.remove('is-hidden');
  palette.setAttribute('aria-hidden', 'false');
  if (paletteInput) {
    paletteInput.value = '';
    paletteInput.focus();
  }
  renderPalette('');
};

const hidePalette = () => {
  if (!palette) return;
  palette.classList.add('is-hidden');
  palette.setAttribute('aria-hidden', 'true');
};

const isPaletteOpen = () =>
  !!palette && !palette.classList.contains('is-hidden');

const setActiveDoc = (docId) => {
  if (!state.docs[docId]) return;
  state.activeId = docId;
  renderTabs();
  renderEditor();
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
  paletteState.selectedIndex = 0;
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
};

const movePaletteSelection = (direction) => {
  if (!paletteState.items.length) return;
  const lastIndex = paletteState.items.length - 1;
  const nextIndex = paletteState.selectedIndex + direction;
  paletteState.selectedIndex =
    nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
  renderPalette(paletteInput ? paletteInput.value : '');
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
    state.docs = docs;
    state.activeId = Object.keys(docs)[0] || null;
    state.error = null;
  } catch (error) {
    state.error = 'Unable to load documents. Check the data file.';
  }
  renderTabs();
  renderEditor();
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

  if (target.matches('[data-role="tab-list"] .tab')) {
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
});

document.addEventListener('DOMContentLoaded', () => {
  loadDocs();
});

if (paletteInput) {
  paletteInput.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    renderPalette(target.value);
  });
}
