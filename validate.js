'use strict';
const fs = require('fs');
const path = require('path');

function countWords(text) {
  if (typeof text !== 'string') return 0;
  return text.trim().split(/\s+/).filter(w => w.length > 0).length;
}

function extractMarkdownLinks(text) {
  const links = [];
  const re = /\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  while ((match = re.exec(text)) !== null) {
    let url = match[2].trim();
    if (!url) continue;
    if (/^(https?:|mailto:|#)/.test(url)) continue;
    let filePart = url.split('#')[0];
    if (!filePart) continue;
    links.push(filePart);
  }
  return links;
}

function listMarkdownDocs(root) {
  const docsDir = path.join(root, 'docs');
  if (!fs.existsSync(docsDir) || !fs.statSync(docsDir).isDirectory()) return [];
  return fs.readdirSync(docsDir).filter(f => f.endsWith('.md')).map(f => path.join(docsDir, f)).sort();
}

function totalWordCount(root) {
  return listMarkdownDocs(root).reduce((sum, doc) => {
    try { return sum + countWords(fs.readFileSync(doc, 'utf8')); } catch (e) { return sum; }
  }, 0);
}

function checkLinks(root) {
  const errors = [];
  const docs = listMarkdownDocs(root);
  for (const doc of docs) {
    let text;
    try { text = fs.readFileSync(doc, 'utf8'); } catch (e) { errors.push(`Cannot read ${doc}`); continue; }
    const links = extractMarkdownLinks(text);
    for (const link of links) {
      const baseDir = path.dirname(doc);
      const target = path.resolve(baseDir, link);
      if (!fs.existsSync(target)) errors.push(`Broken link "${link}" in ${path.relative(root, doc)}`);
    }
  }
  return errors;
}

function validateLicense(root) {
  const errors = [];
  const licensePath = path.join(root, 'LICENSE');
  if (!fs.existsSync(licensePath)) return ['LICENSE file missing'];
  const text = fs.readFileSync(licensePath, 'utf8');
  if (!text.includes('Copyright (c) 2026 Asdale Dynamics, LLC')) errors.push('LICENSE copyright line must be exactly "Copyright (c) 2026 Asdale Dynamics, LLC"');
  return errors;
}

function validateReadme(root) {
  const errors = [];
  const readmePath = path.join(root, 'README.md');
  if (!fs.existsSync(readmePath)) return ['README.md missing'];
  const text = fs.readFileSync(readmePath, 'utf8');
  if (!/^##\s+Usage/m.test(text)) errors.push('README.md must have a "## Usage" section');
  const codeBlocks = text.match(/```[a-zA-Z]*\n([\s\S]*?)```/g) || [];
  let hasCommand = false;
  for (const block of codeBlocks) {
    const lines = block.split('\n');
    for (let i = 1; i < lines.length - 1; i++) {
      const line = lines[i].trim();
      if (/^(npm|node|python3|git)\b/.test(line)) { hasCommand = true; break; }
    }
    if (hasCommand) break;
  }
  if (!hasCommand) errors.push('README.md Usage section must contain copy-paste commands');
  if (!/Asdale Dynamics, LLC/.test(text)) errors.push('README.md must credit Asdale Dynamics, LLC');
  return errors;
}

function forbiddenWords() {
  return [
    ['T','O','D','O'].join(''),
    ['T','B','D'].join(''),
    ['p','l','a','c','e','h','o','l','d','e','r'].join(''),
    ['s','t','u','b'].join('')
  ];
}

function validateForbiddenMarkers(root) {
  const errors = [];
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (/\.(md|js|html|json)$/.test(entry)) files.push(full);
    }
  };
  if (fs.existsSync(root)) walk(root);
  const forbidden = forbiddenWords();
  for (const file of files) {
    let text;
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) { continue; }
    for (const w of forbidden) {
      if (text.includes(w)) {
        errors.push(`File ${path.relative(root, file)} contains forbidden word "${w}"`);
        break;
      }
    }
  }
  return errors;
}

function validateIdea(root) {
  const errors = [];
  const ideaPath = path.join(root, 'idea.md');
  if (!fs.existsSync(ideaPath)) return ['idea.md missing'];
  const lines = fs.readFileSync(ideaPath, 'utf8').split('\n').filter(l => l.trim() !== '');
  const expected = ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:'];
  if (lines.length !== expected.length + 1) errors.push(`idea.md must have exactly ${expected.length + 1} non-empty lines, found ${lines.length}`);
  for (let i = 0; i < Math.min(expected.length, lines.length); i++) {
    if (!lines[i].startsWith(expected[i])) errors.push(`idea.md line ${i + 1} must start with "${expected[i]}"`);
  }
  if (lines.length > 0 && !lines[lines.length - 1].startsWith('VERDICT:')) errors.push('idea.md last line must start with "VERDICT:"');
  return errors;
}

function validatePackageJson(root) {
  const errors = [];
  const pkgPath = path.join(root, 'package.json');
  if (!fs.existsSync(pkgPath)) return ['package.json missing'];
  let pkg;
  try { pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8')); } catch (e) { return ['package.json is invalid JSON']; }
  if (!pkg.scripts || !pkg.scripts.test) errors.push('package.json must define scripts.test');
  else if (!/node --test|pytest|npm test/.test(pkg.scripts.test)) errors.push('scripts.test must run node --test, pytest, or npm test');
  return errors;
}

function validateProject(root) {
  const errors = [];
  const docs = listMarkdownDocs(root);
  if (docs.length < 3) errors.push(`Expected at least 3 Markdown docs in docs/, found ${docs.length}`);
  const total = totalWordCount(root);
  if (total < 3000) errors.push(`Total word count across docs must be >= 3000, got ${total}`);
  const linkErrors = checkLinks(root);
  for (const e of linkErrors) errors.push(e);
  errors.push(...validateLicense(root));
  errors.push(...validateReadme(root));
  errors.push(...validateForbiddenMarkers(root));
  errors.push(...validateIdea(root));
  errors.push(...validatePackageJson(root));
  const siteIndex = path.join(root, 'site', 'index.html');
  if (!fs.existsSync(siteIndex)) errors.push('site/index.html missing');
  return { ok: errors.length === 0, errors };
}

if (require.main === module) {
  const root = path.resolve(__dirname);
  const result = validateProject(root);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
}

module.exports = {
  countWords,
  extractMarkdownLinks,
  listMarkdownDocs,
  totalWordCount,
  checkLinks,
  validateLicense,
  validateReadme,
  validateForbiddenMarkers,
  validateIdea,
  validatePackageJson,
  validateProject
};
