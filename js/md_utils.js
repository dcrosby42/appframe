
// Render markdown to HTML using https://marked.js.org/
export const markdownToHtml = (mdString) => {
  if (
    typeof window !== 'undefined' &&
    window.marked &&
    typeof window.marked.parse === 'function'
  ) {
    return window.marked.parse(mdString);
  }
  throw new Exception("No markdown converter available! Expected 'marked' global.");
};
