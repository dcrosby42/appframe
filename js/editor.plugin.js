import ExplorerActivity from "./editor.explorer-activity.js";
import SearchActivity from "./editor.search-activity.js";

import { bindSurface } from "./surface-binding.js";

const DefaultEditorState = {
  docs: [],
  activeDocId: null,
  fileListOpen: true,
  fileMetaOpen: true,
  focusedFileListItem: null,
  counter: 0,
  signalName: "doc-editor-demo"
};

class DocEditorDemo {
  constructor(api) {
    this.signalName = "doc-editor-demo";
    this.api = api;

    this.store = reef.store(
      { ...DefaultEditorState },
      {
        setDocs(state, docs) {
          state.docs = docs;
        },
        setActiveDoc(state, docId) {
          state.activeDocId = docId;
        },
        setFileListOpen(state, isOpen) {
          state.fileListOpen = isOpen;
        },
        setFileMetaOpen(state, isOpen) {
          state.fileMetaOpen = isOpen;
        },
        focusFileListItem(state, docId) {
          state.focusedFileListItem = docId;
        },
        unfocusFileListItem(state, docId) {
          state.focusedFileListItem = null;
        },
        incrCounter(state) {
          // DELETEME
          state.counter += 1;
        }
      },
      DefaultEditorState.signalName,
    );


    this.explorer = new ExplorerActivity(this.store);
    this.search = new SearchActivity(this.store);

    const activities = [
      this.explorer.spec(),
      this.search.spec(),
    ];
    activities.forEach(a => this.api.addActivity(a));

    setInterval(() => { this.store.incrCounter(); }, 1000); // DELETEME

    this.setupWorkbenchView();

    this.loadDocs();
  }

  async setupWorkbenchView() {
    const surfaceId = await this.api.newSurface("main");
    bindSurface({
      surfaceId,
      template: () => {
        const state = this.store.value;
        return `
          <h1>Hi there... editor plugin took this over</h1>
          <pre>${state.counter}</pre>`;
      },
      signals: [this.store.value.signalName],
    });
  }

  // Load demo docs from local JSON.
  async loadDocs() {
    try {
      const response = await fetch('data/text-docs.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to load docs (${response.status})`);
      }
      this.store.setDocs(await response.json());
    } catch (error) {
      this.api.sendError('Unable to load documents. Check the data file.', error);
    }
  }
}

export const plugin = {
  meta: {
    id: "doc-editor-demo",
    name: "Doc Editor",
  },
  load(api) {
    return new DocEditorDemo(api);
  },
};




// setDocs(state, docs) {
//   state.docs = docs;
//   state.error = null;
//   const ids = Object.keys(docs);
//   const preferredId = docs['notes.md'] ? 'notes.md' : ids[0] || null;
//   state.activeId = preferredId;
//   state.openTabs = preferredId ? [preferredId] : [];
// },

// closeTab(state, docId) {
//   removeOpenTab(state, docId);
// },

// setActiveDoc(state, docId) {
//   if (!state.docs[docId]) return;
//   state.activeId = docId;
//   addOpenTab(state, docId);
// },


// // ---------------------------------------------------------------------------------------
// // Demo: Editor Tabs

// // Add a document to the open tabs list if missing.
// const addOpenTab = (state, docId) => {
//   if (!state.docs[docId]) return;
//   if (!state.openTabs.includes(docId)) {
//     state.openTabs.push(docId);
//   }
// };

// // Remove a document from open tabs and update active selection.
// const removeOpenTab = (state, docId) => {
//   const index = state.openTabs.indexOf(docId);
//   if (index === -1) return;
//   state.openTabs.splice(index, 1);
//   if (state.activeId !== docId) return;
//   const nextId =
//     state.openTabs[index] || state.openTabs[index - 1] || state.openTabs[0] || null;
//   state.activeId = nextId;
// };



// // Check if a document ID represents a markdown file.
// const isMarkdownDoc = (docId) =>
//   docId.toLowerCase().endsWith('.md') || docId.toLowerCase().endsWith('.markdown');


