import { escapeHtml, escapeAttr } from "./template_utils.js";
import { markdownToHtml } from "./md_utils.js";


// ---------------------------------------------------------------------------------------
// App State

const defaultState = {
  docs: {},
  openTabs: [],
  activeId: null,
  error: null,
  leftOpen: true,
  autoSidebarCollapsed: false,
  bottomOpen: true,
  paletteOpen: false,
  theme: 'system',
  activeActivity: 'explorer',
  searchQuery: '',
  searchSelectedIndex: 0,
  paletteQuery: '',
  paletteSelectedIndex: 0,
  activities: [
    {
      id: "explorer",
      label: "Explorer",
      placeholderLetter: "E",
      keyboardMeta: "1",
    },
    {
      id: "search",
      label: "Search",
      placeholderLetter: "S",
      keyboardMeta: "2",
    },
  ],
};



// Central app state + actions, emitting reef:signal-app on change.
const appStore = reef.store(
  { ...defaultState },
  {
    patch(state, partial) {
      Object.assign(state, partial);
    },
    toggleLeft(state) {
      state.leftOpen = !state.leftOpen;
      state.autoSidebarCollapsed = false;
    },
    toggleBottom(state) {
      state.bottomOpen = !state.bottomOpen;
    },
    showPalette(state) {
      state.paletteOpen = true;
      state.paletteQuery = '';
      state.paletteSelectedIndex = 0;
    },
    hidePalette(state) {
      state.paletteOpen = false;
    },
    setActiveDoc(state, docId) {
      if (!state.docs[docId]) return;
      state.activeId = docId;
      addOpenTab(state, docId);
    },
    setActiveActivity(state, activity) {
      state.activeActivity = activity;
      state.leftOpen = true;
      if (activity === 'search') {
        state.searchSelectedIndex = 0;
      }
    },
    addActivity(state, activitySpec) {
      if (!activitySpec || !activitySpec.id)
        return;
      if (!state.activities.find(a => a.id === activitySpec.id))
        state.activities.push(activitySpec);
    },
    removeActivity(state, activitySpec) {
      if (!activitySpec || !activitySpec.id)
        return;
      const idx = state.activities.findIndex(a => a.id === activitySpec.id);
      if (idx >= 0) {
        if (state.activeActivity === activitySpec.id) {
          // re-select active activity if the one being removed is currently active
          let reselect = idx - 1;
          if (reselect < 0) {
            reselect = 0;
          }
          state.activeActivity = state.activities[reselect].id;
        }
        state.activities.splice(idx, 1);
      }
    },
    setSearchQuery(state, query) {
      state.searchQuery = query;
      state.searchSelectedIndex = 0;
    },
    moveSearchSelection(state, direction) {
      const items = buildSearchItems(state, state.searchQuery);
      if (!items.length) return;
      const lastIndex = items.length - 1;
      const currentIndex = getSearchSelectedIndex(state, items);
      const nextIndex = currentIndex + direction;
      state.searchSelectedIndex =
        nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
    },
    executeSearchSelection(state) {
      const items = buildSearchItems(state, state.searchQuery);
      const selectedIndex = getSearchSelectedIndex(state, items);
      const item = items[selectedIndex];
      if (item) {
        state.activeId = item.docId;
        addOpenTab(state, item.docId);
      }
    },
    toggleTheme(state) {
      state.theme =
        state.theme === 'light' ? 'dark' : state.theme === 'dark' ? 'system' : 'light';
    },
    setPaletteQuery(state, query) {
      state.paletteQuery = query;
      state.paletteSelectedIndex = 0;
    },
    movePaletteSelection(state, direction) {
      const items = buildPaletteItems(state);
      if (!items.length) return;
      const lastIndex = items.length - 1;
      const currentIndex = getPaletteSelectedIndex(state, items);
      const nextIndex = currentIndex + direction;
      state.paletteSelectedIndex =
        nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
    },
    executePaletteSelection(state) {
      const items = buildPaletteItems(state);
      const selectedIndex = getPaletteSelectedIndex(state, items);
      const item = items[selectedIndex];
      if (!item) return;
      if (item.type === 'command') {
        item.run();
        state.paletteOpen = false;
        state.paletteQuery = '';
        return;
      }
      if (item.type === 'doc') {
        state.activeId = item.docId;
        state.paletteOpen = false;
        state.paletteQuery = '';
        addOpenTab(state, item.docId);
      }
    },
    setDocs(state, docs) {
      state.docs = docs;
      state.error = null;
      const ids = Object.keys(docs);
      const preferredId = docs['notes.md'] ? 'notes.md' : ids[0] || null;
      state.activeId = preferredId;
      state.openTabs = preferredId ? [preferredId] : [];
    },
    closeTab(state, docId) {
      removeOpenTab(state, docId);
    },
    setError(state, message) {
      state.error = message;
    },
    setTheme(state, theme) {
      if (theme === 'light' || theme === 'dark' || theme === 'system') {
        state.theme = theme;
      }
    },
  },
  'app'
);

