const appShell = document.querySelector('.app');

// Escape user-provided strings for HTML content.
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

// Render markdown to HTML, falling back to escaped preformatted text.
const renderMarkdown = (value) => {
  if (
    typeof window !== 'undefined' &&
    window.marked &&
    typeof window.marked.parse === 'function'
  ) {
    return window.marked.parse(value);
  }
  const escaped = escapeHtml(value);
  return `<pre style="white-space: pre-wrap; margin: 12px 0 0;">${escaped}</pre>`;
};

// Check if a document ID represents a markdown file.
const isMarkdownDoc = (docId) =>
  docId.toLowerCase().endsWith('.md') || docId.toLowerCase().endsWith('.markdown');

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

// Create a 3-letter badge for a doc ID.
const getDocBadge = (docId) => {
  const parts = docId.split('.');
  const ext = parts.length > 1 ? parts.pop() : 'file';
  return ext.slice(0, 3).toUpperCase();
};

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
      id: 'explorer',
      label: 'Explorer',
      placeholderLetter: 'E',
      keyboardMeta: '1',
    },
    {
      id: 'search',
      label: 'Search',
      placeholderLetter: 'S',
      keyboardMeta: '2',
    },
  ],
};

const PERSIST_KEY = 'appframe:ui';
const RESPONSIVE_SIDEBAR_BREAKPOINT = 1024;

