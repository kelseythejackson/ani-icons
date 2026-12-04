// Turns icon markup into working code for each framework the library supports. Used by the
// icon pages (usage block), the playground (live code) and the home page, so every snippet
// follows the same rules as the framework docs:
//  - React 19 sets properties, so booleans are bare props and styles are objects
//  - Vue and Svelte take the HTML attributes as they are
//  - Angular uses the ani-icons-angular directives: booleans that are model inputs need a binding

export const FRAMEWORKS = [
  { id: 'html', label: 'HTML', lang: 'html' },
  { id: 'react', label: 'React', lang: 'jsx' },
  { id: 'vue', label: 'Vue', lang: 'vue' },
  { id: 'svelte', label: 'Svelte', lang: 'svelte' },
  { id: 'angular', label: 'Angular', lang: 'angular-ts' },
] as const;
type FrameworkId = (typeof FRAMEWORKS)[number]['id'];
export type Tab = { fw: FrameworkId; lang: string; code: string };

/** One icon element: its tag, attributes (true = a bare boolean attribute) and inline style. */
export type El = { tag: string; attrs: [string, string | true][]; style?: string };

/**
 * Angular (ani-icons-angular): `active` is a model input, which can't take a bare attribute, so it
 * needs [active]="true" (except on copy, whose directive has no active input: the attribute is set
 * as-is). Number inputs need a binding too: value="65" would be a string.
 */
const angularBinds = (tag: string, k: string) => k === 'active' && tag !== 'ani-copy';
const ANGULAR_NUMBERS = new Set(['value', 'max', 'duration']);

const styleEntries = (style = '') =>
  style
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const i = d.indexOf(':');
      return [d.slice(0, i).trim(), d.slice(i + 1).trim()] as const;
    });

function attrsFor(fw: FrameworkId, el: El) {
  const out = el.attrs.map(([k, v]) => {
    if (k === 'class' && fw === 'react') return `className="${v}"`;
    if (v === true) return fw === 'angular' && angularBinds(el.tag, k) ? `[${k}]="true"` : k;
    if (fw === 'angular' && ANGULAR_NUMBERS.has(k) && v !== '' && !isNaN(+v)) return `[${k}]="${v}"`;
    return `${k}="${v}"`;
  });
  if (el.style) {
    out.push(
      fw === 'react'
        ? `style={{ ${styleEntries(el.style)
            .map(([k, v]) => `'${k}': '${v}'`)
            .join(', ')} }}`
        : `style="${el.style}"`,
    );
  }
  return out;
}

/** The element as markup for one framework: on one line if short, one attribute per line if not. */
function markup(fw: FrameworkId, el: El, indent = '') {
  const attrs = attrsFor(fw, el);
  const selfClose = fw === 'react';
  const one = `<${el.tag}${attrs.map((a) => ' ' + a).join('')}${selfClose ? ' />' : `></${el.tag}>`}`;
  if (one.length + indent.length <= 72 || !attrs.length) return indent + one;
  const inner = attrs.map((a) => `${indent}  ${a}`).join('\n');
  return `${indent}<${el.tag}\n${inner}\n${indent}${selfClose ? '/>' : `></${el.tag}>`}`;
}

/** Working code for every framework, for the given elements and the modules they need. */
export function snippets(els: El[], imports: string[]): Tab[] {
  const many = els.length > 1;
  return FRAMEWORKS.map(({ id, lang }) => {
    // Angular can't import a stylesheet from TypeScript: it goes in angular.json's styles
    const imp = (pad = '') =>
      imports
        .map((i) =>
          id === 'angular' && i.endsWith('.css')
            ? `${pad}// ${i}: add "node_modules/${i}" to "styles" in angular.json`
            : `${pad}import '${i}';`,
        )
        .join('\n');
    let code: string;
    switch (id) {
      case 'html':
        code = `<script type="module">\n${imp('  ')}\n</script>\n\n${els.map((e) => markup('html', e)).join('\n')}`;
        break;
      case 'react':
        code = `${imp()}\n\nexport function Example() {\n  return ${
          many
            ? `(\n    <>\n${els.map((e) => markup('react', e, '      ')).join('\n')}\n    </>\n  )`
            : markup('react', els[0]!, '  ').trimStart()
        };\n}`;
        break;
      case 'vue':
        code = `<script setup>\n${imp()}\n</script>\n\n<template>\n${els.map((e) => markup('vue', e, '  ')).join('\n')}\n</template>`;
        break;
      case 'svelte':
        code = `<script>\n${imp('  ')}\n</script>\n\n${els.map((e) => markup('svelte', e)).join('\n')}`;
        break;
      case 'angular': {
        const tpl = els.map((e) => markup('angular', e, '    ')).join('\n');
        code = `import { Component } from '@angular/core';\nimport { ANI_ICONS } from 'ani-icons-angular';\n${imp()}\n\n@Component({\n  selector: 'app-example',\n  standalone: true, // the default from Angular 19\n  imports: [ANI_ICONS],\n  template: \`\n${tpl}\n  \`,\n})\nexport class ExampleComponent {}`;
        break;
      }
    }
    return { fw: id, lang, code };
  });
}

/**
 * Parses the first <ani-*> element out of an HTML snippet (the icon docs' usage line).
 * @public tests/types/snippets.mjs uses it to compile every icon page's snippets
 */
export function parseEl(html: string): El | null {
  const m = html.match(/<(ani-[a-z]+)([^>]*)>/);
  if (!m) return null;
  const attrs: [string, string | true][] = [];
  let style: string | undefined;
  for (const [, k, v] of m[2]!.matchAll(/([a-z-]+)(?:="([^"]*)")?/g)) {
    if (k === 'style') style = v;
    else attrs.push([k!, v ?? true]);
  }
  return { tag: m[1]!, attrs, style };
}