const PERSIST_KEY = 'appframe:ui';

// Persist view state to localStorage.
const persistState = (state) => {
  const payload = {
    leftOpen: state.leftOpen,
    bottomOpen: state.bottomOpen,
    activeId: state.activeId,
    theme: state.theme,
    activeActivity: state.activeActivity,
  };
  localStorage.setItem(PERSIST_KEY, JSON.stringify(payload));
};

// Restore view state from localStorage.
const restoreState = (appStore) => {
  const state = appStore.value;
  const raw = localStorage.getItem(PERSIST_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    const activity = state.activities.find(a => a.id === parsed.activeActivity);
    appStore.patch({
      leftOpen:
        typeof parsed.leftOpen === 'boolean' ? parsed.leftOpen : defaultState.leftOpen,
      bottomOpen:
        typeof parsed.bottomOpen === 'boolean'
          ? parsed.bottomOpen
          : defaultState.bottomOpen,
      activeId: typeof parsed.activeId === 'string' ? parsed.activeId : defaultState.activeId,
      theme:
        parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
          ? parsed.theme
          : defaultState.theme,
      activeActivity:
        activity ? activity.id : defaultState.activeActivity,
    });
  } catch (error) {
    localStorage.removeItem(PERSIST_KEY);
  }
};

// ---------------------------------------------------------------------------------------
// Commands

// Command palette actions.
const commands = [
  {
    id: 'toggle-left',
    label: 'Toggle sidebar',
    run: () => appStore.toggleLeft(),
  },
  {
    id: 'toggle-bottom',
    label: 'Toggle bottom panel',
    run: () => appStore.toggleBottom(),
  },
  {
    id: 'close-palette',
    label: 'Close command palette',
    run: () => appStore.hidePalette(),
  },
  {
    id: 'toggle-theme',
    label: 'Theme: Cycle next',
    run: () => appStore.toggleTheme(),
  },
  {
    id: 'theme-dark',
    label: 'Theme: Dark',
    run: () => appStore.setTheme('dark'),
  },
  {
    id: 'theme-light',
    label: 'Theme: Light',
    run: () => appStore.setTheme('light'),
  },
  {
    id: 'theme-system',
    label: 'Theme: System',
    run: () => appStore.setTheme('system'),
  },
];


// Highlight the first match of query inside text.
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

// Build a short snippet around the query to show in lists.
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

// Create a 3-letter badge for a doc ID.
const getDocBadge = (docId) => {
  const parts = docId.split('.');
  const ext = parts.length > 1 ? parts.pop() : 'file';
  return ext.slice(0, 3).toUpperCase();
};


// ---------------------------------------------------------------------------------------
// UI: Tabs

// Add a document to the open tabs list if missing.
const addOpenTab = (state, docId) => {
  if (!state.docs[docId]) return;
  if (!state.openTabs.includes(docId)) {
    state.openTabs.push(docId);
  }
};

