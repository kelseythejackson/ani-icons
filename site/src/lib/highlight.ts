// Syntax highlighting for code built in the browser (the playground's live code), in the colors
// Shiki's github-dark-default theme gives the build-time blocks. Covers what lib/frameworks.ts
// generates: HTML-like markup (HTML, Vue, Svelte, JSX, Angular templates) and the plain JS/TS
// around it (imports, a component, a decorator). Not a general-purpose highlighter.

const COLOR = {
  keyword: '#ff7b72',
  string: '#a5d6ff',
  tag: '#7ee787',
  attr: '#79c0ff',
  constant: '#79c0ff',
  fn: '#d2a8ff',
  comment: '#8b949e',
} as const;

const KEYWORDS = new Set(['import', 'export', 'from', 'function', 'return', 'class', 'const', 'let', 'new']);
const CONSTANTS = new Set(['true', 'false', 'null', 'undefined']);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (color: string, s: string) => `<span style="color:${color}">${esc(s)}</span>`;

// One token per match, in priority order: comment, string, tag start, tag end, decorator, word, anything else
const TOKEN =
  /(\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*")|(<\/?)([A-Za-z][\w-]*)|(\/?>)|(@[A-Za-z]\w*)|([A-Za-z_$][\w$-]*)|([\s\S])/gy;

/** The code as HTML: escaped, with colored spans. */
export function highlight(code: string): string {
  let out = '';
  let inTag = false; // between "<tag" and ">": words are attribute names
  TOKEN.lastIndex = 0;
  for (let m; (m = TOKEN.exec(code));) {
    const [all, comment, str, open, name, close, deco, word] = m;
    if (comment) out += span(COLOR.comment, comment);
    else if (str) out += span(COLOR.string, str);
    else if (open) {
      out += esc(open) + span(COLOR.tag, name!);
      inTag = true;
    } else if (close) {
      out += esc(close);
      inTag = false;
    } else if (deco) out += span(COLOR.fn, deco);
    else if (word) {
      if (inTag) out += span(COLOR.attr, word);
      else if (KEYWORDS.has(word)) out += span(COLOR.keyword, word);
      else if (CONSTANTS.has(word)) out += span(COLOR.constant, word);
      else if (/^\s*\(/.test(code.slice(TOKEN.lastIndex))) out += span(COLOR.fn, word);
      else out += esc(word);
    } else out += esc(all);
  }
  return out;
}
