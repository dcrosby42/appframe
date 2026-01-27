
import { boundMethod, stifleEvent as handled } from "./utils.js";
import { escapeHtml, escapeAttr } from "./template_utils.js";
import ActivityBase from "./activity-base.js";

export default class ExplorerActivity extends ActivityBase {
  id = "explorer";
  label = "Explorer";
  placeholderLetter = "E";
  keyboardMeta = "1";

  constructor(store) {
    super(store);
  }

  template() {
    const state = this.store.value;
    const fileItems = Object.keys(state.docs)
      .map((docId) => {
        const badge = getDocBadge(docId);
        const isActive = docId === state.activeDocId;
        const buttonClasses = `file-button${isActive ? ' is-active' : ''}`;
        return `
    <li key="${escapeHtml(docId)}">
      <button class="${buttonClasses}" type="button" data-doc-id="${escapeAttr(
          docId
        )}">
        <span class="file-badge">${escapeHtml(badge)}</span>
        <span>${escapeHtml(docId)}</span>
      </button>
    </li>`;
      })
      .join('');

    const detailsToggleState = (s, attr) => {
      if (!!s[attr]) {
        return `open data-toggle-state="${attr}"`;
      } else {
        return `data-toggle-state="${attr}"`;
      }
    };
    return `<div class="sidebar-view" data-view="explorer">
      <details class="sidebar-section" ${detailsToggleState(state, "fileListOpen")}>
        <summary>Files</summary>
        <div>
          <ul class="file-list" data-role="file-list" tabindex="0">
            ${fileItems}
          </ul>
        </div>
      </details>
      <details class="sidebar-section" ${detailsToggleState(state, "fileMetaOpen")}>
        <summary>Metadata</summary>
        <div>
          <p>(ok, this is just a placeholder for another segment in the sidebar)</p>
          <p>${state.counter}</p>
          <p>Focused: ${state.focusedFileListItem}</p>
          <p>Active: ${state.activeDocId}</p>
        </div>
      </details>
    </div>`;
  }

  on_click(event) {
    {
      const fileButton = event.target.closest('.file-button');
      if (fileButton) {
        this.store.setActiveDoc(fileButton.dataset.docId);
        return handled(event);
      }
    }

    if (event.target.matches("summary")) {
      const detailsEl = event.target.closest("details[data-toggle-state]");
      if (detailsEl) {
        const attr = detailsEl.dataset.toggleState;
        if (attr == "fileListOpen") {
          this.store.setFileListOpen(!this.store.value.fileListOpen);
          return handled(event);
        } else if (attr == "fileMetaOpen") {
          this.store.setFileMetaOpen(!this.store.value.fileMetaOpen);
          return handled(event);
        }
      }
    }
  }

  on_keydown(event) {
    // const fileButton = event.target.closest('.file-button');
    // if (fileButton && (event.key === "Enter" || event.key === "Space")) {
    //   console.log("Dude", fileButton.dataset.docId);
    // }
    // console.log("ExporerActivity: keydown!", event);
    // // Focus the active file when the list receives focus.
    // onFileListFocus(event) {
    //   const list = event.currentTarget;
    //   if (!(list instanceof HTMLElement)) return;
    //   if (document.activeElement !== list) return;
    //   const activeId = self.appStore.value.activeId;
    //   let targetButton = null;
    //   if (activeId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    //     targetButton = list.querySelector(
    //       `.file-button[data-doc-id="${CSS.escape(activeId)}"]`
    //     );
    //   }
    //   if (!targetButton) {
    //     targetButton = list.querySelector('.file-button');
    //   }
    //   if (targetButton instanceof HTMLElement) {
    //     targetButton.focus();
    //   }
    // },
    // // Handle keyboard navigation for the file list.
    // onFileKeyDown(event) {
    //   const list = event.currentTarget;
    //   if (!(list instanceof HTMLElement)) return;
    //   const buttons = Array.from(list.querySelectorAll('.file-button'));
    //   if (!buttons.length) return;
    //   const activeEl = document.activeElement;
    //   let index = buttons.indexOf(activeEl);
    //   if (index === -1) {
    //     const activeId = self.appStore.value.activeId;
    //     if (activeId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    //       const activeButton = list.querySelector(
    //         `.file-button[data-doc-id="${CSS.escape(activeId)}"]`
    //       );
    //       index = activeButton ? buttons.indexOf(activeButton) : 0;
    //     } else {
    //       index = 0;
    //     }
    //   }
    //   if (event.key === 'ArrowDown') {
    //     event.preventDefault();
    //     const nextIndex = index + 1 >= buttons.length ? 0 : index + 1;
    //     buttons[nextIndex].focus();
    //   }
    //   if (event.key === 'ArrowUp') {
    //     event.preventDefault();
    //     const nextIndex = index - 1 < 0 ? buttons.length - 1 : index - 1;
    //     buttons[nextIndex].focus();
    //   }
    //   if (event.key === 'Enter' && activeEl instanceof HTMLElement) {
    //     const button = activeEl.closest('.file-button');
    //     if (!button) return;
    //     const docId = button.getAttribute('data-doc-id');
    //     if (docId) {
    //       this.appStore.setActiveDoc(docId);
    //     }
    //   }
    // },
  }

  // on_focus(event) {
  //   console.log("ExporerActivity: focus!", event);
  // }

  on_focusin(event) {
    const fileButton = event.target.closest('.file-button');
    if (fileButton) {
      // console.log(`Focused explorer item: ${fileButton.dataset.docId}`);
      this.store.focusFileListItem(fileButton.dataset.docId);
      return handled(event);
    }
    // // Focus the active file when the list receives focus.
    // onFileListFocus(event) {
    //   const list = event.currentTarget;
    //   if (!(list instanceof HTMLElement)) return;
    //   if (document.activeElement !== list) return;
    //   const activeId = self.appStore.value.activeId;
    //   let targetButton = null;
    //   if (activeId && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    //     targetButton = list.querySelector(
    //       `.file-button[data-doc-id="${CSS.escape(activeId)}"]`
    //     );
    //   }
    //   if (!targetButton) {
    //     targetButton = list.querySelector('.file-button');
    //   }
    //   if (targetButton instanceof HTMLElement) {
    //     targetButton.focus();
    //   }
    // },
  }

  on_focusout(event) {
    {
      const fileButton = event.target.closest('.file-button');
      if (fileButton) {
        this.store.unfocusFileListItem(fileButton.dataset.docId);
        return handled(event);
      }
    }
  }
}

function getDocBadge(docId) {
  const parts = docId.split('.');
  const ext = parts.length > 1 ? parts.pop() : 'file';
  return ext.slice(0, 3).toUpperCase();
};