// Remove a document from open tabs and update active selection.
const removeOpenTab = (state, docId) => {
  const index = state.openTabs.indexOf(docId);
  if (index === -1) return;
  state.openTabs.splice(index, 1);
  if (state.activeId !== docId) return;
  const nextId =
    state.openTabs[index] || state.openTabs[index - 1] || state.openTabs[0] || null;
  state.activeId = nextId;
};

// ---------------------------------------------------------------------------------------
// 

// Build search results for the sidebar.
const buildSearchItems = (state, query) => {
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

// Clamp the palette selection to the available items.
const getPaletteSelectedIndex = (state, items) => {
  if (!items.length) return 0;
  const max = items.length - 1;
  if (state.paletteSelectedIndex < 0 || state.paletteSelectedIndex > max) {
    return 0;
  }
  return state.paletteSelectedIndex;
};

// Clamp the search selection to the available items.
const getSearchSelectedIndex = (state, items) => {
  if (!items.length) return 0;
  const max = items.length - 1;
  if (state.searchSelectedIndex < 0 || state.searchSelectedIndex > max) {
    return 0;
  }
  return state.searchSelectedIndex;
};

// Build palette items from commands + docs.
const buildPaletteItems = (state) => {
  const normalized = state.paletteQuery.trim().toLowerCase();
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

// ---------------------------------------------------------------------------------------
// Demo: Editor

// Check if a document ID represents a markdown file.
const isMarkdownDoc = (docId) =>
  docId.toLowerCase().endsWith('.md') || docId.toLowerCase().endsWith('.markdown');

// Render the editor pane.
const editorTemplate = (state) => {
  if (state.error) {
    return `<p>${escapeHtml(state.error)}</p>`;
  }
  if (!state.activeId) {
    return '<p>No document selected.</p>';
  }
  const docId = escapeHtml(state.activeId);
  const rawBody = state.docs[state.activeId] || '';
  const body = isMarkdownDoc(state.activeId)
    ? `<div class="markdown-body">${markdownToHtml(rawBody)}</div>`
    : `<pre style="white-space: pre-wrap; margin: 12px 0 0;">${escapeHtml(
      rawBody
    )}</pre>`;
  return body;
};

// Render search results list.
const searchResultsTemplate = (state) => {
  const query = state.searchQuery.trim();
  if (!query) {
    return '<div class="search-item">Type to search documents.</div>';
  }
  const items = buildSearchItems(state, query);
  if (!items.length) {
    return '<div class="search-item">No results.</div>';
  }
  const selectedIndex = getSearchSelectedIndex(state, items);
  return items
    .map((item, index) => {
      const titleHtml = highlightMatch(item.title, query);
      const snippetHtml = highlightMatch(item.snippet, query);
      const isActive = index === selectedIndex ? ' is-active' : '';
      return `
        <button class="search-item secondary outline${isActive}" type="button" data-doc-id="${escapeAttr(
        item.docId
      )}" data-index="${index}" @onclick="onSearchClick">
          <span class="palette-title">${titleHtml}</span>
          <span class="palette-snippet">${snippetHtml}</span>
        </button>
      `;
    })
    .join('');
};

// Render command palette results list.
const paletteResultsTemplate = (state) => {
  const items = buildPaletteItems(state);
  if (!items.length) {
    return '<div class="palette-item">No results.</div>';
  }
  const selectedIndex = getPaletteSelectedIndex(state, items);
  return items
    .map((item, index) => {
      const titleHtml = highlightMatch(item.title, state.paletteQuery);
      const snippetHtml = highlightMatch(item.snippet || '', state.paletteQuery);
      const isActive = index === selectedIndex;
      const buttonClasses = `palette-item secondary outline${isActive ? ' is-active' : ''}`;
      const snippet = item.snippet
        ? `<span class="palette-snippet">${snippetHtml}</span>`
        : '';
      return `
        <button class="${buttonClasses}" type="button" data-index="${index}" @onclick="onPaletteClick">
          <span class="palette-title">${titleHtml}</span>
          ${snippet}
        </button>
      `;
    })
    .join('');
};



// Main UI template for the app shell.
const appTemplate = () => {
  const state = appStore.value;
  const tabItems = state.openTabs
    .filter((docId) => Boolean(state.docs[docId]))
    .map((docId) => {
      const badge = getDocBadge(docId);
      const isActive = docId === state.activeId;
      const buttonClasses = isActive ? 'tab-button' : 'tab-button secondary outline';
      const tabClass = isActive ? 'tab-shell is-active' : 'tab-shell';
      return `
        <li>
          <div class="${tabClass}">
            <button class="${buttonClasses}" type="button" role="tab" data-doc-id="${escapeAttr(
        docId
      )}" @onclick="onTabClick">
            <span class="tab-badge">${escapeHtml(badge)}</span>
            <span>${escapeHtml(docId)}</span>
          </button>
            <button
              class="tab-close"
              type="button"
              data-doc-id="${escapeAttr(docId)}"
              aria-label="Close ${escapeAttr(docId)}"
              @onclick="onTabClose"
            >
              x
            </button>
          </div>
        </li>
      `;
    })
    .join('');
  const fileItems = Object.keys(state.docs)
    .map((docId) => {
      const badge = getDocBadge(docId);
      const isActive = docId === state.activeId;
      const buttonClasses = `file-button${isActive ? ' is-active' : ''}`;
      return `
        <li>
          <button class="${buttonClasses}" type="button" data-doc-id="${escapeAttr(
        docId
      )}" @onclick="onFileClick">
            <span class="file-badge">${escapeHtml(badge)}</span>
            <span>${escapeHtml(docId)}</span>
          </button>
        </li>
      `;
    })
    .join('');

  const activityButtonsUL = "<ul>" + state.activities.map((activity) => {
    const isActive = state.activeActivity === activity.id;
    const title = activity.label;
    const icon = activity.placeholderLetter;
    const shortcut = '';
    return `<li>
        <button class="activity-button ${isActive ? '' : 'secondary outline'
      }" type="button" data-activity="${activity.id}" title="${title}${shortcut}" aria-label="${title}" @onclick="onActivityClick">
          ${icon}
        </button>
    </li>`;
  }).join("") + "</ul>";


  const activity = state.activities.find(a => a.id === state.activeActivity);
  let sidebarTitle = "?";
  if (activity) {
    sidebarTitle = activity.label;
  }


  const sidebarContents = {};
  sidebarContents.explorer = `
        <div class="sidebar-view ${state.activeActivity === 'explorer' ? '' : 'is-hidden'}" data-view="explorer">
          <details class="sidebar-section" open>
            <summary>Files</summary>
            <div>
              <ul class="file-list" data-role="file-list" tabindex="0" @onfocus="onFileListFocus" @onkeydown="onFileKeyDown">
                ${fileItems}
              </ul>
            </div>
          </details>
          <details class="sidebar-section" open>
            <summary>Metadata</summary>
            <div>
              <p>(ok, this is just a placeholder for another segment in the sidebar)</p>
            </div>
          </details>
        </div>`;

  sidebarContents.search = `
        <div class="sidebar-view ${state.activeActivity === 'search' ? '' : 'is-hidden'}" data-view="search">
          <div class="search-panel">
            <label for="sidebar-search">Search</label>
            <input id="sidebar-search" type="search" placeholder="Search docs..." data-role="search-input" value="${escapeAttr(
    state.searchQuery
  )}" @oninput="onSearchInput" @onkeydown="onSearchKeyDown" />
            <div class="search-results" data-role="search-results">
              ${searchResultsTemplate(state)}
            </div>
          </div>
        </div>`;

  sidebarContents.dude = `<em>Dude!</em>`;

  const sidebarInnards = sidebarContents[state.activeActivity];

  return `
    <aside class="activity-bar" aria-label="Activity Bar">
      <nav aria-label="Activity">
        ${activityButtonsUL}
      </nav>
    </aside>

    <aside class="sidebar ${state.leftOpen ? 'is-open' : 'is-collapsed'}" data-panel="left" aria-label="Sidebar">
      <header class="sidebar-header">
        <h2 data-role="sidebar-title">${sidebarTitle}</h2>
        <div class="sidebar-actions" role="group">
          <button class="secondary outline" type="button" data-action="toggle-left" title="Toggle sidebar (Ctrl+B)" @onclick="onToggleLeft">
            Hide
          </button>
        </div>
      </header>

      <div class="sidebar-content">
        ${sidebarInnards}
      </div>
    </aside>

    <section class="workbench" aria-label="Workbench">
      <header class="tabs">
        <nav aria-label="Open documents">
          <ul class="tab-list" role="tablist" data-role="tab-list">
            ${tabItems}
          </ul>
          <ul>
            <li>
              <button
                class="hamburger-button secondary outline"
                type="button"
                data-action="toggle-left"
                title="Toggle sidebar (Ctrl+B)"
                aria-label="Toggle sidebar"
                @onclick="onToggleLeft"
              >
                Menu
              </button>
            </li>
            <li>
              <button class="secondary outline" type="button" data-action="toggle-palette" title="Command palette (Ctrl+P)" @onclick="onTogglePalette">
                Cmd
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <section class="editor-area" aria-label="Editor">
        <article class="editor-placeholder" data-role="editor-content">
          ${editorTemplate(state)}
        </article>
      </section>
    </section>

    <section class="bottom-panel${state.bottomOpen ? '' : ' is-collapsed'}" data-panel="bottom" aria-label="Bottom Panel">
      ${bottomTemplate()}
    </section>

    <dialog
      class="command-palette"
      data-panel="palette"
      aria-hidden="${state.paletteOpen ? 'false' : 'true'}"
      ${state.paletteOpen ? 'open' : ''}
      @onclick="onPaletteBackdrop"
    >
      ${paletteTemplate()}
    </dialog>
  `;
};

// Render bottom panel content.
const bottomTemplate = () => {
  const consoleMarkdown = `Debug output and command entry will appear here.

- Ctrl/Cmd+P: open palette
- Esc: close palette
- Up/Down: move selection
- Enter: execute selection
- Ctrl/Cmd+B: toggle sidebar
- Ctrl/Cmd+J: toggle bottom panel
- Ctrl/Cmd+1: explorer
- Ctrl/Cmd+2: search`;
  return `
    <header class="bottom-header">
      <h2>Console</h2>
      <button class="secondary outline" type="button" data-action="toggle-bottom" title="Toggle bottom panel (Ctrl+J)" @onclick="onToggleBottom">
        Hide
      </button>
    </header>
    <div class="bottom-content markdown-body">
      ${markdownToHtml(consoleMarkdown)}
    </div>
  `;
};

// Render command palette overlay template.
const paletteTemplate = () => {
  const state = appStore.value;
  return `
    <article class="palette-dialog" aria-label="Command Palette">
      <input type="search" placeholder="Type a command..." data-role="palette-input" value="${escapeAttr(
    state.paletteQuery
  )}" @oninput="onPaletteInput" />
      <div class="palette-results" data-role="palette-results">
        ${paletteResultsTemplate(state)}
      </div>
    </article>
  `;
};

// Palette-specific event handlers.
const paletteEvents = {
  // Update the palette query as the user types.
  onPaletteInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    appStore.setPaletteQuery(target.value);
  },
  // Execute a palette selection click.
  onPaletteClick(event) {
    const button = event.target.closest('.palette-item');
    if (!button) return;
    const index = Number(button.getAttribute('data-index'));
    if (!Number.isNaN(index)) {
      appStore.patch({ paletteSelectedIndex: index });
      appStore.executePaletteSelection();
    }
  },
  // Close the palette when clicking outside the dialog.
  onPaletteBackdrop(event) {
    if (event.target === event.currentTarget) {
      appStore.hidePalette();
    }
  },
};

// UI event handlers wired via Reef templates.
const appEvents = {
  ...paletteEvents,
  // Handle activity bar clicks.
  onActivityClick(event) {
    const button = event.target.closest('[data-activity]');
    if (!button) return;
    const activity = button.getAttribute('data-activity');
    if (activity) {
      appStore.setActiveActivity(activity);
    }
  },
  // Toggle the left sidebar.
  onToggleLeft() {
    appStore.toggleLeft();
  },
  // Toggle the bottom panel via click or keyboard.
  onToggleBottom(event) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    appStore.toggleBottom();
  },
  // Open the command palette.
  onTogglePalette() {
    appStore.showPalette();
  },
  // Activate a tab selection.
  onTabClick(event) {
    const button = event.target.closest('.tab-button');
    if (!button) return;
    const docId = button.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
  },
  // Close an open tab.
  onTabClose(event) {
    event.preventDefault();
    event.stopPropagation();
    const button = event.target.closest('.tab-close');
    if (!button) return;
    const docId = button.getAttribute('data-doc-id');
    if (docId) {
      appStore.closeTab(docId);
    }
  },
  // Activate a file from the list.
  onFileClick(event) {
    const button = event.target.closest('.file-button');
    if (!button) return;
    const docId = button.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
  },
  // Focus the active file when the list receives focus.
  onFileListFocus(event) {
    const list = event.currentTarget;
    if (!(list instanceof HTMLElement)) return;
    if (document.activeElement !== list) return;
    const activeId = appStore.value.activeId;
    let targetButton = null;
    if (activeId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      targetButton = list.querySelector(
        `.file-button[data-doc-id="${CSS.escape(activeId)}"]`
      );
    }
    if (!targetButton) {
      targetButton = list.querySelector('.file-button');
    }
    if (targetButton instanceof HTMLElement) {
      targetButton.focus();
    }
  },
  // Handle keyboard navigation for the file list.
  onFileKeyDown(event) {
    const list = event.currentTarget;
    if (!(list instanceof HTMLElement)) return;
    const buttons = Array.from(list.querySelectorAll('.file-button'));
    if (!buttons.length) return;
    const activeEl = document.activeElement;
    let index = buttons.indexOf(activeEl);
    if (index === -1) {
      const activeId = appStore.value.activeId;
      if (activeId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
        const activeButton = list.querySelector(
          `.file-button[data-doc-id="${CSS.escape(activeId)}"]`
        );
        index = activeButton ? buttons.indexOf(activeButton) : 0;
      } else {
        index = 0;
      }
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = index + 1 >= buttons.length ? 0 : index + 1;
      buttons[nextIndex].focus();
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const nextIndex = index - 1 < 0 ? buttons.length - 1 : index - 1;
      buttons[nextIndex].focus();
    }
    if (event.key === 'Enter' && activeEl instanceof HTMLElement) {
      const button = activeEl.closest('.file-button');
      if (!button) return;
      const docId = button.getAttribute('data-doc-id');
      if (docId) {
        appStore.setActiveDoc(docId);
      }
    }
  },
  // Handle selection in search results.
  onSearchClick(event) {
    const button = event.target.closest('.search-item');
    if (!button) return;
    const docId = button.getAttribute('data-doc-id');
    const index = Number(button.getAttribute('data-index'));
    if (!Number.isNaN(index)) {
      appStore.patch({ searchSelectedIndex: index });
    }
    if (docId) {
      appStore.setActiveDoc(docId);
    }
  },
  // Update the search query as the user types.
  onSearchInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    appStore.setSearchQuery(target.value);
  },
  // Handle keyboard navigation in the search input.
  onSearchKeyDown(event) {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      appStore.moveSearchSelection(1);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      appStore.moveSearchSelection(-1);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      appStore.executeSearchSelection();
    }
  },
};

