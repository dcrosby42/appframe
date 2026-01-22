
// // ---------------------------------------------------------------------------------------
// // Demo: Search

// // Build search results for the sidebar.
// const buildSearchItems = (state, query) => {
//   const normalized = query.trim().toLowerCase();
//   if (!normalized) return [];
//   return Object.keys(state.docs)
//     .filter((docId) => {
//       const content = state.docs[docId].toLowerCase();
//       return docId.toLowerCase().includes(normalized) || content.includes(normalized);
//     })
//     .map((docId) => ({
//       docId,
//       title: docId,
//       snippet: buildSnippet(state.docs[docId], normalized),
//     }));
// };

// // Clamp the search selection to the available items.
// const getSearchSelectedIndex = (state, items) => {
//   if (!items.length) return 0;
//   const max = items.length - 1;
//   if (state.searchSelectedIndex < 0 || state.searchSelectedIndex > max) {
//     return 0;
//   }
//   return state.searchSelectedIndex;
// };


// sidebarContents.search = `
//     <div class="sidebar-view ${state.activeActivity === 'search' ? '' : 'is-hidden'}" data-view="search">
//       <div class="search-panel">
//         <label for="sidebar-search">Search</label>
//         <input id="sidebar-search" type="search" placeholder="Search docs..." data-role="search-input" value="${escapeAttr(
//   state.searchQuery
// )}" @oninput="onSearchInput" @onkeydown="onSearchKeyDown" />
//         <div class="search-results" data-role="search-results">
//           ${this.searchResultsTemplate(state)}
//         </div>
//       </div>
//     </div>`;

// setSearchQuery(state, query) {
//   state.searchQuery = query;
//   state.searchSelectedIndex = 0;
// },
// moveSearchSelection(state, direction) {
//   const items = buildSearchItems(state, state.searchQuery);
//   if (!items.length) return;
//   const lastIndex = items.length - 1;
//   const currentIndex = getSearchSelectedIndex(state, items);
//   const nextIndex = currentIndex + direction;
//   state.searchSelectedIndex =
//     nextIndex < 0 ? lastIndex : nextIndex > lastIndex ? 0 : nextIndex;
// },
// executeSearchSelection(state) {
//   const items = buildSearchItems(state, state.searchQuery);
//   const selectedIndex = getSearchSelectedIndex(state, items);
//   const item = items[selectedIndex];
//   if (item) {
//     state.activeId = item.docId;
//     addOpenTab(state, item.docId);
//   }
// },

// searchResultsTemplate(state) {
//   const query = state.searchQuery.trim();
//   if (!query) {
//     return '<div class="search-item">Type to search documents.</div>';
//   }
//   const items = buildSearchItems(state, query);
//   if (!items.length) {
//     return '<div class="search-item">No results.</div>';
//   }
//   const selectedIndex = getSearchSelectedIndex(state, items);
//   return items
//     .map((item, index) => {
//       const titleHtml = highlightMatch(item.title, query);
//       const snippetHtml = highlightMatch(item.snippet, query);
//       const isActive = index === selectedIndex ? ' is-active' : '';
//       return `
//       <button class="search-item secondary outline${isActive}" type="button" data-doc-id="${escapeAttr(
//         item.docId
//       )}" data-index="${index}" @onclick="onSearchClick">
//         <span class="palette-title">${titleHtml}</span>
//         <span class="palette-snippet">${snippetHtml}</span>
//       </button>
//     `;
//     })
//     .join('');
// }
