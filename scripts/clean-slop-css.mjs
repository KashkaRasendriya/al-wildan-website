import fs from 'node:fs/promises';

const CSS_PATH = 'C:\\Users\\K\\Downloads\\Project\\Al-Wildan-Recreate\\public\\_astro\\Home.LnxbxLID.css';
const REF_CSS_PATH = 'C:\\Users\\K\\Documents\\Obsidian Vault\\Al-Wildan\\references\\css\\Home.LnxbxLID.css';

let css = await fs.readFile(REF_CSS_PATH, 'utf8');

// Remove all @keyframes blocks cleanly by brace-matching
function stripAllKeyframes(source) {
  let out = '';
  let i = 0;
  let removed = 0;
  while (i < source.length) {
    const idx = source.indexOf('@keyframes', i);
    if (idx === -1) {
      out += source.slice(i);
      break;
    }
    out += source.slice(i, idx);
    const openBrace = source.indexOf('{', idx);
    if (openBrace === -1) break;
    let depth = 1;
    let j = openBrace + 1;
    while (j < source.length && depth > 0) {
      if (source[j] === '{') depth++;
      else if (source[j] === '}') depth--;
      j++;
    }
    removed++;
    i = j;
  }
  return { out, removed };
}

const { out: noKf, removed } = stripAllKeyframes(css);
css = noKf;

// Strip animation declarations, gradient text clipping, and Inter font declarations
css = css.replace(/animation(?:-name|-duration|-timing-function|-delay|-iteration-count|-direction|-fill-mode)?\s*:[^;}]+;?/g, '');
css = css.replace(/-webkit-background-clip\s*:\s*text;?/g, '');
css = css.replace(/background-clip\s*:\s*text;?/g, '');
css = css.replace(/-webkit-text-fill-color\s*:\s*transparent;?/g, '');
css = css.replace(/"Inter"/g, '"Plus Jakarta Sans"');
css = css.replace(/font-family:\s*Inter\b/g, 'font-family: "Plus Jakarta Sans"');

await fs.writeFile(CSS_PATH, css, 'utf8');
console.log(`Cleaned Home.LnxbxLID.css: removed ${removed} @keyframes blocks, stripped animation/gradient-text/Inter rules.`);
