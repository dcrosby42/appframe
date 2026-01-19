import {
  // escapeHtml,
  escapeAttr,
  highlightMatch,
  // buildSnippet,
} from "./template_utils.js";

function paletteResultsTemplate(appState, appCommands) {
  const items = buildPaletteItems(appState, appCommands);
  if (!items.length) {
    return '<div class="palette-item">No results.</div>';
  }

  const selectedIndex = getPaletteSelectedIndex(appState, items);
  return items
    .map((item, index) => {
      const titleHtml = highlightMatch(item.title, appState.paletteQuery);
      const snippetHtml = highlightMatch(item.snippet || '', appState.paletteQuery);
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
}

export const initAppStoreFuncs = (commandsHolder) => {
  return {
    showPalette(state) {
      state.paletteOpen = true;
      state.paletteQuery = '';
      state.paletteSelectedIndex = 0;
    },
    hidePalette(state) {
      state.paletteOpen = false;
    },


    setPaletteQuery(state, query) {
      state.paletteQuery = query;
      state.paletteSelectedIndex = 0;
    },
    movePaletteSelection(state, direction) {
      const items = buildPaletteItems(state, commandsHolder.commands);
      if (!items.length) return;
      const lastIndex = items.length - 1;
      const currentIndex = getPaletteSelectedIndex(state, items);
      const nextIndex = currentIndex + direction;
      state.paletteSelectedIndex =
        nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
    },
    executePaletteSelection(state) {
      const items = buildPaletteItems(state, commandsHolder.commands);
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
  };
};

export function paletteTemplate(appState, appCommands) {
  return `
  <article class="palette-dialog" aria-label="Command Palette">
    <input type="search" placeholder="Type a command..." data-role="palette-input" value="${escapeAttr(
    appState.paletteQuery
  )}" @oninput="onPaletteInput" />
    <div class="palette-results" data-role="palette-results">
      ${paletteResultsTemplate(appState, appCommands)}
    </div>
  </article>
`;
}

// Build palette items from commands + docs.
function buildPaletteItems(state, commands) {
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

  // TODO: relocate this outside of AppFrame
  // Object.keys(state.docs).forEach((docId) => {
  //   const content = state.docs[docId].toLowerCase();
  //   if (
  //     !normalized ||
  //     docId.toLowerCase().includes(normalized) ||
  //     content.includes(normalized)
  //   ) {
  //     items.push({
  //       type: 'doc',
  //       title: `Open ${docId}`,
  //       docId,
  //       snippet: buildSnippet(state.docs[docId], normalized),
  //     });
  //   }
  // });

  return items;
}

// Clamp the palette selection to the available items.
function getPaletteSelectedIndex(state, items) {
  if (!items.length) return 0;
  const max = items.length - 1;
  if (state.paletteSelectedIndex < 0 || state.paletteSelectedIndex > max) {
    return 0;
  }
  return state.paletteSelectedIndex;
}
