const leftPanel = document.querySelector('[data-panel="left"]');
const bottomPanel = document.querySelector('[data-panel="bottom"]');
const palette = document.querySelector('[data-panel="palette"]');
const paletteInput = palette ? palette.querySelector('input') : null;
const tabList = document.querySelector('[data-role="tab-list"]');
const editorContent = document.querySelector('[data-role="editor-content"]');

const state = {
  docs: {},
  activeId: null,
  error: null,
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
};

const hidePalette = () => {
  if (!palette) return;
  palette.classList.add('is-hidden');
  palette.setAttribute('aria-hidden', 'true');
};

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
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    hidePalette();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
    event.preventDefault();
    showPalette();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  loadDocs();
});