// ---------------------------------------------------------------------------------------
// UI: App Shell

const appSelector = ".app";
const appShell = document.querySelector(appSelector);
if (!appShell) {
  throw new Exception(`Couldn't find selector ${appSelector} to mount appShell on`);
}

// Connect app state-change events to app shell re-rendering
reef.component(appShell, appTemplate, { signals: ['app'], events: appEvents });


// Apply non-template state to the shell (classes, theme, visibility).
const applyShellState = (state) => {
  if (appShell) {
    appShell.classList.toggle('is-sidebar-collapsed', !state.leftOpen);
    appShell.classList.toggle('is-bottom-collapsed', !state.bottomOpen);
  }
  document.documentElement.classList.toggle('modal-is-open', state.paletteOpen);
  if (!state.paletteOpen && appShell) {
    const input = appShell.querySelector('[data-role="palette-input"]');
    if (input instanceof HTMLInputElement) {
      input.value = '';
    }
  }
  if (state.theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else if (state.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
};

// (CHEATING: side state to detect transition of certain app state)
const Previous = {
  paletteOpen: appStore.value.paletteOpen,
  activeActivity: appStore.value.activeActivity,
};

// React to state changes for focus, persistence, and shell classes.
document.addEventListener('reef:signal-app', (event) => {
  const state = event.detail;
  applyShellState(state);
  persistState(state);
  if (state.paletteOpen && !Previous.palleteOpen) {
    reef.focus('[data-role="palette-input"]');
  }
  if (state.activeActivity === 'search' && Previous.activeActivity !== 'search') {
    reef.focus('[data-role="search-input"]');
  }
  Previous.paletteOpen = state.paletteOpen;
  Previous.activeActivity = state.activeActivity;
});



// Codex added this to fix the search event bug, see S1 in BUGS.md.
// Goes straight-to-the-DOM and hotwires search event handlers. But it works. Thanks Codex.
document.addEventListener('reef:render', () => {
  const searchInput = appShell.querySelector('[data-role="search-input"]');
  if (searchInput instanceof HTMLInputElement) {
    if (searchInput.oninput !== appEvents.onSearchInput) {
      // console.log("FIXING onSearchInput");
      searchInput.oninput = appEvents.onSearchInput;
    }
    if (searchInput.onkeydown !== appEvents.onSearchKeyDown) {
      // console.log("FIXING onSearchKeyDown");
      searchInput.onkeydown = appEvents.onSearchKeyDown;
    }
  }
  // (secondary hack added by croz; dynamic addition of activity buttons jukes the @onclick reef stuff)
  appShell.querySelectorAll('button.activity-button').forEach(button => {
    if (button.onclick !== appEvents.onActivityClick) {
      button.onclick = appEvents.onActivityClick;
    }
  });
});

// Codex added this to fix the initial-tab-responsiveness issue
appShell.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const closeButton = event.target.closest('.tab-close');
  if (closeButton) {
    event.preventDefault();
    const docId = closeButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.closeTab(docId);
    }
    return;
  }
  const tab = event.target.closest('.tab-button');
  if (tab && !tab.onclick) {
    const docId = tab.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
    return;
  }
  const fileButton = event.target.closest('.file-button');
  if (fileButton && !fileButton.onclick) {
    const docId = fileButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
    return;
  }
  const searchButton = event.target.closest('.search-item');
  if (searchButton && !searchButton.onclick) {
    const docId = searchButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
  }
});

