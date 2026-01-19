import {
  escapeHtml,
  escapeAttr,
  highlightMatch,
  buildSnippet,
} from "./template_utils.js";
import { getElem, boundMethod } from "./utils.js";
import { markdownToHtml } from "./md_utils.js";

import { initAppStoreFuncs, paletteTemplate } from "./command_palette.js";


const DefaultAppState = {
  // docs: {},
  // openTabs: [],
  // activeId: null,

  error: null,

  leftOpen: true,
  autoSidebarCollapsed: false,
  bottomOpen: true,
  paletteOpen: false,

  theme: 'system',

  activities: [],
  activeActivity: 'explorer',

  // searchQuery: '',
  // searchSelectedIndex: 0,

  paletteQuery: '', // move?
  paletteSelectedIndex: 0, // move?

};

class AppFrame {
  constructor(elOrSelector) {
    this.appShell = getElem(elOrSelector);
    if (this.appShell === null) {
      console.error("AppFrame: bad mount point", elOrSelector);
      throw Exception("AppFrame failed to construct, see logs");
    }
    this.signalName = 'app';         // reef signal suffix
    this.persistKey = 'appframe:ui'; // localstorage key
    this.responsiveSidebarBreakpoint = 1024;

    this.plugins = {};

    this.initAppStore();             // builds this.appStore
    this.initAppEvents();            // builds this.appEvents
    this.initCommands();             // builds this.commands
    this.initPreviousStates();
    this.initApi();

    //
    // Startup
    //

    // Bind reactive rendering to the app shell element
    reef.component(
      this.appShell,
      this.template.bind(this),
      {
        signals: [this.signalName],
        events: this.appEvents,
      }
    );
    // Various other event bindings
    this.initKeyboardShortcuts();
    this.initResponsiveSidebar();
    this.addFocusHacks();
    this.addSearchInputEventMaintenance();
    this.addClickFallbackHacks();

    // Get up2date
    this.restoreState();
    this.updateAppShell();
    this.updateSidebarVisibility();
  }

  // Allow access to the reactive appStore signal
  get store() {
    return this.appStore;
  }

  // Immutable app state snapshot
  get state() {
    return this.appStore.value;
  }

  initApi() {
    // const self = this;
    const appStore = this.appStore;
    this.api = {
      addPlugin: boundMethod(this, "addPlugin"),
      addActivity: boundMethod(appStore, "addActivity"),
      sendError: boundMethod(this, "debug")
    };
  }

