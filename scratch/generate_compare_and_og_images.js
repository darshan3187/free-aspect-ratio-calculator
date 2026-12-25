const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const compareDir = path.join(process.cwd(), 'public/images/compare');
const compareOgDir = path.join(compareDir, 'og');
const guidesDir = path.join(process.cwd(), 'public/images/guides');
const guidesOgDir = path.join(guidesDir, 'og');

[compareDir, compareOgDir, guidesOgDir].forEach((d) => fs.mkdirSync(d, { recursive: true }));

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const COMPARISONS = [
  {
    slug: '16-9-vs-4-3',
    title: '16:9 Widescreen vs 4:3 Standard',
    subtitle: 'Horizontal field of view & vertical height compared side-by-side',
    a: { label: '16:9', sub: '1.78:1 • 1920×1080', w: 16, h: 9, color: '#3b82f6' },
    b: { label: '4:3', sub: '1.33:1 • 1600×1200', w: 4, h: 3, color: '#8b5cf6' },
    note: '16:9 is 33% wider than 4:3 at identical height',
    alt: 'Side-by-side diagram comparing 16:9 widescreen and 4:3 standard aspect ratio frames',
    caption: '16:9 widescreen extends 33% wider than 4:3 at the same vertical height, ideal for video and modern monitors.',
  },
  {
    slug: '16-9-vs-21-9',
    title: '16:9 Widescreen vs 21:9 Ultrawide',
    subtitle: 'Panoramic gaming & productivity workspace comparison',
    a: { label: '16:9', sub: '1.78:1 • 2560×1440', w: 16, h: 9, color: '#3b82f6' },
    b: { label: '21:9', sub: '2.39:1 • 3440×1440', w: 21, h: 9, color: '#06b6d4' },
    note: '21:9 adds +34% horizontal pixels (no center bezel)',
    alt: 'Side-by-side comparison of 16:9 widescreen and 21:9 ultrawide monitor proportions',
    caption: 'A 3440×1440 ultrawide (21:9) monitor delivers 34% more horizontal width than 2560×1440 (16:9).',
  },
  {
    slug: '1080p-vs-1440p',
    title: '1080p Full HD vs 1440p QHD',
    subtitle: 'Same 16:9 shape — 77.8% more pixels on 1440p QHD',
    a: { label: '1080p', sub: '1920×1080 • 2.07 MP', w: 16, h: 9, scale: 0.75, color: '#64748b' },
    b: { label: '1440p', sub: '2560×1440 • 3.69 MP', w: 16, h: 9, scale: 1.0, color: '#2563eb' },
    note: '1440p renders 78% more pixels than 1080p per frame',
    alt: 'Scale comparison between 1080p Full HD (2.07 MP) and 1440p QHD (3.69 MP) resolutions',
    caption: 'Both share the 16:9 aspect ratio, but 1440p delivers 1.78× the pixel count and sharper text on 27" monitors.',
  },
  {
    slug: '1440p-vs-4k',
    title: '1440p QHD vs 4K Ultra HD',
    subtitle: 'Same 16:9 shape — 2.25× more pixels on 4K UHD',
    a: { label: '1440p', sub: '2560×1440 • 3.69 MP', w: 16, h: 9, scale: 0.67, color: '#06b6d4' },
    b: { label: '4K UHD', sub: '3840×2160 • 8.29 MP', w: 16, h: 9, scale: 1.0, color: '#8b5cf6' },
    note: '4K UHD renders 2.25× the pixels of 1440p (4× 1080p)',
    alt: 'Scale comparison between 1440p QHD (3.69 MP) and 4K UHD (8.29 MP) resolutions',
    caption: '4K UHD packs 8.29 million pixels—2.25× more than 1440p—yielding ultra-crisp 163 PPI on a 27-inch screen.',
  },
  {
    slug: 'portrait-vs-landscape',
    title: 'Portrait (9:16) vs Landscape (16:9)',
    subtitle: 'Mobile-first vertical framing vs desktop/TV widescreen',
    a: { label: '16:9', sub: 'Landscape • 1920×1080', w: 16, h: 9, color: '#3b82f6' },
    b: { label: '9:16', sub: 'Portrait • 1080×1920', w: 9, h: 16, color: '#ec4899' },
    note: 'Exact 90° rotation with identical 2.07 MP pixel count',
    alt: 'Diagram comparing 16:9 landscape horizontal video versus 9:16 portrait vertical video',
    caption: 'Portrait 9:16 and Landscape 16:9 contain the same 2.07M pixels rotated 90° for phone vs TV screens.',
  },
  {
    slug: 'instagram-post-vs-reel',
    title: 'Instagram Post (4:5) vs Reel (9:16)',
    subtitle: 'Feed scroll occupancy vs full-screen vertical video',
    a: { label: '4:5', sub: 'Feed Post • 1080×1350', w: 4, h: 5, color: '#f59e0b' },
    b: { label: '9:16', sub: 'Reel / Story • 1080×1920', w: 9, h: 16, color: '#ec4899' },
    note: 'Reels are 42% taller than 4:5 portrait feed posts',
    alt: 'Comparison of Instagram 4:5 portrait feed post (1080x1350) versus 9:16 Reel (1080x1920)',
    caption: 'Instagram 4:5 maximizes static feed height, while 9:16 fills 100% of the vertical smartphone screen for Reels.',
  },
];

