// Examples:
//   { "thing-on": true } => 'thing-on'
//   { "thing-on": false } => ''
//   { "factor": 4.2 } => 'factor="4.2"'
export function attrPair(k, v) {
  if (v === true) {
    return k;
  } else if (v === false) {
    return "";
  }
  return `${k}=${String(v).replace(/"/g, "&quot;")}`;
}

export function tagAttr(tagName, attrs, ...items) {
  let attrsStr = "";
  if (attrs) {
    attrsStr = " " + Object.entries(attrs).map(([k, v]) => attrPair(k, v)).join(" ");
  }
  return items.map(item => `<${tagName}${attrStr}>${item}</${tagName}>`).join("");
}

export function tag(tagName, ...items) {
  return H.tagAttr(tagName, null, ...items);
}

// Escape user-provided strings for HTML content.
export const escapeHtml = (value) =>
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

// Escape user-provided strings for HTML attributes.
export const escapeAttr = (value) => escapeHtml(String(value)).replace(/"/g, '&quot;');


// Highlight the first match of query inside text.
export const highlightMatch = (text, query) => {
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
export const buildSnippet = (text, query) => {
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