  // Central app state + actions, emitting reef:signal-app on change.
  initAppStore() {
    const self = this;

    this.appStore = reef.store(
      { ...DefaultAppState },
      {
        ...initAppStoreFuncs(self), // command palette actions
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

        setActiveActivity(state, activity) {
          state.activeActivity = activity;
          state.leftOpen = true;
          if (activity === 'search') {
            state.searchSelectedIndex = 0;
          }
        },
        addActivity(state, activitySpec) {
          console.log("addActivity", activitySpec);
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


        setTheme(state, theme) {
          if (theme === 'light' || theme === 'dark' || theme === 'system') {
            state.theme = theme;
          }
        },
        toggleTheme(state) {
          state.theme =
            state.theme === 'light' ? 'dark' : state.theme === 'dark' ? 'system' : 'light';
        },

        setError(state, message) {
          state.error = message;
        },
      },
      this.signalName,
    );
  }

  addPlugin(pluginModule) {
    const id = pluginModule.meta.id;
    const plugin = pluginModule.load(this.api);
    this.plugins[id] = plugin;
  }


  // Setup non-store vars to track certain state transitions
  initPreviousStates() {
    this.previousStates = {
      paletteOpen: this.state.paletteOpen,
      activeActviity: this.state.activeActivity,
    };
  }


  // Main UI template for the app shell.
  template() {
    const state = this.appStore.value;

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


    // const sidebarContents = {};


    // const sidebarInnards = sidebarContents[state.activeActivity];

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
        <!-- $ {sidebarInnards} -->
      </div>
    </aside>

    <section class="workbench" aria-label="Workbench">
      (workbench)
    </section>

    <section class="bottom-panel${state.bottomOpen ? '' : ' is-collapsed'}" data-panel="bottom" aria-label="Bottom Panel">
      ${this.bottomTemplate()}
    </section>

    <dialog
      class="command-palette"
      data-panel="palette"
      aria-hidden="${state.paletteOpen ? 'false' : 'true'}"
      ${state.paletteOpen ? 'open' : ''}
      @onclick="onPaletteBackdrop"
    >
      ${paletteTemplate(state, this.commands)}
    </dialog>
  `;
  }


  // Render bottom panel content.
  bottomTemplate() {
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
  }


  // Apply app state to non-template area (ie, the app shell) such as theme, visibility etc
  updateAppShell() {
    const state = this.state;
    const appShell = this.appShell;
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
  }

  buildPaletteEvents() {
    const self = this;
    return {
      // Update the palette query as the user types.
      onPaletteInput(event) {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;
        self.appStore.setPaletteQuery(target.value);
      },
      // Execute a palette selection click.
      onPaletteClick(event) {
        const button = event.target.closest('.palette-item');
        if (!button) return;
        const index = Number(button.getAttribute('data-index'));
        if (!Number.isNaN(index)) {
          self.appStore.patch({ paletteSelectedIndex: index });
          self.appStore.executePaletteSelection();
        }
      },
      // Close the palette when clicking outside the dialog.
      onPaletteBackdrop(event) {
        if (event.target === event.currentTarget) {
          self.appStore.hidePalette();
        }
      },
    };
  }

  initAppEvents() {
    const self = this;
    this.appEvents = {
      ...this.buildPaletteEvents(),
      // Handle activity bar clicks.
      onActivityClick(event) {
        const button = event.target.closest('[data-activity]');
        if (!button) return;
        const activity = button.getAttribute('data-activity');
        if (activity) {
          self.appStore.setActiveActivity(activity);
        }
      },
      // Toggle the left sidebar.
      onToggleLeft() {
        self.appStore.toggleLeft();
      },
      // Toggle the bottom panel via click or keyboard.
      onToggleBottom(event) {
        if (event && typeof event.preventDefault === 'function') {
          event.preventDefault();
        }
        self.appStore.toggleBottom();
      },
      // Open the command palette.
      onTogglePalette() {
        self.appStore.showPalette();
      },
      // Activate a tab selection.
      onTabClick(event) {
        const button = event.target.closest('.tab-button');
        if (!button) return;
        const docId = button.getAttribute('data-doc-id');
        if (docId) {
          self.appStore.setActiveDoc(docId);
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
          self.appStore.closeTab(docId);
        }
      },
      // Activate a file from the list.
      onFileClick(event) {
        const button = event.target.closest('.file-button');
        if (!button) return;
        const docId = button.getAttribute('data-doc-id');
        if (docId) {
          self.appStore.setActiveDoc(docId);
        }
      },
      // Focus the active file when the list receives focus.
      onFileListFocus(event) {
        const list = event.currentTarget;
        if (!(list instanceof HTMLElement)) return;
        if (document.activeElement !== list) return;
        const activeId = self.appStore.value.activeId;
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
          const activeId = self.appStore.value.activeId;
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
            this.appStore.setActiveDoc(docId);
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
          self.appStore.patch({ searchSelectedIndex: index });
        }
        if (docId) {
          self.appStore.setActiveDoc(docId);
        }
      },
      // Update the search query as the user types.
      onSearchInput(event) {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;
        self.appStore.setSearchQuery(target.value);
      },
      // Handle keyboard navigation in the search input.
      onSearchKeyDown(event) {
        if (!(event.target instanceof HTMLInputElement)) return;
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          self.appStore.moveSearchSelection(1);
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault();
          self.appStore.moveSearchSelection(-1);
        }
        if (event.key === 'Enter') {
          event.preventDefault();
          self.appStore.executeSearchSelection();
        }
      },
    };
  }

  addSearchInputEventMaintenance() {
    // Codex added this to fix the search event bug, see S1 in BUGS.md.
    // Goes straight-to-the-DOM and hotwires search event handlers. But it works. Thanks Codex.
    const appShell = this.appShell;
    const appEvents = this.appEvents;
    document.addEventListener('reef:render', () => {
      // findme search
      const searchInput = appShell.querySelector('[data-role="search-input"]');
      if (searchInput instanceof HTMLInputElement) {
        if (searchInput.oninput !== appEvents.onSearchInput) {
          searchInput.oninput = appEvents.onSearchInput;
        }
        if (searchInput.onkeydown !== appEvents.onSearchKeyDown) {
          searchInput.onkeydown = appEvents.onSearchKeyDown;
        }
      }
      // (secondary hack added by croz; dynamic addition of activity buttons jukes the @onclick reef stuff)
      // findme activity
      appShell.querySelectorAll('button.activity-button').forEach(button => {
        if (button.onclick !== appEvents.onActivityClick) {
          button.onclick = appEvents.onActivityClick;
        }
      });
    });
  }

  // Search result items: on click, open doc
  addClickFallbackHacks() {
    const appStore = this.appStore;

    this.appShell.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;

      // onSearchClick binding doesn't always work; this is the fallback
      // findme search
      // findme doc
      const searchButton = event.target.closest('.search-item');
      if (searchButton && !searchButton.onclick) {
        const docId = searchButton.getAttribute('data-doc-id');
        if (docId) {
          appStore.setActiveDoc(docId);
        }
        return;
      }

      // tab click binding doesn't always work
      // findme tabs
      // findme doc
      const tab = event.target.closest('.tab-button');
      if (tab && !tab.onclick) {
        const docId = tab.getAttribute('data-doc-id');
        if (docId) {
          appStore.setActiveDoc(docId);
        }
        return;
      }

      // onTabClose binding doesn't always work
      // findme tabs
      // findme doc
      const closeButton = event.target.closest('.tab-close');
      if (closeButton) {
        event.preventDefault();
        const docId = closeButton.getAttribute('data-doc-id');
        if (docId) {
          appStore.closeTab(docId);
        }
        return;
      }


      // onFileClick binding doesn't always work
      // findme doc
      const fileButton = event.target.closest('.file-button');
      if (fileButton && !fileButton.onclick) {
        const docId = fileButton.getAttribute('data-doc-id');
        if (docId) {
          appStore.setActiveDoc(docId);
        }
        return;
      }
    });
  }

  initCommands() {
    const appStore = this.appStore;
    this.commands = [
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
  }

  initKeyboardShortcuts() {
    const appStore = this.appStore;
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

      // Activities quick nav
      if ((event.metaKey || event.ctrlKey)) {
        const activity = state.activities.find(a => a.keyboardMeta === event.key);
        if (activity) {
          event.preventDefault();
          appStore.setActiveActivity(activity.id);
        }
      }
    });
  }

  // Persist view state to localStorage.
  persistState() {
    const payload = {
      leftOpen: this.state.leftOpen,
      bottomOpen: this.state.bottomOpen,
      activeId: this.state.activeId,
      theme: this.state.theme,
      activeActivity: this.state.activeActivity,
    };
    localStorage.setItem(this.persistKey, JSON.stringify(payload));
  }

  // Restore view state from localStorage.
  restoreState() {
    const defaults = DefaultAppState;
    const raw = localStorage.getItem(this.persistKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      const activity = this.state.activities.find(a => a.id === parsed.activeActivity);
      this.appStore.patch({
        leftOpen:
          typeof parsed.leftOpen === 'boolean' ? parsed.leftOpen : defaults.leftOpen,
        bottomOpen:
          typeof parsed.bottomOpen === 'boolean'
            ? parsed.bottomOpen
            : defaults.bottomOpen,
        activeId: typeof parsed.activeId === 'string' ? parsed.activeId : defaults.activeId,
        theme:
          parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
            ? parsed.theme
            : defaults.theme,
        activeActivity:
          activity ? activity.id : defaults.activeActivity,
      });
    } catch (error) {
      localStorage.removeItem(this.persistKey);
    }
  }

  // Collapse the sidebar automatically on narrower viewports.
  updateSidebarVisibility() {
    if (window.innerWidth <= this.responsiveSidebarBreakpoint) {
      if (this.state.leftOpen) {
        this.appStore.patch({ leftOpen: false, autoSidebarCollapsed: true });
      }
      return;
    }
    if (this.state.autoSidebarCollapsed && !this.state.leftOpen) {
      this.appStore.patch({ leftOpen: true, autoSidebarCollapsed: false });
    }
  };

  debug(msg, ...args) {
    console.log(`AppFrame: ${msg}`, ...args);
  }

  // Subscribe to window size to manage sidebar autocollapse
  initResponsiveSidebar() {
    window.addEventListener('resize', this.updateSidebarVisibility.bind(this));
  }

  addFocusHacks() {
    // TODO: abstract AppFrame reactive dispatcher? (do this subscr. once and have other stuff wire into it)
    // TODO: move palette stuff to its own place?
    // TODO: for sure move search focus out to its own thing somewhere

    // React to state changes for focus, persistence, and shell classes.
    document.addEventListener('reef:signal-app', (event) => {
      const state = event.detail;
      const was = this.previousStates;
      this.persistState();
      this.updateAppShell();

      // findme palette
      if (state.paletteOpen && !was.palleteOpen) {
        // Force focus to command palette when it goes from hidden to showing
        reef.focus('[data-role="palette-input"]');
      }
      was.paletteOpen = state.paletteOpen;

      // findme search
      if (state.activeActivity === 'search' && was.activeActivity !== 'search') {
        // Force focus to search box when it the search activity becomes active
        reef.focus('[data-role="search-input"]');
      }
      was.activeActivity = state.activeActivity;
    });
  }
}

// -----------------------------------------------------------------------

import { plugin as docDemoPlugin } from "./editor.plugin.js";

// Bootstrap the demo
document.addEventListener('DOMContentLoaded', () => {
  const appFrame = new AppFrame(".app");

  appFrame.addPlugin(docDemoPlugin);
});