if (appShell) {
  reef.component(appShell, appTemplate, { signals: ['app'], events: appEvents });
}

// Codex added this to fix the search event bug, see S1 in BUGS.md.
// Goes straight-to-the-DOM and hotwires search event handlers. But it works. Thanks Codex.
// findme search
document.addEventListener('reef:render', () => {
  const searchInput = appShell.querySelector('[data-role="search-input"]');
  if (searchInput instanceof HTMLInputElement) {
    if (searchInput.oninput !== appEvents.onSearchInput) {
      // console.log("FIXING onSearchInput");
      searchInput.oninput = appEvents.onSearchInput;
    }
    if (searchInput.onkeydown !== appEvents.onSearchKeyDown) {
      // console.log("FIXING onSearchKeyDown");
      searchInput.onkeydown = appEvents.onSearchKeyDown;
    }
  }
  // (secondary hack added by croz; dynamic addition of activity buttons jukes the @onclick reef stuff)
  appShell.querySelectorAll('button.activity-button').forEach(button => {
    if (button.onclick !== appEvents.onActivityClick) {
      button.onclick = appEvents.onActivityClick;
    }
  });
});

// Codex added this to fix the initial-tab-responsiveness issue
// findme tabs
appShell.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const closeButton = event.target.closest('.tab-close');
  if (closeButton) {
    event.preventDefault();
    const docId = closeButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.closeTab(docId);
    }
    return;
  }
  const tab = event.target.closest('.tab-button');
  if (tab && !tab.onclick) {
    const docId = tab.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
    return;
  }
  const fileButton = event.target.closest('.file-button');
  if (fileButton && !fileButton.onclick) {
    const docId = fileButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
    return;
  }
  const searchButton = event.target.closest('.search-item');
  if (searchButton && !searchButton.onclick) {
    const docId = searchButton.getAttribute('data-doc-id');
    if (docId) {
      appStore.setActiveDoc(docId);
    }
  }
});