//   editorTemplate(state) {
//     if (state.error) {
//       return `<p>${escapeHtml(state.error)}</p>`;
//     }
//     if (!state.activeId) {
//       return '<p>No document selected.</p>';
//     }
//     const docId = escapeHtml(state.activeId);
//     const rawBody = state.docs[state.activeId] || '';
//     const body = isMarkdownDoc(state.activeId)
//       ? `<div class="markdown-body">${markdownToHtml(rawBody)}</div>`
//       : `<pre style="white-space: pre-wrap; margin: 12px 0 0;">${escapeHtml(
//         rawBody
//       )}</pre>`;
//     return body;
//   }


// const tabItems = state.openTabs
//   .filter((docId) => Boolean(state.docs[docId]))
//   .map((docId) => {
//     const badge = getDocBadge(docId);
//     const isActive = docId === state.activeId;
//     const buttonClasses = isActive ? 'tab-button' : 'tab-button secondary outline';
//     const tabClass = isActive ? 'tab-shell is-active' : 'tab-shell';
//     return `
//     <li>
//       <div class="${tabClass}">
//         <button class="${buttonClasses}" type="button" role="tab" data-doc-id="${escapeAttr(
//       docId
//     )}" @onclick="onTabClick">
//         <span class="tab-badge">${escapeHtml(badge)}</span>
//         <span>${escapeHtml(docId)}</span>
//       </button>
//         <button
//           class="tab-close"
//           type="button"
//           data-doc-id="${escapeAttr(docId)}"
//           aria-label="Close ${escapeAttr(docId)}"
//           @onclick="onTabClose"
//         >
//           x
//         </button>
//       </div>
//     </li>
//   `;
//   })
//   .join('');
// const fileItems = Object.keys(state.docs)
//   .map((docId) => {
//     const badge = getDocBadge(docId);
//     const isActive = docId === state.activeId;
//     const buttonClasses = `file-button${isActive ? ' is-active' : ''}`;
//     return `
//     <li key="${escapeHtml(docId)}">
//       <button class="${buttonClasses}" type="button" data-doc-id="${escapeAttr(
//       docId
//     )}" @onclick="onFileClick">
//         <span class="file-badge" @onclick="onFileClick">${escapeHtml(badge)}</span>
//         <span @onclick="onFileClick">${escapeHtml(docId)}</span>
//       </button>
//     </li>
//   `;
//   })
//   .join('');


// workbench content
// <header class="tabs">
//   <nav aria-label="Open documents">
//     <ul class="tab-list" role="tablist" data-role="tab-list">
//       ${tabItems}
//     </ul>
//     <ul>
//       <li>
//         <button
//           class="hamburger-button secondary outline"
//           type="button"
//           data-action="toggle-left"
//           title="Toggle sidebar (Ctrl+B)"
//           aria-label="Toggle sidebar"
//           @onclick="onToggleLeft"
//         >
//           Menu
//         </button>
//       </li>
//       <li>
//         <button class="secondary outline" type="button" data-action="toggle-palette" title="Command palette (Ctrl+P)" @onclick="onTogglePalette">
//           Cmd
//         </button>
//       </li>
//     </ul>
//   </nav>
// </header>
// <section class="editor-area" aria-label="Editor">
//   <article class="editor-placeholder" data-role="editor-content">
//     ${this.editorTemplate(state)}
//   </article>
// </section>


// sidebarContents.explorer = `
//     <div class="sidebar-view ${state.activeActivity === 'explorer' ? '' : 'is-hidden'}" data-view="explorer">
//       <details class="sidebar-section" open>
//         <summary>Files</summary>
//         <div>
//           <ul class="file-list" data-role="file-list" tabindex="0" @onfocus="onFileListFocus" @onkeydown="onFileKeyDown">
//             ${fileItems}
//           </ul>
//         </div>
//       </details>
//       <details class="sidebar-section" open>
//         <summary>Metadata</summary>
//         <div>
//           <p>(ok, this is just a placeholder for another segment in the sidebar)</p>
//         </div>
//       </details>
//     </div>`;
