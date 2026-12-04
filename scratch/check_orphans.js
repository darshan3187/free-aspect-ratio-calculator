const fs = require('fs');
const path = require('path');

const appDir = path.join(process.cwd(), '.next/server/app');
const htmlFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html') && !entry.name.startsWith('_not-found')) {
      htmlFiles.push(full);
    }
  }
}
walk(appDir);

function fileToRoute(file) {
  let rel = path.relative(appDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\.html$/, '');
}

const routes = new Set(htmlFiles.map(fileToRoute));
const outLinks = new Map();
const inLinks = new Map();
for (const r of routes) {
  outLinks.set(r, new Set());
  inLinks.set(r, new Set());
}

const brokenLinks = [];

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  const html = fs.readFileSync(file, 'utf8');
  const hrefRegex = /<a\b[^>]*href=["']([^"'#?]+)[^"']*["']/gi;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    let href = m[1];
    if (href.startsWith('https://www.freeaspectratiocalculator.online')) {
      href = href.replace('https://www.freeaspectratiocalculator.online', '') || '/';
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      if (href.length > 1 && href.endsWith('/')) href = href.slice(0, -1);
      if (routes.has(href)) {
        if (href !== route) {
          outLinks.get(route).add(href);
          inLinks.get(href).add(route);
        }
      } else {
        if (!/\.(png|jpg|svg|ico|xml|txt|css|js|webmanifest)$/i.test(href)) {
          brokenLinks.push({ from: route, to: href });
        }
      }
    }
  }
}

const depth = new Map();
const queue = ['/'];
depth.set('/', 0);
while (queue.length > 0) {
  const curr = queue.shift();
  const d = depth.get(curr);
  for (const next of outLinks.get(curr) || []) {
    if (!depth.has(next)) {
      depth.set(next, d + 1);
      queue.push(next);
    }
  }
}

console.log('Total routes:', routes.size);
console.log('Reachable from /:', depth.size);
const unreachable = [...routes].filter(r => !depth.has(r));
console.log('Unreachable (Orphan) routes:', unreachable.length, unreachable);

const zeroIn = [...routes].filter(r => inLinks.get(r).size === 0);
console.log('Zero incoming links:', zeroIn.length, zeroIn);

console.log('Broken internal links:', brokenLinks.length);
if (brokenLinks.length > 0) console.log(brokenLinks.slice(0, 15));

const byDepth = {};
for (const [r, d] of depth.entries()) {
  byDepth[d] = (byDepth[d] || 0) + 1;
}
console.log('Pages by click depth from /:', byDepth);

const lowIn = [...routes]
  .map(r => ({
    route: r,
    inCount: inLinks.get(r).size,
    depth: depth.get(r) ?? -1,
    fromSample: [...inLinks.get(r)].slice(0, 3).join(', ')
  }))
  .sort((a, b) => a.inCount - b.inCount);

console.log('\nPages with <= 3 incoming links:');
console.table(lowIn.filter(x => x.inCount <= 3));
console.log('\nTotal pages with inCount === 1:', lowIn.filter(x => x.inCount === 1).length);