// ---------------------------------------------------------------------------------------
// UI: Keyboard Shortcuts

// Global keyboard shortcuts for palette, sidebar, and panels.
document.addEventListener('keydown', (event) => {
  const state = appStore.value;
  if (event.key === 'Escape') {
    appStore.hidePalette();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
    event.preventDefault();
    appStore.showPalette();
  }

  if (state.paletteOpen) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      appStore.movePaletteSelection(1);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      appStore.movePaletteSelection(-1);
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      appStore.executePaletteSelection();
    }
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
    event.preventDefault();
    appStore.toggleLeft();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'j') {
    event.preventDefault();
    appStore.toggleBottom();
  }

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'd') {
    event.preventDefault();
    appStore.addActivity({
      id: "dude",
      label: "Dude",
      placeholderLetter: "D",
      keyboardMeta: "3",
    });
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'f') {
    event.preventDefault();
    appStore.removeActivity({
      id: "dude",
    });
  }

  // Activities quick nav
  if ((event.metaKey || event.ctrlKey)) {
    const activity = state.activities.find(a => a.keyboardMeta === event.key);
    if (activity) {
      event.preventDefault();
      appStore.setActiveActivity(activity.id);
    }
  }
});



// ---------------------------------------------------------------------------------------
// UI: Responsiveness Hacks