const applyShellState = (state) => {
  if (appShell) {
    appShell.classList.toggle('is-sidebar-collapsed', !state.leftOpen);
    appShell.classList.toggle('is-bottom-collapsed', !state.bottomOpen);
  }
  document.documentElement.classList.toggle('modal-is-open', state.paletteOpen);
  if (state.theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else if (state.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
};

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

const restoreState = (state) => {
  const raw = localStorage.getItem(PERSIST_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    const activity = state.activities.find((item) => item.id === parsed.activeActivity);
    state.leftOpen =
      typeof parsed.leftOpen === 'boolean' ? parsed.leftOpen : defaultState.leftOpen;
    state.bottomOpen =
      typeof parsed.bottomOpen === 'boolean'
        ? parsed.bottomOpen
        : defaultState.bottomOpen;
    state.activeId =
      typeof parsed.activeId === 'string' ? parsed.activeId : defaultState.activeId;
    state.theme =
      parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
        ? parsed.theme
        : defaultState.theme;
    state.activeActivity = activity ? activity.id : defaultState.activeActivity;
  } catch (error) {
    localStorage.removeItem(PERSIST_KEY);
  }
};

const loadDocs = async (state, setDocs, setError) => {
  try {
    const response = await fetch('data/text-docs.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to load docs (${response.status})`);
    }
    const docs = await response.json();
    setDocs(docs);
  } catch (error) {
    setError('Unable to load documents. Check the data file.');
  }
};

const handleResponsiveSidebar = (state) => {
  if (window.innerWidth <= RESPONSIVE_SIDEBAR_BREAKPOINT) {
    if (state.leftOpen) {
      state.leftOpen = false;
      state.autoSidebarCollapsed = true;
    }
    return;
  }
  if (state.autoSidebarCollapsed && !state.leftOpen) {
    state.leftOpen = true;
    state.autoSidebarCollapsed = false;
  }
};

if (appShell) {
  const {
    createApp,
    reactive,
    computed,
    watch,
    onMounted,
    onBeforeUnmount,
    nextTick,
  } = Vue;

  createApp({
    setup() {
      const state = reactive({ ...defaultState });
      let isHydrated = false;

      const toggleLeft = () => {
        state.leftOpen = !state.leftOpen;
        state.autoSidebarCollapsed = false;
      };

      const toggleBottom = () => {
        state.bottomOpen = !state.bottomOpen;
      };

      const showPalette = () => {
        state.paletteOpen = true;
        state.paletteQuery = '';
        state.paletteSelectedIndex = 0;
      };

      const hidePalette = () => {
        state.paletteOpen = false;
      };

      const setActiveDoc = (docId) => {
        if (!state.docs[docId]) return;
        state.activeId = docId;
        addOpenTab(state, docId);
      };

      const setActiveActivity = (activity) => {
        state.activeActivity = activity;
        state.leftOpen = true;
        if (activity === 'search') {
          state.searchSelectedIndex = 0;
        }
      };

      const addActivity = (activitySpec) => {
        if (!activitySpec || !activitySpec.id) return;
        if (!state.activities.find((activity) => activity.id === activitySpec.id)) {
          state.activities.push(activitySpec);
        }
      };

      const removeActivity = (activitySpec) => {
        if (!activitySpec || !activitySpec.id) return;
        const idx = state.activities.findIndex(
          (activity) => activity.id === activitySpec.id
        );
        if (idx >= 0) {
          if (state.activeActivity === activitySpec.id) {
            let reselect = idx - 1;
            if (reselect < 0) {
              reselect = 0;
            }
            state.activeActivity = state.activities[reselect].id;
          }
          state.activities.splice(idx, 1);
        }
      };

      const setSearchQuery = (query) => {
        state.searchQuery = query;
        state.searchSelectedIndex = 0;
      };

      const moveSearchSelection = (direction) => {
        const items = buildSearchItems(state, state.searchQuery);
        if (!items.length) return;
        const lastIndex = items.length - 1;
        const currentIndex = getSearchSelectedIndex(state, items);
        const nextIndex = currentIndex + direction;
        state.searchSelectedIndex =
          nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
      };

      const executeSearchSelection = () => {
        const items = buildSearchItems(state, state.searchQuery);
        const selectedIndex = getSearchSelectedIndex(state, items);
        const item = items[selectedIndex];
        if (item) {
          state.activeId = item.docId;
          addOpenTab(state, item.docId);
        }
      };

      const toggleTheme = () => {
        state.theme =
          state.theme === 'light' ? 'dark' : state.theme === 'dark' ? 'system' : 'light';
      };

      const setTheme = (theme) => {
        if (theme === 'light' || theme === 'dark' || theme === 'system') {
          state.theme = theme;
        }
      };

      const setPaletteQuery = (query) => {
        state.paletteQuery = query;
        state.paletteSelectedIndex = 0;
      };

      const movePaletteSelection = (direction) => {
        const items = paletteItems.value;
        if (!items.length) return;
        const lastIndex = items.length - 1;
        const currentIndex = getPaletteSelectedIndex(state, items);
        const nextIndex = currentIndex + direction;
        state.paletteSelectedIndex =
          nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
      };

      const executePaletteSelection = () => {
        const items = paletteItems.value;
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
      };

      const setDocs = (docs) => {
        state.docs = docs;
        state.error = null;
        const ids = Object.keys(docs);
        const preferredId = docs['notes.md'] ? 'notes.md' : ids[0] || null;
        state.activeId = preferredId;
        state.openTabs = preferredId ? [preferredId] : [];
      };

      const closeTab = (docId) => {
        removeOpenTab(state, docId);
      };

      const setError = (message) => {
        state.error = message;
      };

      const commands = [
        {
          id: 'toggle-left',
          label: 'Toggle sidebar',
          run: () => toggleLeft(),
        },
        {
          id: 'toggle-bottom',
          label: 'Toggle bottom panel',
          run: () => toggleBottom(),
        },
        {
          id: 'close-palette',
          label: 'Close command palette',
          run: () => hidePalette(),
        },
        {
          id: 'toggle-theme',
          label: 'Theme: Cycle next',
          run: () => toggleTheme(),
        },
        {
          id: 'theme-dark',
          label: 'Theme: Dark',
          run: () => setTheme('dark'),
        },
        {
          id: 'theme-light',
          label: 'Theme: Light',
          run: () => setTheme('light'),
        },
        {
          id: 'theme-system',
          label: 'Theme: System',
          run: () => setTheme('system'),
        },
      ];

      const paletteItems = computed(() => {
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
      });

      const openTabsList = computed(() =>
        state.openTabs.filter((docId) => Boolean(state.docs[docId]))
      );

      const fileIds = computed(() => Object.keys(state.docs));

      const sidebarTitle = computed(() => {
        const activity = state.activities.find(
          (activityItem) => activityItem.id === state.activeActivity
        );
        return activity ? activity.label : '?';
      });

      const editorHtml = computed(() => {
        if (state.error) {
          return `<p>${escapeHtml(state.error)}</p>`;
        }
        if (!state.activeId) {
          return '<p>No document selected.</p>';
        }
        const rawBody = state.docs[state.activeId] || '';
        if (isMarkdownDoc(state.activeId)) {
          return `<div class="markdown-body">${renderMarkdown(rawBody)}</div>`;
        }
        return `<pre style="white-space: pre-wrap; margin: 12px 0 0;">${escapeHtml(
          rawBody
        )}</pre>`;
      });

      const bottomHtml = computed(() => {
        const consoleMarkdown = `Debug output and command entry will appear here.

- Ctrl/Cmd+P: open palette
- Esc: close palette
- Up/Down: move selection
- Enter: execute selection
- Ctrl/Cmd+B: toggle sidebar
- Ctrl/Cmd+J: toggle bottom panel
- Ctrl/Cmd+1: explorer
- Ctrl/Cmd+2: search`;
        return renderMarkdown(consoleMarkdown);
      });

      const searchItems = computed(() => buildSearchItems(state, state.searchQuery));

      const searchSelectedIndex = computed(() =>
        getSearchSelectedIndex(state, searchItems.value)
      );

      const paletteSelectedIndex = computed(() =>
        getPaletteSelectedIndex(state, paletteItems.value)
      );

      const onPaletteBackdrop = (event) => {
        if (event.target === event.currentTarget) {
          hidePalette();
        }
      };

      const onPaletteClick = (item, index) => {
        if (!item) return;
        state.paletteSelectedIndex = index;
        executePaletteSelection();
      };

      const onSearchClick = (item, index) => {
        if (!item) return;
        state.searchSelectedIndex = index;
        if (item.docId) {
          setActiveDoc(item.docId);
        }
      };

      const onFileListFocus = (event) => {
        const list = event.currentTarget;
        if (!(list instanceof HTMLElement)) return;
        if (document.activeElement !== list) return;
        const activeId = state.activeId;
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
      };

      const onFileKeyDown = (event) => {
        const list = event.currentTarget;
        if (!(list instanceof HTMLElement)) return;
        const buttons = Array.from(list.querySelectorAll('.file-button'));
        if (!buttons.length) return;
        const activeEl = document.activeElement;
        let index = buttons.indexOf(activeEl);
        if (index === -1) {
          const activeId = state.activeId;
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
            setActiveDoc(docId);
          }
        }
      };

      const onSearchKeyDown = (event) => {
        if (!(event.target instanceof HTMLInputElement)) return;
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          moveSearchSelection(1);
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault();
          moveSearchSelection(-1);
        }
        if (event.key === 'Enter') {
          event.preventDefault();
          executeSearchSelection();
        }
      };

      const onGlobalKeyDown = (event) => {
        if (event.key === 'Escape') {
          hidePalette();
        }

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'p') {
          event.preventDefault();
          showPalette();
        }

        if (state.paletteOpen) {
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

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'd') {
          event.preventDefault();
          addActivity({
            id: 'dude',
            label: 'Dude',
            placeholderLetter: 'D',
            keyboardMeta: '3',
          });
        }

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'f') {
          event.preventDefault();
          removeActivity({
            id: 'dude',
          });
        }

        if (event.metaKey || event.ctrlKey) {
          const activity = state.activities.find(
            (item) => item.keyboardMeta === event.key
          );
          if (activity) {
            event.preventDefault();
            setActiveActivity(activity.id);
          }
        }
      };

      const onResize = () => handleResponsiveSidebar(state);

      onMounted(() => {
        restoreState(state);
        loadDocs(state, setDocs, setError);
        applyShellState(state);
        handleResponsiveSidebar(state);
        window.addEventListener('keydown', onGlobalKeyDown);
        window.addEventListener('resize', onResize);
        isHydrated = true;
      });

      onBeforeUnmount(() => {
        window.removeEventListener('keydown', onGlobalKeyDown);
        window.removeEventListener('resize', onResize);
      });

      watch(
        () => [
          state.leftOpen,
          state.bottomOpen,
          state.activeId,
          state.theme,
          state.activeActivity,
        ],
        () => {
          if (isHydrated) {
            persistState(state);
          }
        },
        { immediate: true }
      );

      watch(
        () => [state.leftOpen, state.bottomOpen, state.paletteOpen, state.theme],
        () => {
          applyShellState(state);
        },
        { immediate: true }
      );

      watch(
        () => state.paletteOpen,
        (isOpen) => {
          if (isOpen) {
            nextTick(() => {
              const input = appShell.querySelector('[data-role="palette-input"]');
              if (input instanceof HTMLInputElement) {
                input.focus();
              }
            });
          }
        }
      );

      watch(
        () => state.activeActivity,
        (activity, previous) => {
          if (activity === 'search' && previous !== 'search') {
            nextTick(() => {
              const input = appShell.querySelector('[data-role="search-input"]');
              if (input instanceof HTMLInputElement) {
                input.focus();
              }
            });
          }
        }
      );

      return {
        state,
        openTabsList,
        fileIds,
        sidebarTitle,
        paletteItems,
        searchItems,
        searchSelectedIndex,
        paletteSelectedIndex,
        editorHtml,
        bottomHtml,
        getDocBadge,
        highlightMatch,
        toggleLeft,
        toggleBottom,
        showPalette,
        hidePalette,
        setActiveDoc,
        setActiveActivity,
        setSearchQuery,
        setPaletteQuery,
        onPaletteBackdrop,
        onPaletteClick,
        onSearchClick,
        onFileListFocus,
        onFileKeyDown,
        onSearchKeyDown,
        closeTab,
      };
    },
    template: `
      <aside class="activity-bar" aria-label="Activity Bar">
        <nav aria-label="Activity">
          <ul>
            <li v-for="activity in state.activities" :key="activity.id">
              <button
                class="activity-button"
                :class="state.activeActivity === activity.id ? '' : 'secondary outline'"
                type="button"
                :data-activity="activity.id"
                :title="activity.label"
                :aria-label="activity.label"
                @click="setActiveActivity(activity.id)"
              >
                {{ activity.placeholderLetter }}
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      <aside
        class="sidebar"
        :class="state.leftOpen ? 'is-open' : 'is-collapsed'"
        data-panel="left"
        aria-label="Sidebar"
      >
        <header class="sidebar-header">
          <h2 data-role="sidebar-title">{{ sidebarTitle }}</h2>
          <div class="sidebar-actions" role="group">
            <button
              class="secondary outline"
              type="button"
              data-action="toggle-left"
              title="Toggle sidebar (Ctrl+B)"
              @click="toggleLeft"
            >
              Hide
            </button>
          </div>
        </header>

        <div class="sidebar-content">
          <div
            class="sidebar-view"
            :class="state.activeActivity === 'explorer' ? '' : 'is-hidden'"
            data-view="explorer"
          >
            <details class="sidebar-section" open>
              <summary>Files</summary>
              <div>
                <ul
                  class="file-list"
                  data-role="file-list"
                  tabindex="0"
                  @focus="onFileListFocus"
                  @keydown="onFileKeyDown"
                >
                  <li v-for="docId in fileIds" :key="docId">
                    <button
                      class="file-button"
                      :class="docId === state.activeId ? 'is-active' : ''"
                      type="button"
                      :data-doc-id="docId"
                      @click="setActiveDoc(docId)"
                    >
                      <span class="file-badge">{{ getDocBadge(docId) }}</span>
                      <span>{{ docId }}</span>
                    </button>
                  </li>
                </ul>
              </div>
            </details>
            <details class="sidebar-section" open>
              <summary>Metadata</summary>
              <div>
                <p>(ok, this is just a placeholder for another segment in the sidebar)</p>
              </div>
            </details>
          </div>

          <div
            class="sidebar-view"
            :class="state.activeActivity === 'search' ? '' : 'is-hidden'"
            data-view="search"
          >
            <div class="search-panel">
              <label for="sidebar-search">Search</label>
              <input
                id="sidebar-search"
                type="search"
                placeholder="Search docs..."
                data-role="search-input"
                :value="state.searchQuery"
                @input="setSearchQuery($event.target.value)"
                @keydown="onSearchKeyDown"
              />
              <div class="search-results" data-role="search-results">
                <div v-if="!state.searchQuery.trim()" class="search-item">
                  Type to search documents.
                </div>
                <div v-else-if="!searchItems.length" class="search-item">
                  No results.
                </div>
                <button
                  v-for="(item, index) in searchItems"
                  :key="item.docId"
                  class="search-item secondary outline"
                  :class="index === searchSelectedIndex ? 'is-active' : ''"
                  type="button"
                  :data-doc-id="item.docId"
                  :data-index="index"
                  @click="onSearchClick(item, index)"
                >
                  <span class="palette-title" v-html="highlightMatch(item.title, state.searchQuery)"></span>
                  <span class="palette-snippet" v-html="highlightMatch(item.snippet, state.searchQuery)"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <section class="workbench" aria-label="Workbench">
        <header class="tabs">
          <nav aria-label="Open documents">
            <ul class="tab-list" role="tablist" data-role="tab-list">
              <li v-for="docId in openTabsList" :key="docId">
                <div class="tab-shell" :class="docId === state.activeId ? 'is-active' : ''">
                  <button
                    class="tab-button"
                    :class="docId === state.activeId ? '' : 'secondary outline'"
                    type="button"
                    role="tab"
                    :data-doc-id="docId"
                    @click="setActiveDoc(docId)"
                  >
                    <span class="tab-badge">{{ getDocBadge(docId) }}</span>
                    <span>{{ docId }}</span>
                  </button>
                  <button
                    class="tab-close"
                    type="button"
                    :data-doc-id="docId"
                    :aria-label="'Close ' + docId"
                    @click.prevent.stop="closeTab(docId)"
                  >
                    x
                  </button>
                </div>
              </li>
            </ul>
            <ul>
              <li>
                <button
                  class="hamburger-button secondary outline"
                  type="button"
                  data-action="toggle-left"
                  title="Toggle sidebar (Ctrl+B)"
                  aria-label="Toggle sidebar"
                  @click="toggleLeft"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  class="secondary outline"
                  type="button"
                  data-action="toggle-palette"
                  title="Command palette (Ctrl+P)"
                  @click="showPalette"
                >
                  Cmd
                </button>
              </li>
            </ul>
          </nav>
        </header>
        <section class="editor-area" aria-label="Editor">
          <article class="editor-placeholder" data-role="editor-content" v-html="editorHtml"></article>
        </section>
      </section>

      <section
        class="bottom-panel"
        :class="state.bottomOpen ? '' : 'is-collapsed'"
        data-panel="bottom"
        aria-label="Bottom Panel"
      >
        <header class="bottom-header">
          <h2>Console</h2>
          <button
            class="secondary outline"
            type="button"
            data-action="toggle-bottom"
            title="Toggle bottom panel (Ctrl+J)"
            @click="toggleBottom"
          >
            Hide
          </button>
        </header>
        <div class="bottom-content markdown-body" v-html="bottomHtml"></div>
      </section>

      <dialog
        class="command-palette"
        data-panel="palette"
        :aria-hidden="state.paletteOpen ? 'false' : 'true'"
        :open="state.paletteOpen"
        @click="onPaletteBackdrop"
      >
        <article class="palette-dialog" aria-label="Command Palette">
          <input
            type="search"
            placeholder="Type a command..."
            data-role="palette-input"
            :value="state.paletteQuery"
            @input="setPaletteQuery($event.target.value)"
          />
          <div class="palette-results" data-role="palette-results">
            <div v-if="!paletteItems.length" class="palette-item">No results.</div>
            <button
              v-for="(item, index) in paletteItems"
              :key="item.type + ':' + item.title + ':' + index"
              class="palette-item secondary outline"
              :class="index === paletteSelectedIndex ? 'is-active' : ''"
              type="button"
              :data-index="index"
              @click="onPaletteClick(item, index)"
            >
              <span class="palette-title" v-html="highlightMatch(item.title, state.paletteQuery)"></span>
              <span
                v-if="item.snippet"
                class="palette-snippet"
                v-html="highlightMatch(item.snippet, state.paletteQuery)"
              ></span>
            </button>
          </div>
        </article>
      </dialog>
    `,
  }).mount(appShell);
}
