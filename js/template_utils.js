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
