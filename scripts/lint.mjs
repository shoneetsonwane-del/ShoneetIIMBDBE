import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const jsFiles = [
  'js/main.js',
  'scripts/dev.mjs',
  'scripts/build.mjs',
  'scripts/lint.mjs'
];

for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', path.join(projectRoot, file)], { stdio: 'inherit' });
}

const htmlFiles = [
  'index.html',
  'pages/menu.html',
  'pages/story.html',
  'pages/reviews.html',
  'pages/visit.html'
];

const errors = [];

for (const relFile of htmlFiles) {
  const full = path.join(projectRoot, relFile);
  const content = fs.readFileSync(full, 'utf8');
  const fileDir = path.dirname(full);

  if (/\sstyle="[^"]*"/i.test(content)) {
    errors.push(`Inline style attribute found in ${relFile}`);
  }

  const refRegex = /(?:href|src|data-img|data-zoom-src)="([^"]+)"/g;
  let match;
  while ((match = refRegex.exec(content)) !== null) {
    const cleanRef = match[1].split('#')[0].split('?')[0];
    if (!cleanRef || cleanRef.startsWith('http') || cleanRef.startsWith('mailto:') || cleanRef.startsWith('tel:')) {
      continue;
    }
    const target = cleanRef.startsWith('/')
      ? path.join(projectRoot, cleanRef.slice(1))
      : path.resolve(fileDir, cleanRef);
    if (!fs.existsSync(target)) {
      errors.push(`Missing target in ${relFile}: ${match[1]}`);
    }
  }
}

function findFrameworkFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git' || entry.name === '.aistudio') {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findFrameworkFiles(full);
    } else if (/\.(tsx?|jsx)$/i.test(entry.name)) {
      errors.push(`Framework/TypeScript file still present: ${path.relative(projectRoot, full)}`);
    }
  }
}

findFrameworkFiles(projectRoot);

if (errors.length) {
  console.error('Lint failed:\n' + errors.join('\n'));
  process.exit(1);
}

console.log('Static HTML/CSS/JS validation passed cleanly.');
