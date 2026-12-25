const fs = require('fs');
const path = require('path');

function getFiles(dir, exts, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) getFiles(full, exts, list);
    else if (exts.some(e => entry.name.endsWith(e))) list.push(full);
  }
  return list;
}

const files = [
  ...getFiles(path.join(process.cwd(), 'app'), ['.tsx', '.jsx']),
  ...getFiles(path.join(process.cwd(), 'src/components'), ['.tsx', '.jsx']),
];

let changedCount = 0;

for (const file of files) {
  let code = fs.readFileSync(file, 'utf8');
  const orig = code;

  // 1. Active pill buttons that were white-on-black -> dark-slate-on-light
  code = code.replace(/bg-white text-black/g, 'bg-slate-900 text-white');
  code = code.replace(/hover:bg-neutral-200/g, 'hover:bg-slate-800');
  code = code.replace(/bg-white border-white/g, 'bg-slate-900 border-slate-900');

  // 2. Dark page & card backgrounds -> minimal light surfaces
  code = code.replace(/bg-neutral-950\/[0-9]+/g, 'bg-slate-50');
  code = code.replace(/bg-neutral-950/g, 'bg-slate-50');
  code = code.replace(/bg-\[#000000\]\/[0-9]+/g, 'bg-slate-50');
  code = code.replace(/bg-\[#000000\]/g, 'bg-slate-50');
  code = code.replace(/bg-neutral-900\/[0-9]+/g, 'bg-white');
  code = code.replace(/bg-neutral-900/g, 'bg-white');
  code = code.replace(/bg-\[#0a0a0a\]/g, 'bg-white');

  // 3. Elevated / chip / hover backgrounds
  code = code.replace(/bg-\[#171717\]/g, 'bg-slate-100');
  code = code.replace(/hover:bg-neutral-800/g, 'hover:bg-slate-200');
  code = code.replace(/bg-neutral-800\/[0-9]+/g, 'bg-slate-100');
  code = code.replace(/bg-neutral-800/g, 'bg-slate-100');
  code = code.replace(/hover:bg-white\/\[0\.[0-9]+\]/g, 'hover:bg-slate-100');
  code = code.replace(/bg-white\/\[0\.[0-9]+\]/g, 'bg-slate-100');
  code = code.replace(/hover:bg-white\/10/g, 'hover:bg-slate-200/70');
  code = code.replace(/bg-white\/10/g, 'bg-slate-100');

  // 4. Borders
  code = code.replace(/border-neutral-800\/[0-9]+/g, 'border-slate-200');
  code = code.replace(/border-neutral-800/g, 'border-slate-200');
  code = code.replace(/border-neutral-700/g, 'border-slate-300');
  code = code.replace(/border-neutral-600/g, 'border-slate-300');
  code = code.replace(/border-white\/\[0\.[0-9]+\]/g, 'border-slate-200');
  code = code.replace(/border-white\/[0-9]+/g, 'border-slate-200');

  // 5. Blue / Emerald badges & accents
  code = code.replace(/bg-blue-950\/[0-9]+/g, 'bg-blue-50');
  code = code.replace(/bg-blue-950/g, 'bg-blue-50');
  code = code.replace(/border-blue-900/g, 'border-blue-200');
  code = code.replace(/border-blue-800/g, 'border-blue-200');
  code = code.replace(/text-blue-300/g, 'text-blue-700');
  code = code.replace(/text-blue-400/g, 'text-blue-600');
  code = code.replace(/text-emerald-400/g, 'text-emerald-600');

  // 6. Prose & Neutral text colors
  code = code.replace(/prose-invert/g, 'prose-slate');
  code = code.replace(/text-neutral-100/g, 'text-slate-900');
  code = code.replace(/text-neutral-200/g, 'text-slate-800');
  code = code.replace(/text-neutral-300/g, 'text-slate-600');
  code = code.replace(/text-neutral-400/g, 'text-slate-500');
  code = code.replace(/text-neutral-500/g, 'text-slate-500');
  code = code.replace(/placeholder:text-neutral-400/g, 'placeholder:text-slate-400');

  // 7. Convert hover:text-white -> hover:text-slate-900 (when not on dark/blue/emerald button)
  code = code.replace(/hover:text-white/g, 'hover:text-slate-900');

  // 8. Convert standalone text-white -> text-slate-900 ONLY inside class strings that don't have colored/dark button bg
  code = code.replace(/className=(["'`])([^"'`]+)\1/g, (full, quote, cls) => {
    const hasDarkOrColoredBg = /(bg-blue-6|bg-blue-5|bg-emerald-|bg-slate-9|bg-indigo-|bg-red-|bg-amber-6)/.test(cls);
    if (hasDarkOrColoredBg) {
      return full;
    }
    const updated = cls.replace(/\btext-white\b/g, 'text-slate-900');
    return `className=${quote}${updated}${quote}`;
  });

  // Also handle template literal classNames with ${...} where text-white is in static parts
  code = code.replace(/bg-blue-600 text-slate-900/g, 'bg-blue-600 text-white');
  code = code.replace(/bg-slate-900 text-slate-900/g, 'bg-slate-900 text-white');
  code = code.replace(/bg-emerald-500 text-slate-900/g, 'bg-emerald-500 text-white');

  if (code !== orig) {
    fs.writeFileSync(file, code, 'utf8');
    changedCount++;
  }
}

console.log(`Updated ${changedCount} files to minimal light theme.`);