const RESPONSIVE_SIDEBAR_BREAKPOINT = 1024;

// Collapse the sidebar automatically on narrower viewports.
const handleResponsiveSidebar = (appStore) => {
  const state = appStore.value;
  if (window.innerWidth <= RESPONSIVE_SIDEBAR_BREAKPOINT) {
    if (state.leftOpen) {
      appStore.patch({ leftOpen: false, autoSidebarCollapsed: true });
    }
    return;
  }
  if (state.autoSidebarCollapsed && !state.leftOpen) {
    appStore.patch({ leftOpen: true, autoSidebarCollapsed: false });
  }
};

// Re-evaluate sidebar layout on resize.
window.addEventListener('resize', () => {
  handleResponsiveSidebar(appStore);
});

// ---------------------------------------------------------------------------------------
// DEMO

// Load demo docs from local JSON.
const loadDocs = async (appStore) => {
  try {
    const response = await fetch('data/text-docs.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to load docs (${response.status})`);
    }
    const docs = await response.json();
    appStore.setDocs(docs);
  } catch (error) {
    appStore.setError('Unable to load documents. Check the data file.');
  }
};

// Initial app bootstrap and responsive sidebar sync.
document.addEventListener('DOMContentLoaded', () => {
  restoreState(appStore);
  loadDocs(appStore);
  applyShellState(appStore.value);
  handleResponsiveSidebar(appStore);
});