function drawCompareSvg(c) {
  const fitBox = (item, maxW, maxH) => {
    const scale = item.scale || 1;
    const ratio = item.w / item.h;
    let w = maxW * scale;
    let h = w / ratio;
    if (h > maxH * scale) {
      h = maxH * scale;
      w = h * ratio;
    }
    return { w, h };
  };

  const aSize = fitBox(c.a, 370, 225);
  const bSize = fitBox(c.b, 370, 225);
  const ax = 300 - aSize.w / 2;
  const ay = 365 - aSize.h / 2;
  const bx = 900 - bSize.w / 2;
  const by = 365 - bSize.h / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(c.title)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#09090b"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
    <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="48" y="36" width="1104" height="2" fill="#3b82f6" opacity="0.4"/>
  <rect x="48" y="54" rx="14" width="220" height="30" fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-opacity="0.5"/>
  <text x="66" y="74" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="#60a5fa" letter-spacing="1.2">SIDE-BY-SIDE COMPARE</text>
  <text x="1152" y="74" text-anchor="end" font-family="ui-monospace, monospace" font-size="13" fill="#71717a">freeaspectratiocalculator.online</text>
  <text x="48" y="130" font-family="system-ui, sans-serif" font-size="34" font-weight="800" fill="#ffffff">${esc(c.title)}</text>
  <text x="48" y="162" font-family="system-ui, sans-serif" font-size="17" fill="#a1a1aa">${esc(c.subtitle)}</text>

  <!-- Left Card -->
  <rect x="60" y="205" width="480" height="340" rx="18" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
  <rect x="${ax}" y="${ay}" width="${aSize.w}" height="${aSize.h}" rx="8" fill="${c.a.color}" fill-opacity="0.2" stroke="${c.a.color}" stroke-width="3"/>
  <text x="300" y="${ay + aSize.h / 2 + 10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="30" font-weight="800" fill="#ffffff">${esc(c.a.label)}</text>
  <text x="300" y="518" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="#d4d4d8">${esc(c.a.sub)}</text>

  <!-- VS Badge -->
  <circle cx="600" cy="375" r="28" fill="#0f172a" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="600" y="381" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" font-weight="800" fill="#ffffff">VS</text>

  <!-- Right Card -->
  <rect x="660" y="205" width="480" height="340" rx="18" fill="#18181b" stroke="${c.b.color}" stroke-opacity="0.6" stroke-width="1.5"/>
  <rect x="${bx}" y="${by}" width="${bSize.w}" height="${bSize.h}" rx="8" fill="${c.b.color}" fill-opacity="0.22" stroke="${c.b.color}" stroke-width="3"/>
  <text x="900" y="${by + bSize.h / 2 + 10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="30" font-weight="800" fill="#ffffff">${esc(c.b.label)}</text>
  <text x="900" y="518" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="#e4e4e7">${esc(c.b.sub)}</text>

  <rect x="48" y="578" width="1104" height="1" fill="#27272a"/>
  <text x="600" y="606" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="600" fill="#60a5fa">${esc(c.note)}</text>
</svg>`;
}

async function main() {
  const compareMap = {};
  for (const c of COMPARISONS) {
    const svg = drawCompareSvg(c);
    const svgPath = path.join(compareDir, `${c.slug}.svg`);
    const pngPath = path.join(compareOgDir, `${c.slug}.png`);
    fs.writeFileSync(svgPath, svg, 'utf8');
    await sharp(Buffer.from(svg)).resize(1200, 630).png({ compressionLevel: 9, palette: true }).toFile(pngPath);
    compareMap[c.slug] = {
      src: `/images/compare/${c.slug}.svg`,
      og: `/images/compare/og/${c.slug}.png`,
      alt: c.alt,
      caption: c.caption,
    };
  }

  fs.writeFileSync(
    path.join(process.cwd(), 'src/data/compareImages.ts'),
    `export interface CompareImageMeta {\n  src: string;\n  og: string;\n  alt: string;\n  caption: string;\n}\n\nexport const COMPARE_IMAGES: Record<string, CompareImageMeta> = ${JSON.stringify(compareMap, null, 2)};\n`,
    'utf8'
  );
  console.log(`Generated ${COMPARISONS.length} comparison SVG + PNG images and src/data/compareImages.ts`);

  // Convert all 58 guide SVGs to raster 1200x630 PNGs for OG/Twitter/Article.image
  const guideSvgs = fs.readdirSync(guidesDir).filter((f) => f.endsWith('.svg'));
  let count = 0;
  for (const file of guideSvgs) {
    const slug = file.replace(/\.svg$/, '');
    const svgBuf = fs.readFileSync(path.join(guidesDir, file));
    const pngPath = path.join(guidesOgDir, `${slug}.png`);
    await sharp(svgBuf).resize(1200, 630).png({ compressionLevel: 9, palette: true }).toFile(pngPath);
    count++;
  }
  console.log(`Converted ${count} guide SVGs to 1200x630 PNG OG images in public/images/guides/og/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
