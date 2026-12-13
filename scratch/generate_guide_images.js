const fs = require('fs');
const path = require('path');

const outDir = path.join(process.cwd(), 'public/images/guides');
fs.mkdirSync(outDir, { recursive: true });

// Category color themes
const THEMES = {
  'aspect-ratios': { accent: '#3b82f6', accent2: '#60a5fa', glow: '#1d4ed8', bg2: '#0f172a' },
  'resolutions': { accent: '#06b6d4', accent2: '#22d3ee', glow: '#0e7490', bg2: '#082f49' },
  'social-media': { accent: '#ec4899', accent2: '#f472b6', glow: '#be185d', bg2: '#2e1065' },
  'video-production': { accent: '#8b5cf6', accent2: '#a78bfa', glow: '#6d28d9', bg2: '#1e1b4b' },
  'photography': { accent: '#f59e0b', accent2: '#fbbf24', glow: '#b45309', bg2: '#1c1917' },
  'graphic-design': { accent: '#10b981', accent2: '#34d399', glow: '#047857', bg2: '#064e3b' },
  'ui-ux': { accent: '#6366f1', accent2: '#818cf8', glow: '#4338ca', bg2: '#1e1b4b' },
  'printing': { accent: '#f97316', accent2: '#fb923c', glow: '#c2410c', bg2: '#27140b' },
  'image-optimization': { accent: '#14b8a6', accent2: '#2dd4bf', glow: '#0f766e', bg2: '#042f2e' },
  'display-tech': { accent: '#0ea5e9', accent2: '#38bdf8', glow: '#0369a1', bg2: '#0c1e35' },
};

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapSvg(theme, badge, title, subtitle, innerBody) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(title)}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#09090b"/>
      <stop offset="55%" stop-color="${theme.bg2}"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${theme.accent}"/>
      <stop offset="100%" stop-color="${theme.accent2}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bgGrad)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1050" cy="110" r="240" fill="${theme.glow}" opacity="0.14"/>
  <circle cx="150" cy="540" r="200" fill="${theme.accent}" opacity="0.10"/>

  <!-- Top Header Bar -->
  <rect x="48" y="36" width="1104" height="2" fill="${theme.accent}" opacity="0.35"/>
  <rect x="48" y="54" rx="14" ry="14" width="${Math.max(150, badge.length * 10 + 36)}" height="30" fill="${theme.accent}" fill-opacity="0.18" stroke="${theme.accent}" stroke-opacity="0.5"/>
  <text x="66" y="74" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700" fill="${theme.accent2}" letter-spacing="1.2">${esc(badge.toUpperCase())}</text>
  <text x="1152" y="74" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="#71717a">freeaspectratiocalculator.online</text>

  <!-- Title -->
  <text x="48" y="128" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="32" font-weight="800" fill="#ffffff">${esc(title)}</text>
  <text x="48" y="160" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="17" fill="#a1a1aa">${esc(subtitle)}</text>

  <!-- Diagram Canvas -->
  ${innerBody}

  <!-- Bottom Footer Rule -->
  <rect x="48" y="582" width="1104" height="1" fill="#27272a"/>
  <text x="48" y="606" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="#71717a">TECHNICAL REFERENCE DIAGRAM</text>
  <text x="1152" y="606" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="${theme.accent2}">PRECISION ASPECT RATIO GUIDE</text>
</svg>`;
}

// Diagram builders
function drawFrameCompare(theme, frames) {
  const count = frames.length;
  const totalW = 1080;
  const gap = 28;
  const slotW = (totalW - gap * (count - 1)) / count;
  const startX = 60;
  const baseY = 395;

  return frames.map((f, i) => {
    const cx = startX + i * (slotW + gap) + slotW / 2;
    const maxBoxW = slotW - 24;
    const maxBoxH = 190;
    const ratio = f.w / f.h;
    let bw = maxBoxW;
    let bh = bw / ratio;
    if (bh > maxBoxH) {
      bh = maxBoxH;
      bw = bh * ratio;
    }
    const bx = cx - bw / 2;
    const by = baseY - bh / 2 - 20;
    const col = f.highlight ? theme.accent2 : theme.accent;
    return `
      <rect x="${cx - slotW / 2}" y="205" width="${slotW}" height="340" rx="16" fill="#18181b" fill-opacity="0.85" stroke="#27272a" stroke-width="1.5"/>
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="${col}" fill-opacity="${f.highlight ? '0.22' : '0.12'}" stroke="${col}" stroke-width="2.5"/>
      <line x1="${bx}" y1="${by}" x2="${bx + bw}" y2="${by + bh}" stroke="${col}" stroke-opacity="0.25" stroke-dasharray="4 4"/>
      <text x="${cx}" y="${by + bh / 2 + 7}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" font-weight="800" fill="#ffffff">${esc(f.ratioLabel)}</text>
      <text x="${cx}" y="495" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#e4e4e7">${esc(f.label)}</text>
      <text x="${cx}" y="522" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="${theme.accent2}">${esc(f.sub)}</text>
    `;
  }).join('');
}

function drawNestedBoxes(theme, boxes) {
  // Largest box first, nested from top-left inside a container
  const originX = 110;
  const originY = 200;
  const maxW = 620;
  const maxH = 348;
  const baseW = boxes[0].w;
  const baseH = boxes[0].h;

  const rects = boxes.map((b, i) => {
    const rw = (b.w / baseW) * maxW;
    const rh = (b.h / baseH) * maxH;
    const opacity = 0.08 + i * 0.08;
    const strokeW = i === boxes.length - 1 ? 2.5 : 2;
    return `
      <rect x="${originX}" y="${originY}" width="${rw}" height="${rh}" rx="4" fill="${theme.accent}" fill-opacity="${opacity}" stroke="${i % 2 === 0 ? theme.accent : theme.accent2}" stroke-width="${strokeW}"/>
      <text x="${originX + rw - 12}" y="${originY + rh - 12}" text-anchor="end" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#ffffff">${esc(b.name)} (${esc(b.dims)})</text>
    `;
  }).join('');

  const legend = boxes.map((b, i) => {
    const ly = 215 + i * 78;
    return `
      <rect x="775" y="${ly}" width="365" height="64" rx="12" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
      <rect x="790" y="${ly + 18}" width="10" height="28" rx="3" fill="${i % 2 === 0 ? theme.accent : theme.accent2}"/>
      <text x="814" y="${ly + 28}" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#ffffff">${esc(b.name)} — ${esc(b.dims)}</text>
      <text x="814" y="${ly + 50}" font-family="ui-monospace, monospace" font-size="13" fill="#a1a1aa">${esc(b.note)}</text>
    `;
  }).join('');

  return rects + legend;
}

function drawGoldenSpiral(theme) {
  // 1.618:1 Golden Rectangle scaled to 550 x 340
  const gx = 90, gy = 205, gw = 550, gh = 340;
  return `
    <rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="6" fill="${theme.accent}" fill-opacity="0.1" stroke="${theme.accent2}" stroke-width="2.5"/>
    <!-- Fibonacci subdivisions -->
    <rect x="${gx}" y="${gy}" width="340" height="340" fill="none" stroke="${theme.accent}" stroke-opacity="0.7" stroke-width="1.5"/>
    <rect x="${gx + 340}" y="${gy}" width="210" height="210" fill="none" stroke="${theme.accent}" stroke-opacity="0.7" stroke-width="1.5"/>
    <rect x="${gx + 420}" y="${gy + 210}" width="130" height="130" fill="none" stroke="${theme.accent}" stroke-opacity="0.7" stroke-width="1.5"/>
    <rect x="${gx + 340}" y="${gy + 260}" width="80" height="80" fill="none" stroke="${theme.accent}" stroke-opacity="0.7" stroke-width="1.5"/>
    <!-- Spiral Arc -->
    <path d="M ${gx} ${gy + 340} A 340 340 0 0 1 ${gx + 340} ${gy} A 210 210 0 0 1 ${gx + 550} ${gy + 210} A 130 130 0 0 1 ${gx + 420} ${gy + 340} A 80 80 0 0 1 ${gx + 340} ${gy + 260}" fill="none" stroke="#fbbf24" stroke-width="3.5"/>
    <text x="${gx + 170}" y="${gy + 175}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" font-weight="700" fill="#ffffff">1.000 (a)</text>
    <text x="${gx + 445}" y="${gy + 110}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="18" font-weight="700" fill="${theme.accent2}">0.618 (b)</text>

    <!-- Right Info Cards -->
    <rect x="690" y="205" width="450" height="102" rx="14" fill="#18181b" stroke="#27272a"/>
    <text x="716" y="242" font-family="ui-monospace, monospace" font-size="15" fill="${theme.accent2}">MATHEMATICAL CONSTANT (PHI)</text>
    <text x="716" y="280" font-family="ui-monospace, monospace" font-size="26" font-weight="800" fill="#ffffff">φ = (1 + √5) / 2 ≈ 1.61803</text>

    <rect x="690" y="324" width="450" height="102" rx="14" fill="#18181b" stroke="#27272a"/>
    <text x="716" y="361" font-family="ui-monospace, monospace" font-size="15" fill="${theme.accent2}">EXAMPLE PIXEL DIMENSIONS</text>
    <text x="716" y="399" font-family="ui-monospace, monospace" font-size="22" font-weight="700" fill="#ffffff">1920 × 1187 px  |  1600 × 989 px</text>

    <rect x="690" y="443" width="450" height="102" rx="14" fill="#18181b" stroke="#27272a"/>
    <text x="716" y="480" font-family="ui-monospace, monospace" font-size="15" fill="${theme.accent2}">DESIGN &amp; PHOTOGRAPHY USE</text>
    <text x="716" y="518" font-family="system-ui, sans-serif" font-size="18" fill="#e4e4e7">Spiral focal point at 38.2% / 61.8% intersections</text>
  `;
}

function drawBarsFraming(theme, panels) {
  const pw = 340;
  const startX = 60;
  const gap = 30;
  return panels.map((p, i) => {
    const x = startX + i * (pw + gap);
    let inner = '';
    if (p.mode === 'letterbox') {
      inner = `
        <rect x="${x + 25}" y="235" width="290" height="180" rx="6" fill="#000000" stroke="#3f3f46" stroke-width="2"/>
        <rect x="${x + 25}" y="268" width="290" height="114" fill="${theme.accent}" fill-opacity="0.28" stroke="${theme.accent2}" stroke-width="2"/>
        <text x="${x + 170}" y="256" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="#a1a1aa">TOP BLACK BAR</text>
        <text x="${x + 170}" y="404" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="#a1a1aa">BOTTOM BLACK BAR</text>
      `;
    } else if (p.mode === 'pillarbox') {
      inner = `
        <rect x="${x + 25}" y="235" width="290" height="180" rx="6" fill="#000000" stroke="#3f3f46" stroke-width="2"/>
        <rect x="${x + 70}" y="235" width="200" height="180" fill="${theme.accent}" fill-opacity="0.28" stroke="${theme.accent2}" stroke-width="2"/>
        <text x="${x + 48}" y="330" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="#a1a1aa">BAR</text>
        <text x="${x + 292}" y="330" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="#a1a1aa">BAR</text>
      `;
    } else {
      inner = `
        <rect x="${x + 25}" y="235" width="290" height="180" rx="6" fill="#000000" stroke="#3f3f46" stroke-width="2"/>
        <rect x="${x + 65}" y="265" width="210" height="120" fill="#ef4444" fill-opacity="0.22" stroke="#f87171" stroke-width="2"/>
        <text x="${x + 170}" y="253" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="#fca5a5">4-SIDED PADDING</text>
      `;
    }
    return `
      <rect x="${x}" y="205" width="${pw}" height="340" rx="16" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
      ${inner}
      <text x="${x + 170}" y="332" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="800" fill="#ffffff">${esc(p.innerLabel)}</text>
      <text x="${x + 170}" y="468" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#ffffff">${esc(p.title)}</text>
      <text x="${x + 170}" y="498" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="${theme.accent2}">${esc(p.desc)}</text>
    `;
  }).join('');
}

function drawCinemaGate(theme, gates) {
  const cx = 410, cy = 375;
  const maxW = 620;
  const shapes = gates.map((g, i) => {
    const w = maxW;
    const h = w / g.ratio;
    const x = cx - w / 2;
    const y = cy - h / 2;
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${i === 0 ? theme.accent : 'none'}" fill-opacity="0.09" stroke="${g.color}" stroke-width="2.5" ${g.dashed ? 'stroke-dasharray="8 6"' : ''}/>
      <text x="${x + 14}" y="${y + 22}" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${g.color}">${esc(g.label)}</text>
    `;
  }).join('');

  const cards = gates.map((g, i) => {
    const ly = 210 + i * 112;
    return `
      <rect x="770" y="${ly}" width="370" height="94" rx="14" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
      <circle cx="798" cy="${ly + 32}" r="7" fill="${g.color}"/>
      <text x="818" y="${ly + 37}" font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="#ffffff">${esc(g.label)}</text>
      <text x="792" y="${ly + 68}" font-family="ui-monospace, monospace" font-size="13" fill="#a1a1aa">${esc(g.detail)}</text>
    `;
  }).join('');

  return shapes + cards;
}

function drawPrintLayout(theme, spec) {
  return `
    <!-- Bleed & Safe Zone Diagram -->
    <rect x="85" y="210" width="470" height="330" rx="4" fill="#ef4444" fill-opacity="0.08" stroke="#f87171" stroke-width="1.5" stroke-dasharray="6 4"/>
    <rect x="115" y="240" width="410" height="270" rx="2" fill="${theme.accent}" fill-opacity="0.12" stroke="#ffffff" stroke-width="2"/>
    <rect x="145" y="270" width="350" height="210" rx="2" fill="none" stroke="#34d399" stroke-width="1.8" stroke-dasharray="5 5"/>
    <!-- Crop Marks -->
    <path d="M 115 225 V 200 M 100 240 H 75 M 525 225 V 200 M 540 240 H 565 M 115 525 V 550 M 100 510 H 75 M 525 525 V 550 M 540 510 H 565" stroke="#ffffff" stroke-width="2"/>
    <text x="320" y="230" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="#fca5a5">${esc(spec.outerLabel)}</text>
    <text x="320" y="365" text-anchor="middle" font-family="ui-monospace, monospace" font-size="24" font-weight="800" fill="#ffffff">${esc(spec.centerTitle)}</text>
    <text x="320" y="395" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" fill="${theme.accent2}">${esc(spec.centerSub)}</text>
    <text x="320" y="470" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="#6ee7b7">${esc(spec.innerLabel)}</text>

    <!-- Right Specs -->
    ${spec.cards.map((c, i) => {
      const cy = 210 + i * 112;
      return `
        <rect x="615" y="${cy}" width="525" height="94" rx="14" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
        <text x="640" y="${cy + 34}" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${theme.accent2}">${esc(c.k)}</text>
        <text x="640" y="${cy + 66}" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="#ffffff">${esc(c.v)}</text>
      `;
    }).join('')}
  `;
}

function drawGridCompare(theme, spec) {
  return `
    <!-- Left Panel: Before / Baseline -->
    <rect x="60" y="205" width="520" height="340" rx="16" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
    <text x="90" y="242" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="#f87171">${esc(spec.leftTag)}</text>
    <rect x="90" y="265" width="460" height="190" rx="10" fill="#09090b" stroke="#3f3f46" stroke-dasharray="6 4"/>
    <text x="320" y="352" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" font-weight="800" fill="#fca5a5">${esc(spec.leftMain)}</text>
    <text x="320" y="384" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" fill="#a1a1aa">${esc(spec.leftSub)}</text>
    <text x="90" y="505" font-family="system-ui, sans-serif" font-size="15" fill="#d4d4d8">${esc(spec.leftNote)}</text>

    <!-- Right Panel: Optimized / Target -->
    <rect x="620" y="205" width="520" height="340" rx="16" fill="#18181b" stroke="${theme.accent}" stroke-width="2"/>
    <text x="650" y="242" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${theme.accent2}">${esc(spec.rightTag)}</text>
    <rect x="650" y="265" width="460" height="190" rx="10" fill="${theme.accent}" fill-opacity="0.14" stroke="${theme.accent2}" stroke-width="2"/>
    <text x="880" y="352" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" font-weight="800" fill="#ffffff">${esc(spec.rightMain)}</text>
    <text x="880" y="384" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" fill="${theme.accent2}">${esc(spec.rightSub)}</text>
    <text x="650" y="505" font-family="system-ui, sans-serif" font-size="15" fill="#e4e4e7">${esc(spec.rightNote)}</text>
  `;
}

function drawFormulaDiagram(theme, spec) {
  return `
    <rect x="60" y="205" width="560" height="340" rx="16" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
    <rect x="115" y="245" width="450" height="220" rx="8" fill="${theme.accent}" fill-opacity="0.15" stroke="${theme.accent2}" stroke-width="2.5"/>
    <!-- Width Arrow -->
    <line x1="115" y1="228" x2="565" y2="228" stroke="${theme.accent2}" stroke-width="2"/>
    <text x="340" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${theme.accent2}">${esc(spec.wLabel)}</text>
    <!-- Height Arrow -->
    <line x1="95" y1="245" x2="95" y2="465" stroke="${theme.accent2}" stroke-width="2"/>
    <text x="88" y="360" text-anchor="end" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${theme.accent2}">${esc(spec.hLabel)}</text>
    <text x="340" y="348" text-anchor="middle" font-family="ui-monospace, monospace" font-size="28" font-weight="800" fill="#ffffff">${esc(spec.centerRatio)}</text>
    <text x="340" y="384" text-anchor="middle" font-family="ui-monospace, monospace" font-size="15" fill="#d4d4d8">${esc(spec.centerEq)}</text>
    <text x="340" y="512" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" fill="#a1a1aa">${esc(spec.bottomNote)}</text>

    <!-- Formula Steps -->
    ${spec.steps.map((s, i) => {
      const sy = 205 + i * 116;
      return `
        <rect x="650" y="${sy}" width="490" height="102" rx="14" fill="#18181b" stroke="#27272a" stroke-width="1.5"/>
        <text x="676" y="${sy + 36}" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${theme.accent2}">${esc(s.step)}</text>
        <text x="676" y="${sy + 70}" font-family="ui-monospace, monospace" font-size="19" font-weight="700" fill="#ffffff">${esc(s.expr)}</text>
      `;
    }).join('')}
  `;
}

// Specific configurations for all 58 guides
const GUIDES = [
  {
    slug: 'what-is-aspect-ratio',
    cat: 'aspect-ratios',
    badge: 'Aspect Ratio Fundamentals',
    title: 'What Is Aspect Ratio? Width-to-Height Proportions',
    subtitle: 'Comparing geometric shapes (16:9, 4:3, 1:1) independent of total pixel count',
    alt: 'Proportional diagram comparing 16:9 widescreen, 4:3 standard, and 1:1 square aspect ratio frames',
    caption: 'Visual comparison of 16:9, 4:3, and 1:1 frames showing how aspect ratio defines shape rather than pixel size.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Widescreen HD / 4K', sub: '1920×1080 • 1.778:1', highlight: true },
      { w: 4, h: 3, ratioLabel: '4:3', label: 'Classic / iPad', sub: '1600×1200 • 1.333:1', highlight: false },
      { w: 1, h: 1, ratioLabel: '1:1', label: 'Square Social Feed', sub: '1080×1080 • 1.000:1', highlight: false },
    ])
  },
  {
    slug: 'how-to-calculate-aspect-ratio',
    cat: 'aspect-ratios',
    badge: 'GCD Formula & Math',
    title: 'How to Calculate Aspect Ratio Manually',
    subtitle: 'Reducing pixel dimensions using Greatest Common Divisor (GCD) & cross-multiplication',
    alt: 'Step-by-step GCD calculation diagram reducing 1920 by 1080 pixels to a 16:9 aspect ratio',
    caption: 'Dividing both 1920px width and 1080px height by their Greatest Common Divisor (120) simplifies to 16:9.',
    render: (t) => drawFormulaDiagram(t, {
      wLabel: 'Width = 1920 px',
      hLabel: '1080',
      centerRatio: '16 : 9',
      centerEq: 'GCD(1920, 1080) = 120',
      bottomNote: 'Cross-multiplication: New Height = (New Width × H) ÷ W',
      steps: [
        { step: 'STEP 1 • FIND GREATEST COMMON DIVISOR', expr: 'GCD(1920, 1080) = 120' },
        { step: 'STEP 2 • DIVIDE WIDTH & HEIGHT BY GCD', expr: '1920÷120 = 16  |  1080÷120 = 9' },
        { step: 'STEP 3 • SOLVE TARGET WIDTH (e.g. 1280px)', expr: 'Height = (1280 × 9) ÷ 16 = 720 px' },
      ]
    })
  },
  {
    slug: 'golden-ratio-aspect-ratio',
    cat: 'aspect-ratios',
    badge: 'Design Geometry • 1.618:1',
    title: 'Golden Ratio (Phi = 1.618:1) in Visual Design',
    subtitle: 'Fibonacci spiral subdivisions and harmonic proportions in photography & UI',
    alt: 'Golden Ratio 1.618:1 rectangle diagram with Fibonacci subdivisions and golden spiral curve',
    caption: 'The Golden Rectangle (1.618:1) subdivided into progressive Fibonacci squares forming the Golden Spiral.',
    render: (t) => drawGoldenSpiral(t)
  },
  {
    slug: 'history-of-aspect-ratios',
    cat: 'aspect-ratios',
    badge: 'Historical Evolution',
    title: 'History of Aspect Ratios: 1.33:1 to 32:9',
    subtitle: 'From Edison 4:3 silent film and Academy 1.37:1 to modern CinemaScope & ultrawide',
    alt: 'Timeline comparing historical aspect ratios from 4:3 Academy ratio to 16:9 HDTV and 2.39:1 CinemaScope',
    caption: 'Evolution of screen geometry from early 4:3 celluloid frames to modern 16:9 and 21:9 widescreen standards.',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 3, ratioLabel: '1.33:1', label: '1892–1950s Silent/TV', sub: '4:3 Academy Standard', highlight: false },
      { w: 16, h: 9, ratioLabel: '1.78:1', label: '1990s–Present HDTV', sub: '16:9 Compromise Ratio', highlight: true },
      { w: 2.39, h: 1, ratioLabel: '2.39:1', label: 'CinemaScope / Scope', sub: 'Anamorphic Theatrical', highlight: false },
    ])
  },
  {
    slug: 'pixel-dimensions-vs-aspect-ratio',
    cat: 'aspect-ratios',
    badge: 'Scale vs Shape',
    title: 'Pixel Dimensions vs. Aspect Ratio Explained',
    subtitle: 'Why 1280×720, 1920×1080, and 3840×2160 share identical 16:9 shape',
    alt: 'Nested rectangles showing 720p, 1080p, 1440p, and 4K UHD all maintaining the exact same 16:9 aspect ratio',
    caption: 'All four resolutions share an identical 16:9 aspect ratio while increasing total pixel area from 0.92 MP to 8.29 MP.',
    render: (t) => drawNestedBoxes(t, [
      { w: 3840, h: 2160, name: '4K UHD', dims: '3840×2160', note: '8.29 Megapixels • 16:9 Ratio' },
      { w: 2560, h: 1440, name: '1440p QHD', dims: '2560×1440', note: '3.69 Megapixels • 16:9 Ratio' },
      { w: 1920, h: 1080, name: '1080p FHD', dims: '1920×1080', note: '2.07 Megapixels • 16:9 Ratio' },
      { w: 1280, h: 720, name: '720p HD', dims: '1280×720', note: '0.92 Megapixels • 16:9 Ratio' },
    ])
  },
  {
    slug: 'common-screen-resolutions',
    cat: 'resolutions',
    badge: 'Display Standards Chart',
    title: 'Standard Screen Resolutions: 720p to 8K UHD',
    subtitle: 'Nested pixel footprint comparison across HD, FHD, QHD, 4K UHD, and 8K',
    alt: 'Resolution scaling chart comparing 8K UHD, 4K UHD, 1440p QHD, and 1080p Full HD pixel grids',
    caption: 'Relative pixel footprint showing 4K UHD (8.29M pixels) contains 4× the pixels of 1080p and 8K contains 16×.',
    render: (t) => drawNestedBoxes(t, [
      { w: 7680, h: 4320, name: '8K UHD', dims: '7680×4320', note: '33.18 MP • 16× Full HD pixels' },
      { w: 3840, h: 2160, name: '4K UHD', dims: '3840×2160', note: '8.29 MP • 4× Full HD pixels' },
      { w: 2560, h: 1440, name: '1440p QHD', dims: '2560×1440', note: '3.69 MP • 1.78× Full HD pixels' },
      { w: 1920, h: 1080, name: '1080p FHD', dims: '1920×1080', note: '2.07 MP • Baseline 16:9' },
    ])
  },
  {
    slug: '1080p-vs-1440p-vs-4k',
    cat: 'resolutions',
    badge: 'Gaming & Productivity',
    title: '1080p vs. 1440p vs. 4K Pixel Workload',
    subtitle: 'Comparing GPU pixel count, PPI sharpness on 27" monitors, and framerate trade-offs',
    alt: 'Comparison of 1080p, 1440p, and 4K pixel counts and sharpness on desktop monitors',
    caption: '1440p delivers 78% more pixels than 1080p, while 4K renders 400% of 1080p pixel load per frame.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '2.07 MP', label: '1080p Full HD', sub: '1920×1080 • Max FPS', highlight: false },
      { w: 16, h: 9, ratioLabel: '3.69 MP', label: '1440p QHD (Sweet Spot)', sub: '2560×1440 • 109 PPI @ 27"', highlight: true },
      { w: 16, h: 9, ratioLabel: '8.29 MP', label: '4K Ultra HD', sub: '3840×2160 • 163 PPI @ 27"', highlight: false },
    ])
  },
  {
    slug: 'ultrawide-monitor-resolutions',
    cat: 'resolutions',
    badge: '21:9 & 32:9 Displays',
    title: 'Ultrawide Monitor Resolutions (21:9 & 32:9)',
    subtitle: 'Horizontal workspace expansion comparing 16:9, UWQHD (3440×1440), and DQHD (5120×1440)',
    alt: 'Aspect ratio comparison between 16:9 widescreen, 21:9 UWQHD ultrawide, and 32:9 super ultrawide monitors',
    caption: 'Comparing horizontal pixel real estate: 21:9 adds 34% width over 16:9, while 32:9 equals two 16:9 displays side-by-side.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Standard QHD', sub: '2560×1440 • 3.69 MP', highlight: false },
      { w: 21, h: 9, ratioLabel: '21:9', label: 'UWQHD Ultrawide', sub: '3440×1440 • +34% Width', highlight: true },
      { w: 32, h: 9, ratioLabel: '32:9', label: 'DQHD Super Ultrawide', sub: '5120×1440 • Dual 27" QHD', highlight: false },
    ])
  },
  {
    slug: 'ppi-and-dpi-explained',
    cat: 'resolutions',
    badge: 'Pixel Density Math',
    title: 'PPI (Screens) vs. DPI (Print) Density',
    subtitle: 'Calculating Pixels Per Inch from diagonal screen size and resolution',
    alt: 'Formula diagram calculating Pixels Per Inch (PPI) using diagonal resolution and physical screen inches',
    caption: 'Pythagorean PPI calculation for a 27-inch 1440p monitor yielding 108.79 Pixels Per Inch.',
    render: (t) => drawFormulaDiagram(t, {
      wLabel: '2560 px',
      hLabel: '1440',
      centerRatio: '108.8 PPI',
      centerEq: '27" Diagonal Monitor',
      bottomNote: 'Print standard: 300 DPI for handheld photos | Screens: 110–460 PPI',
      steps: [
        { step: 'STEP 1 • DIAGONAL PIXELS (PYTHAGOREAN)', expr: '√(2560² + 1440²) = 2,937.2 px' },
        { step: 'STEP 2 • DIVIDE BY PHYSICAL INCHES', expr: '2,937.2 ÷ 27 in = 108.79 PPI' },
        { step: 'STEP 3 • PRINT EQUIVALENT AT 300 DPI', expr: '2560÷300 = 8.5" × 4.8" Print' },
      ]
    })
  },
  {
    slug: '16-10-aspect-ratio-laptops',
    cat: 'resolutions',
    badge: 'Laptop Ergonomics',
    title: '16:10 vs. 16:9 Laptop Screen Proportions',
    subtitle: 'Why 16:10 (1920×1200 / 2560×1600) provides +11.1% vertical workspace',
    alt: 'Comparison of 16:10 productivity laptop aspect ratio versus 16:9 multimedia aspect ratio',
    caption: 'A 16:10 panel adds 11.1% more vertical pixels than 16:9 of identical width, ideal for code, docs, and timelines.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'TRADITIONAL 16:9 LAPTOP',
      leftMain: '1920 × 1080 px',
      leftSub: '1.778:1 • Video-first framing',
      leftNote: 'Shorter vertical height requires more scrolling in editors',
      rightTag: 'MODERN 16:10 WORKSTATION (+11.1% HEIGHT)',
      rightMain: '1920 × 1200 px',
      rightSub: '1.600:1 • MacBook & Pro Laptops',
      rightNote: '120 extra vertical pixels fit toolbars + more content',
    })
  },
  {
    slug: 'best-aspect-ratio-for-youtube',
    cat: 'social-media',
    badge: 'YouTube Video & Banners',
    title: 'YouTube Aspect Ratios: Long-Form, Shorts & Banners',
    subtitle: 'Exact pixel specs for 16:9 player (1920×1080), 9:16 Shorts (1080×1920), and channel art',
    alt: 'YouTube aspect ratio specs comparing 16:9 standard video, 9:16 Shorts, and 2560x1440 channel banner',
    caption: 'YouTube multi-format specs: 16:9 for desktop/TV players, 9:16 for mobile Shorts, and 1546×423 banner safe zone.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Standard Video & Thumb', sub: '1920×1080 / 3840×2160', highlight: true },
      { w: 9, h: 16, ratioLabel: '9:16', label: 'YouTube Shorts', sub: '1080×1920 • Vertical', highlight: false },
      { w: 16, h: 9, ratioLabel: '2560×1440', label: 'Channel Banner Canvas', sub: 'Safe Area: 1546×423 px', highlight: false },
    ])
  },
  {
    slug: 'best-aspect-ratio-for-instagram',
    cat: 'social-media',
    badge: 'Instagram 2026 Specs',
    title: 'Instagram Ratios: 4:5 Portrait, 1:1 & 9:16 Reels',
    subtitle: 'Maximizing mobile feed screen real estate without automatic feed cropping',
    alt: 'Instagram aspect ratio guide comparing 4:5 portrait feed post, 1:1 square grid, and 9:16 Reels',
    caption: '4:5 Portrait (1080×1350) captures 25% more vertical mobile feed height than 1:1 Square (1080×1080).',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 5, ratioLabel: '4:5', label: 'Portrait Feed (Best)', sub: '1080×1350 • +25% Height', highlight: true },
      { w: 1, h: 1, ratioLabel: '1:1', label: 'Classic Square Post', sub: '1080×1080 • Profile Grid', highlight: false },
      { w: 9, h: 16, ratioLabel: '9:16', label: 'Reels & Stories', sub: '1080×1920 • Safe Zones', highlight: false },
    ])
  },
  {
    slug: 'best-aspect-ratio-for-tiktok',
    cat: 'social-media',
    badge: 'TikTok Vertical Video',
    title: 'TikTok 9:16 Video Dimensions & UI Safe Zones',
    subtitle: 'Keeping captions and subjects clear of right-side icons and bottom overlays',
    alt: 'TikTok 9:16 vertical video frame (1080x1920) with top, bottom, and right-side UI safe zone margins',
    caption: 'TikTok 9:16 (1080×1920) safe zone map avoiding top search bar (150px), bottom caption area (380px), and right icons.',
    render: (t) => drawPrintLayout(t, {
      outerLabel: 'FULL 9:16 CANVAS: 1080 × 1920 PX',
      centerTitle: '9:16 SAFE ZONE',
      centerSub: 'Keep text & faces inside inner box',
      innerLabel: 'CLEAR OF UI OVERLAYS (BOTTOM 380PX / RIGHT 120PX)',
      cards: [
        { k: 'RECOMMENDED RESOLUTION', v: '1080 × 1920 px (Full HD Vertical)' },
        { k: 'TOP & BOTTOM EXCLUSION', v: 'Avoid top 150 px & bottom 380 px for captions' },
        { k: 'RIGHT-EDGE BUTTON MARGIN', v: 'Leave 120 px clear on right for Like/Share icons' },
      ]
    })
  },
  {
    slug: 'best-aspect-ratio-for-facebook-ads',
    cat: 'social-media',
    badge: 'Meta Ads Placements',
    title: 'Facebook Feed, Story & Carousel Ad Aspect Ratios',
    subtitle: 'Matching 1:1, 4:5, 1.91:1, and 9:16 placements for optimal Meta ad delivery',
    alt: 'Facebook ad placement aspect ratios comparing 1:1 feed, 4:5 mobile, and 1.91:1 link ads',
    caption: 'Meta Ads Manager primary placements: 1:1/4:5 for Feed & Carousel, 1.91:1 for Link Preview, and 9:16 for Stories.',
    render: (t) => drawFrameCompare(t, [
      { w: 1, h: 1, ratioLabel: '1:1', label: 'Feed & Carousel Ads', sub: '1080×1080 • Universal', highlight: true },
      { w: 4, h: 5, ratioLabel: '4:5', label: 'Mobile Feed Vertical', sub: '1080×1350 • High CTR', highlight: false },
      { w: 1.91, h: 1, ratioLabel: '1.91:1', label: 'Landscape Link Ad', sub: '1200×628 • OG Standard', highlight: false },
    ])
  },
  {
    slug: 'best-aspect-ratio-for-linkedin-posts',
    cat: 'social-media',
    badge: 'LinkedIn B2B Specs',
    title: 'LinkedIn Post, Carousel & Company Banner Ratios',
    subtitle: 'Optimal dimensions for 1:1, 4:5 PDF carousels, 1.91:1 link cards, and 4:1 banners',
    alt: 'LinkedIn image aspect ratio specifications for square posts, 4:5 carousels, and 1128x191 company banners',
    caption: 'LinkedIn sizing standards from 4:5 mobile document carousels to 1128×191 company page banners.',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 5, ratioLabel: '4:5', label: 'PDF Carousel Slide', sub: '1080×1350 • Mobile Feed', highlight: true },
      { w: 1.91, h: 1, ratioLabel: '1.91:1', label: 'Shared Article Card', sub: '1200×627 • Link Preview', highlight: false },
      { w: 4, h: 1, ratioLabel: '4:1 / 5.9:1', label: 'Profile & Co. Banner', sub: '1584×396 / 1128×191', highlight: false },
    ])
  },
  {
    slug: 'cinematic-aspect-ratios',
    cat: 'video-production',
    badge: 'Theatrical Cinema Standards',
    title: 'Cinematic Aspect Ratios: 1.85:1, 2.39:1 & IMAX',
    subtitle: 'Overlaid theatrical projection gates showing horizontal scope vs vertical IMAX height',
    alt: 'Overlaid cinema aspect ratio framing comparison: IMAX 1.43:1, Academy Flat 1.85:1, and Anamorphic Scope 2.39:1',
    caption: 'Overlay of theatrical gates showing how 2.39:1 Scope widens the horizon while 1.43:1 IMAX expands vertically.',
    render: (t) => drawCinemaGate(t, [
      { ratio: 1.43, label: '1.43:1 IMAX 70mm', color: '#38bdf8', dashed: true, detail: 'Tallest theatrical canvas (1.43:1) for immersive vertical scale' },
      { ratio: 1.85, label: '1.85:1 DCI Flat', color: '#a78bfa', dashed: false, detail: 'Standard US theatrical widescreen (1998×1080 / 3996×2160)' },
      { ratio: 2.39, label: '2.39:1 Anamorphic Scope', color: '#f472b6', dashed: false, detail: 'Ultra-widescreen cinema (2048×858 / 4096×1716)' },
    ])
  },
  {
    slug: 'letterboxing-and-pillarboxing',
    cat: 'video-production',
    badge: 'Framing & Matte Padding',
    title: 'Letterboxing, Pillarboxing & Windowboxing',
    subtitle: 'How mismatched source and display aspect ratios create black mattes',
    alt: 'Three-panel diagram illustrating Letterboxing, Pillarboxing, and Windowboxing black bar artifacts',
    caption: 'Visual guide to Letterboxing (wide source on tall screen), Pillarboxing (4:3 on 16:9), and Windowboxing.',
    render: (t) => drawBarsFraming(t, [
      { mode: 'letterbox', title: 'Letterboxing', innerLabel: '2.39:1 in 16:9', desc: 'Wide content on taller display' },
      { mode: 'pillarbox', title: 'Pillarboxing', innerLabel: '4:3 in 16:9', desc: 'Narrow content on widescreen' },
      { mode: 'windowbox', title: 'Windowboxing', innerLabel: 'Double Matted', desc: '4-sided bars from double scaling' },
    ])
  },
  {
    slug: 'open-gate-video-recording',
    cat: 'video-production',
    badge: 'Full Sensor Capture',
    title: 'Open Gate 3:2 & 4:3 Sensor Recording',
    subtitle: 'Extracting both 16:9 horizontal masters and 9:16 vertical cuts from one sensor',
    alt: 'Open gate 3:2 camera sensor diagram showing simultaneous 16:9 horizontal and 9:16 vertical crop extraction',
    caption: 'Shooting 3:2 Open Gate utilizes 100% of the sensor height, enabling clean 16:9 and 9:16 reframing in post.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'STANDARD 16:9 SENSOR CROP',
      leftMain: '3840 × 2160 (16:9)',
      leftSub: 'Discards top/bottom sensor pixels in-camera',
      leftNote: 'Cropping to 9:16 later loses ~68% of resolution',
      rightTag: 'OPEN GATE 3:2 FULL SENSOR',
      rightMain: '6000 × 4000 (3:2)',
      rightSub: 'Captures full sensor height for dual delivery',
      rightNote: 'Extracts high-res 16:9 AND 9:16 from one take',
    })
  },
  {
    slug: 'anamorphic-lens-aspect-ratio',
    cat: 'video-production',
    badge: 'Anamorphic Optics',
    title: 'Anamorphic Squeeze Factors (1.33×, 1.5×, 2×)',
    subtitle: 'Horizontal optical compression on 4:3/16:9 sensors and post-production desqueeze math',
    alt: 'Anamorphic lens desqueeze diagram showing 2x horizontal expansion from 4:3 sensor to 2.39:1 Scope',
    caption: 'Multiplying native sensor aspect ratio by lens squeeze factor (e.g., 1.20×2.0 = 2.40:1) restores true geometry.',
    render: (t) => drawFormulaDiagram(t, {
      wLabel: 'Squeezed Width × 2.0',
      hLabel: 'Native H',
      centerRatio: '2.39 : 1',
      centerEq: 'Desqueezed Delivery Ratio',
      bottomNote: 'Final Ratio = Sensor Aspect Ratio × Anamorphic Squeeze Factor',
      steps: [
        { step: '2.0× ANAMORPHIC ON 4:3 (1.33:1)', expr: '1.33 × 2.0 = 2.66:1 (Crop to 2.39:1)' },
        { step: '1.33× ANAMORPHIC ON 16:9 (1.78:1)', expr: '1.78 × 1.33 = 2.37:1 (~2.39:1 Scope)' },
        { step: '1.5× ANAMORPHIC ON 16:9 (1.78:1)', expr: '1.78 × 1.50 = 2.67:1 Ultra-Wide' },
      ]
    })
  },
  {
    slug: 'frame-rates-and-aspect-ratios',
    cat: 'video-production',
    badge: 'Motion & Cadence',
    title: 'Frame Rates (FPS) Paired With Aspect Ratios',
    subtitle: 'Matching 24fps cinema cadence, 30fps broadcast, and 60fps sports/gaming pipelines',
    alt: 'Production matrix pairing 24fps 2.39:1 cinema, 30fps 9:16 social, and 60fps 16:9 broadcast workflows',
    caption: 'Standard pairings of temporal frame rate (fps) and spatial aspect ratio across cinema, social, and gaming.',
    render: (t) => drawFrameCompare(t, [
      { w: 2.39, h: 1, ratioLabel: '24 fps', label: 'Theatrical Cinema', sub: '2.39:1 / 1.85:1 • 180° Shutter', highlight: true },
      { w: 9, h: 16, ratioLabel: '30 / 60', label: 'Social Reels & Shorts', sub: '9:16 • Crisp Motion', highlight: false },
      { w: 16, h: 9, ratioLabel: '60 / 120', label: 'Broadcast & Esports', sub: '16:9 • High Frame Rate', highlight: false },
    ])
  },
  {
    slug: 'how-aspect-ratio-affects-photography',
    cat: 'photography',
    badge: 'Camera Sensor Geometry',
    title: 'Camera Sensor Ratios: 3:2 Full Frame vs. 4:3 MFT',
    subtitle: 'How native sensor geometry shapes composition and print crop efficiency',
    alt: 'Comparison of 3:2 Full Frame DSLR sensor, 4:3 Micro Four Thirds sensor, and 16:9 video crop',
    caption: '3:2 Full Frame sensors match 4×6 prints without cropping, while 4:3 sensors align with 8×10 / 16×20 frames.',
    render: (t) => drawFrameCompare(t, [
      { w: 3, h: 2, ratioLabel: '3:2', label: 'Full Frame & APS-C', sub: '36×24 mm • 6000×4000 px', highlight: true },
      { w: 4, h: 3, ratioLabel: '4:3', label: 'Micro 4/3 & Smartphones', sub: '17.3×13 mm • 4032×3024 px', highlight: false },
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Widescreen Crop', sub: 'Loses 15% vertical pixels', highlight: false },
    ])
  },
  {
    slug: 'aspect-ratio-for-printing-photos',
    cat: 'photography',
    badge: 'Photo Print Standards',
    title: 'Standard Photo Print Ratios: 4×6, 5×7, 8×10 & 11×14',
    subtitle: 'Avoiding accidental edge cropping when printing 3:2 DSLR files onto 8×10 paper',
    alt: 'Photo print aspect ratio chart comparing 3:2 (4x6), 5:7 (1.4:1), and 4:5 (8x10) print frames',
    caption: 'Printing a 3:2 camera file onto 8×10 (4:5) paper crops 16.7% of the horizontal width unless pre-composed.',
    render: (t) => drawFrameCompare(t, [
      { w: 3, h: 2, ratioLabel: '3:2', label: '4×6" & 12×18" Print', sub: '1800×1200 px @ 300 DPI', highlight: true },
      { w: 7, h: 5, ratioLabel: '7:5', label: '5×7" Portrait Print', sub: '2100×1500 px @ 300 DPI', highlight: false },
      { w: 5, h: 4, ratioLabel: '5:4', label: '8×10" & 16×20" Frame', sub: '3000×2400 px @ 300 DPI', highlight: false },
    ])
  },
  {
    slug: 'medium-format-aspect-ratios',
    cat: 'photography',
    badge: 'Medium Format Film & Digital',
    title: 'Medium Format Ratios: 6×4.5, 6×6 & 6×7',
    subtitle: 'Comparing iconic 120 roll-film frame geometries and Hasselblad/Fuji GFX digital backs',
    alt: 'Medium format photography aspect ratios comparing 6x4.5 (4:3), 6x6 (1:1), and 6x7 (5:4) film frames',
    caption: '120 medium format frames: 6×4.5 (4:3), classic 6×6 square (1:1), and "ideal format" 6×7 (~5:4 / 8×10 match).',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 3, ratioLabel: '6×4.5', label: '4:3 Digital GFX / 645', sub: '56×41.5 mm • 1.33:1', highlight: true },
      { w: 1, h: 1, ratioLabel: '6×6', label: '1:1 Hasselblad Square', sub: '56×56 mm • Zero Rotation', highlight: false },
      { w: 7, h: 6, ratioLabel: '6×7', label: 'Ideal 8×10 Match', sub: '56×70 mm • 1.25:1', highlight: false },
    ])
  },
  {
    slug: 'street-photography-aspect-ratio',
    cat: 'photography',
    badge: 'Editorial Composition',
    title: 'Street Photography: 3:2 Dynamic vs. 4:3 Balanced',
    subtitle: 'Comparing horizontal leading lines of 35mm (3:2) against compact 4:3 framing',
    alt: 'Street photography framing comparison between 3:2 35mm rangefinder and 4:3 compact sensor geometry',
    caption: '3:2 favors lateral motion and environmental context, while 4:3 provides tighter vertical subject balance.',
    render: (t) => drawGridCompare(t, {
      leftTag: '35MM RANGEFINDER / 3:2 (1.50:1)',
      leftMain: 'Horizontal Flow',
      leftSub: 'Classic Leica / DSLR 36×24 mm frame',
      leftNote: 'Ideal for walking trajectories & layered backgrounds',
      rightTag: 'COMPACT / MICRO 4/3 (1.33:1)',
      rightMain: 'Vertical Equilibrium',
      rightSub: 'Classic 4:3 editorial & smartphone native',
      rightNote: 'Reduces empty side edges in tight urban scenes',
    })
  },
  {
    slug: 'landscape-astrophotography-aspect-ratios',
    cat: 'photography',
    badge: 'Panoramic Stitching',
    title: 'Panoramic & Astro Framing: 2:1 to 3:1 Stitches',
    subtitle: 'Combining vertical 3:2 frames into wide 6×17 (2.8:1) Milky Way panoramas',
    alt: 'Panoramic landscape stitching diagram showing vertical 3:2 frames combined into a 3:1 wide vista',
    caption: 'Stitching overlapping portrait 3:2 frames preserves vertical sky height while achieving ultra-wide 2:1–3:1 vistas.',
    render: (t) => drawFrameCompare(t, [
      { w: 3, h: 2, ratioLabel: '3:2', label: 'Single Frame Raw', sub: 'Baseline 24–45 MP', highlight: false },
      { w: 2, h: 1, ratioLabel: '2:1', label: 'Univisium Panorama', sub: 'Balanced Sky & Foreground', highlight: true },
      { w: 3, h: 1, ratioLabel: '3:1', label: '6×17 Milky Way Stitch', sub: 'Multi-panel ultra-wide', highlight: false },
    ])
  },
  {
    slug: 'aspect-ratio-for-presentation-slides',
    cat: 'graphic-design',
    badge: 'PowerPoint & Keynote',
    title: 'Presentation Slide Ratios: 16:9 vs. 4:3',
    subtitle: 'Modern widescreen decks (1920×1080) vs legacy 4:3 conference projectors',
    alt: 'Comparison of 16:9 widescreen presentation slides versus legacy 4:3 slide dimensions',
    caption: '16:9 (13.33" × 7.5") is the universal standard for modern displays, Keynote, Google Slides, and Zoom sharing.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'LEGACY PROJECTOR DECK (4:3)',
      leftMain: '10" × 7.5" (1024×768)',
      leftSub: 'Leaves black pillar bars on modern screens',
      leftNote: 'Use only for older 4:3 boardroom projectors or handouts',
      rightTag: 'MODERN WIDESCREEN DECK (16:9)',
      rightMain: '13.33" × 7.5" (1920×1080)',
      rightSub: 'Fills 100% of laptops, TVs & Zoom screens',
      rightNote: '33% wider canvas for side-by-side charts & tables',
    })
  },
  {
    slug: 'web-banner-aspect-ratios',
    cat: 'graphic-design',
    badge: 'IAB Digital Ad Specs',
    title: 'IAB Web Banner Sizes & Aspect Ratios',
    subtitle: 'Leaderboard (728×90), Medium Rectangle (300×250), and Mobile Banner (320×50)',
    alt: 'IAB standard web display banner aspect ratios: 728x90 Leaderboard, 300x250 Medium Rectangle, and 160x600 Skyscraper',
    caption: 'Proportional footprints of standard IAB display ad units used across Google Ads and programmatic networks.',
    render: (t) => drawFrameCompare(t, [
      { w: 6, h: 5, ratioLabel: '6:5', label: 'Medium Rectangle', sub: '300×250 px • Highest Fill', highlight: true },
      { w: 8.1, h: 1, ratioLabel: '8.1:1', label: 'Desktop Leaderboard', sub: '728×90 px • Header Slot', highlight: false },
      { w: 1, h: 3.75, ratioLabel: '1:3.75', label: 'Wide Skyscraper', sub: '160×600 px • Sidebar', highlight: false },
    ])
  },
  {
    slug: 'poster-design-aspect-ratios',
    cat: 'graphic-design',
    badge: 'Print Poster Sizing',
    title: 'Standard Poster Design Sizes & Ratios',
    subtitle: 'Comparing 18×24 (3:4), 24×36 (2:3), and 27×40 theatrical one-sheet dimensions',
    alt: 'Poster design aspect ratios comparing 18x24 (3:4), 24x36 (2:3), and 27x40 theatrical one-sheet',
    caption: 'Standard poster proportions: 18×24" (3:4) for gallery art, 24×36" (2:3) for retail, and 27×40" for cinema.',
    render: (t) => drawFrameCompare(t, [
      { w: 3, h: 4, ratioLabel: '3:4', label: '18×24" Art Poster', sub: '5400×7200 px @ 300 DPI', highlight: false },
      { w: 2, h: 3, ratioLabel: '2:3', label: '24×36" Standard Print', sub: '7200×10800 px @ 300 DPI', highlight: true },
      { w: 27, h: 40, ratioLabel: '27:40', label: '27×40" Movie One-Sheet', sub: '0.675:1 Theatrical', highlight: false },
    ])
  },
  {
    slug: 'scalable-vector-svg-aspect-ratios',
    cat: 'graphic-design',
    badge: 'SVG viewBox & Scaling',
    title: 'SVG viewBox & preserveAspectRatio Guide',
    subtitle: 'How xMidYMid meet vs slice controls vector scaling inside responsive containers',
    alt: 'SVG viewBox scaling diagram comparing preserveAspectRatio meet (contain) versus slice (cover)',
    caption: 'SVG preserveAspectRatio="xMidYMid meet" fits the whole graphic inside, while "slice" fills and crops.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'preserveAspectRatio="xMidYMid meet"',
      leftMain: 'Fit Inside (Contain)',
      leftSub: 'Entire SVG viewBox stays 100% visible',
      leftNote: 'Best for logos, icons & technical diagrams',
      rightTag: 'preserveAspectRatio="xMidYMid slice"',
      rightMain: 'Fill & Crop (Cover)',
      rightSub: 'Fills container completely; trims overflow',
      rightNote: 'Best for full-bleed SVG hero backgrounds',
    })
  },
  {
    slug: 'book-cover-aspect-ratios',
    cat: 'graphic-design',
    badge: 'Publishing & E-Books',
    title: 'Book Cover Aspect Ratios: Kindle, Print & Audio',
    subtitle: 'Amazon KDP 1:1.6 e-book cover (1600×2560), 6×9 trade paperback, and 1:1 Audible',
    alt: 'Book cover aspect ratios for Kindle KDP (1:1.6), 6x9 trade paperback (2:3), and 1:1 audiobook cover',
    caption: 'Publishing cover standards: 1:1.6 for Kindle e-books, 2:3 for 6×9" print, and 1:1 for ACX/Audible audiobooks.',
    render: (t) => drawFrameCompare(t, [
      { w: 1, h: 1.6, ratioLabel: '1:1.6', label: 'Kindle KDP E-Book', sub: '1600×2560 px Ideal', highlight: true },
      { w: 2, h: 3, ratioLabel: '2:3', label: '6×9" Trade Paperback', sub: '1800×2700 px + Spine', highlight: false },
      { w: 1, h: 1, ratioLabel: '1:1', label: 'Audible / ACX Cover', sub: '2400×2400 px Square', highlight: false },
    ])
  },
  {
    slug: 'best-aspect-ratio-for-mobile-apps',
    cat: 'ui-ux',
    badge: 'iOS & Android Viewports',
    title: 'Mobile App Viewport Aspect Ratios (19.5:9 & 20:9)',
    subtitle: 'Designing responsive layouts across modern iPhone, Android, and tablet breakpoints',
    alt: 'Mobile app viewport aspect ratios comparing 19.5:9 iPhone, 20:9 Android, and 4:3 iPad tablet',
    caption: 'Modern smartphones cluster around 19.5:9 to 20:9 tall viewports, while tablets remain near 4:3 or 16:10.',
    render: (t) => drawFrameCompare(t, [
      { w: 9, h: 19.5, ratioLabel: '19.5:9', label: 'iPhone Pro Viewport', sub: '393×852 pt (@3x 1179×2556)', highlight: true },
      { w: 9, h: 20, ratioLabel: '20:9', label: 'Android Flagship', sub: '412×915 dp • Tall Canvas', highlight: false },
      { w: 3, h: 4, ratioLabel: '4:3', label: 'iPad Tablet Canvas', sub: '1024×1366 pt • Split View', highlight: false },
    ])
  },
  {
    slug: 'best-aspect-ratio-for-websites',
    cat: 'ui-ux',
    badge: 'Responsive Web Design',
    title: 'Website Hero Banners & Viewport Breakpoints',
    subtitle: 'Balancing above-the-fold hero ratios (16:9 / 21:9 desktop vs 4:5 mobile)',
    alt: 'Responsive web hero banner aspect ratio comparison between 16:9 desktop and 4:5 mobile viewports',
    caption: 'Art-directing hero banners: wide 16:9–2.4:1 on desktop viewports and taller 4:5–1:1 on narrow mobile screens.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'DESKTOP HERO VIEWPORT (1440×900)',
      leftMain: '16:9 / 21:9 Wide Hero',
      leftSub: 'Max height 70–85vh keeps CTAs above fold',
      leftNote: 'Use object-cover with focal-point positioning',
      rightTag: 'MOBILE HERO VIEWPORT (390×844)',
      rightMain: '4:5 / 1:1 Tall Crop',
      rightSub: 'Prevents tiny unreadable desktop banners',
      rightNote: 'Swap or crop via <picture> media queries',
    })
  },
  {
    slug: 'css-aspect-ratio-eliminate-cls',
    cat: 'ui-ux',
    badge: 'Core Web Vitals • CLS = 0',
    title: 'Using CSS aspect-ratio to Eliminate Layout Shift',
    subtitle: 'Reserving exact box geometry before images or embeds finish downloading',
    alt: 'Cumulative Layout Shift diagram showing unreserved image jump versus reserved CSS aspect-ratio 16/9 box',
    caption: 'Setting CSS aspect-ratio: 16 / 9 reserves exact vertical space immediately, keeping CLS at 0.00.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'WITHOUT ASPECT-RATIO (CLS > 0.25)',
      leftMain: '0 px → Sudden Jump',
      leftSub: 'Text renders at y=0, then jumps down on load',
      leftNote: 'Hurts Core Web Vitals & user reading flow',
      rightTag: 'WITH CSS aspect-ratio: 16 / 9 (CLS = 0.00)',
      rightMain: 'Box Reserved Instantly',
      rightSub: 'Browser calculates height = width × (9 ÷ 16)',
      rightNote: 'Zero layout shift during image or iframe load',
    })
  },
  {
    slug: 'ui-card-grid-aspect-ratios',
    cat: 'ui-ux',
    badge: 'UI Component Systems',
    title: 'UI Card Grids: 16:9 Video, 4:3 UI & 1:1 Product',
    subtitle: 'Choosing consistent card media ratios to keep multi-column CSS grids aligned',
    alt: 'UI card grid aspect ratios comparing 16:9 video thumbnails, 4:3 editorial cards, and 1:1 product tiles',
    caption: 'Enforcing a single card aspect-ratio per grid row prevents jagged heights across 16:9, 4:3, and 1:1 tiles.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Video & Course Cards', sub: 'Standard Player Match', highlight: false },
      { w: 4, h: 3, ratioLabel: '4:3', label: 'Editorial & SaaS Cards', sub: 'Balanced Text + Media', highlight: false },
      { w: 1, h: 1, ratioLabel: '1:1', label: 'E-Commerce Grid', sub: 'Uniform Product Rows', highlight: true },
    ])
  },
  {
    slug: 'designing-for-ultrawide-web-ux',
    cat: 'ui-ux',
    badge: '21:9 & 32:9 Web UX',
    title: 'Designing Web Layouts for Ultrawide Monitors',
    subtitle: 'Constraining max-width containers (1280–1440px) while letting backgrounds span full width',
    alt: 'Ultrawide 21:9 web layout diagram showing centered 1280px readable container inside 3440px viewport',
    caption: 'Keeping prose inside max-w-7xl (1280px) prevents excessive 200-character line lengths on 3440px monitors.',
    render: (t) => drawPrintLayout(t, {
      outerLabel: 'ULTRAWIDE VIEWPORT: 3440 × 1440 PX (21:9)',
      centerTitle: 'MAX-WIDTH: 1280 PX',
      centerSub: 'Optimal 60–75 ch reading measure',
      innerLabel: 'CENTERED CONTENT CONTAINER • FULL-BLEED BACKGROUND',
      cards: [
        { k: 'READABLE PROSE CONTAINER', v: 'Clamp text blocks at 1200–1440 px max-width' },
        { k: 'FULL-BLEED BACKGROUNDS', v: 'Stretch gradients, navbars & hero surfaces to 100%' },
        { k: 'MULTI-COLUMN DASHBOARDS', v: 'Expand grid tracks from 3 to 4–5 columns above 1920 px' },
      ]
    })
  },
  {
    slug: 'paper-sizes-and-aspect-ratios',
    cat: 'printing',
    badge: 'ISO 216 • 1:√2 Ratio',
    title: 'ISO A-Series (1:√2) vs. US Letter Paper Ratios',
    subtitle: 'Why A3 halves cleanly into A4 and A5 with identical proportions, unlike US Letter',
    alt: 'ISO 216 A-Series paper folding diagram showing 1:1.414 proportion preservation from A3 to A4 to A5',
    caption: 'Every ISO A-series sheet (A3, A4, A5) maintains a 1:√2 (1:1.414) ratio when folded in half.',
    render: (t) => drawFrameCompare(t, [
      { w: 1, h: 1.414, ratioLabel: '1:1.414', label: 'A4 (210 × 297 mm)', sub: 'Halves cleanly to A5', highlight: true },
      { w: 1, h: 1.414, ratioLabel: '1:1.414', label: 'A3 (297 × 420 mm)', sub: '2× A4 • Same 1:√2 Ratio', highlight: false },
      { w: 8.5, h: 11, ratioLabel: '1:1.294', label: 'US Letter (8.5 × 11")', sub: 'Halving changes ratio to 1.545', highlight: false },
    ])
  },
  {
    slug: 'magazine-brochure-aspect-ratios',
    cat: 'printing',
    badge: 'Editorial Print Grids',
    title: 'Magazine & Spread Aspect Ratios (Single vs. Spread)',
    subtitle: 'Working with 8.5×11" single pages (~1:1.29) and 17×11" two-page spreads (1.54:1)',
    alt: 'Magazine single page versus two-page spread aspect ratio diagram showing gutter safe margin',
    caption: 'A two-page magazine spread doubles horizontal width (17×11"), shifting the ratio from 1:1.29 to 1.55:1.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'SINGLE EDITORIAL PAGE (8.5" × 11")',
      leftMain: '1 : 1.294 (Portrait)',
      leftSub: '2550 × 3300 px @ 300 DPI',
      leftNote: 'Leave 0.5" inner gutter margin for binding',
      rightTag: 'TWO-PAGE OPEN SPREAD (17" × 11")',
      rightMain: '1.545 : 1 (Landscape)',
      rightSub: '5100 × 3300 px @ 300 DPI',
      rightNote: 'Avoid placing faces or small text across center fold',
    })
  },
  {
    slug: 'print-bleed-crop-marks-aspect-ratio',
    cat: 'printing',
    badge: 'Prepress Specifications',
    title: 'Print Bleed, Trim Box & Safe Zone Geometry',
    subtitle: 'Adding 0.125" (3mm) bleed per edge without distorting final trim aspect ratio',
    alt: 'Prepress print bleed diagram showing outer bleed box, trim crop marks, and inner safe area',
    caption: 'Standard 0.125" (3mm) bleed extends artwork past trim marks so guillotine cutting leaves zero white borders.',
    render: (t) => drawPrintLayout(t, {
      outerLabel: 'BLEED BOX (+0.125" / +3MM PER EDGE)',
      centerTitle: 'FINAL TRIM: 8.5" × 11"',
      centerSub: 'Document with Bleed: 8.75" × 11.25"',
      innerLabel: 'SAFE ZONE (-0.25" INSIDE TRIM EDGE)',
      cards: [
        { k: 'BLEED ALLOWANCE', v: '+0.125 in (3 mm) on all 4 outer edges' },
        { k: 'PIXEL DIMENSIONS @ 300 DPI', v: '2625 × 3375 px (Trim 2550 × 3300 px)' },
        { k: 'TEXT & LOGO SAFE MARGIN', v: 'Keep vital text at least 0.25 in inside trim line' },
      ]
    })
  },
  {
    slug: 'billboard-large-format-aspect-ratios',
    cat: 'printing',
    badge: 'Out-of-Home (OOH) Scale',
    title: 'Billboard & Large Format Scaling (1:10 Vector)',
    subtitle: 'Designing 14×48 ft bulletins (~3.43:1) at 1:10 scale & 300 DPI',
    alt: 'Billboard large format scaling diagram converting 14x48 ft bulletin to 1:10 artboard scale at 300 PPI',
    caption: 'A 14×48 ft highway bulletin (3.43:1) is built at 1:10 scale (16.8" × 57.6" @ 300 PPI) yielding 30 effective DPI.',
    render: (t) => drawFormulaDiagram(t, {
      wLabel: '48 ft (576 in)',
      hLabel: '14 ft',
      centerRatio: '3.43 : 1',
      centerEq: '14×48 ft Highway Bulletin',
      bottomNote: '1:10 Artboard = 16.8" × 57.6" @ 300 PPI → 30 DPI at full print size',
      steps: [
        { step: '14×48 FT BULLETIN (3.43:1)', expr: '1:10 Scale: 16.8" × 57.6" @ 300 PPI' },
        { step: '30-SHEET POSTER (12×25 FT)', expr: '1:10 Scale: 14.4" × 30.0" @ 300 PPI' },
        { step: 'JUNIOR POSTER (6×12 FT)', expr: '2:1 Ratio • 15–30 Effective Print DPI' },
      ]
    })
  },
  {
    slug: 'canvas-printing-gallery-wrap-aspect-ratios',
    cat: 'printing',
    badge: 'Fine Art Canvas Wraps',
    title: 'Gallery Wrap Canvas Edge Depth Math',
    subtitle: 'Adding 1.5" stretcher bar wrap margins without cropping the front face',
    alt: 'Gallery wrap canvas diagram showing front 16x20 face plus 1.5-inch wrapped side edges',
    caption: 'A 16×20" canvas on 1.5" bars requires a 19×23" total image (adding 3" to both width and height).',
    render: (t) => drawPrintLayout(t, {
      outerLabel: 'TOTAL PRINT CANVAS: 19" × 23" (WITH 1.5" WRAP)',
      centerTitle: 'FRONT FACE: 16" × 20"',
      centerSub: '4:5 Aspect Ratio • 4800 × 6000 px',
      innerLabel: 'KEEP SIGNATURES & FACES INSIDE FRONT FACE',
      cards: [
        { k: 'WRAP FORMULA', v: 'Print Size = Face Size + (2 × Bar Depth)' },
        { k: '1.5" GALLERY WRAP EXAMPLE', v: '16×20" Face → 19×23" Total File (+3" each axis)' },
        { k: 'MIRRORED EDGE OPTION', v: 'Mirror outer 1.5" if subject reaches the front border' },
      ]
    })
  },
  {
    slug: 'image-cropping-guide',
    cat: 'image-optimization',
    badge: 'Proportional vs. Focal Crop',
    title: 'Aspect-Preserving vs. Focal-Point Cropping',
    subtitle: 'Using subject anchors to avoid cutting off faces during 16:9 → 1:1 / 9:16 crops',
    alt: 'Focal point cropping diagram showing 16:9 source image cropped to 1:1 and 9:16 around a subject anchor',
    caption: 'Focal-point cropping anchors the crop box to subject coordinates (x, y) rather than blindly centering.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'BLIND CENTER CROP (RISKS CLIPPING)',
      leftMain: '50% / 50% Center',
      leftSub: 'Cuts off off-center subjects in 9:16 crops',
      leftNote: 'Avoid automated center-crop on group photos',
      rightTag: 'FOCAL-POINT ANCHOR CROP',
      rightMain: 'Anchor (x: 32%, y: 40%)',
      rightSub: 'Tracks subject center across 16:9 → 1:1 → 9:16',
      rightNote: 'Preserves headroom & Rule of Thirds balance',
    })
  },
  {
    slug: 'resizing-images-without-stretching',
    cat: 'image-optimization',
    badge: 'Zero Distortion Math',
    title: 'Resizing Images Without Stretching or Squishing',
    subtitle: 'Proportional dimension locking and CSS object-fit: cover / contain strategies',
    alt: 'Comparison of stretched non-proportional resize versus aspect-locked proportional scaling',
    caption: 'Locking aspect ratio or using CSS object-fit: cover prevents unnatural horizontal or vertical stretching.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'UNCONSTRAINED RESIZE (DISTORTED)',
      leftMain: '16:9 Forced → 1:1',
      leftSub: 'Squishes circles into ovals & warps faces',
      leftNote: 'Never set both width & height without aspect lock',
      rightTag: 'PROPORTIONAL / OBJECT-FIT: COVER',
      rightMain: '1080×1080 (Locked)',
      rightSub: 'Scales uniformly then crops clean overflow',
      rightNote: 'Zero geometric distortion on any container',
    })
  },
  {
    slug: 'nextjs-image-aspect-ratio-optimization',
    cat: 'image-optimization',
    badge: 'Next.js <Image> Component',
    title: 'Next.js Image: Explicit Sizing vs. fill + aspect-ratio',
    subtitle: 'Eliminating CLS and serving responsive srcset sizes in modern React apps',
    alt: 'Next.js Image optimization diagram comparing intrinsic width/height mode versus responsive fill with aspect-ratio',
    caption: 'Use explicit width/height for fixed slots, or parent aspect-ratio + fill + sizes for fluid responsive cards.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'INTRINSIC MODE (width + height)',
      leftMain: '<Image width={1200} height={675} />',
      leftSub: 'Auto-calculates 16:9 ratio & prevents CLS',
      leftNote: 'Best for blog headers, hero illustrations & logos',
      rightTag: 'FLUID CARD MODE (fill + sizes)',
      rightMain: 'aspect-[16/9] + fill',
      rightSub: 'Adapts cleanly across mobile & desktop grids',
      rightNote: 'Always pair fill with sizes="(max-width:768px) 100vw, 50vw"',
    })
  },
  {
    slug: 'webp-avif-modern-image-formats-aspect-ratio',
    cat: 'image-optimization',
    badge: 'Modern Codec Efficiency',
    title: 'WebP & AVIF Compression vs. Legacy JPEG/PNG',
    subtitle: 'Maintaining crisp edges at identical pixel dimensions with 30–50% smaller files',
    alt: 'File size and visual efficiency comparison across JPEG, WebP, and AVIF at 1920x1080',
    caption: 'AVIF and WebP preserve exact pixel dimensions and aspect ratio while cutting payload size by 30% to 50%.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '100%', label: 'Legacy JPEG (1080p)', sub: '~340 KB • Baseline', highlight: false },
      { w: 16, h: 9, ratioLabel: '-30%', label: 'WebP Format (1080p)', sub: '~225 KB • 99% Browser Support', highlight: false },
      { w: 16, h: 9, ratioLabel: '-50%', label: 'AVIF Format (1080p)', sub: '~165 KB • Best Quality/Byte', highlight: true },
    ])
  },
  {
    slug: 'batch-image-resizing-ecommerce-aspect-ratio',
    cat: 'image-optimization',
    badge: 'E-Commerce Pipelines',
    title: 'Batch Product Image Sizing (1:1 & 4:5 Catalogs)',
    subtitle: 'Standardizing supplier photos onto uniform square or portrait SKU canvases',
    alt: 'E-commerce batch image pipeline converting varied supplier product photos into uniform 2048x2048 1:1 tiles',
    caption: 'Padding & centering mixed-ratio product photos onto a uniform 2048×2048 (1:1) canvas prevents cropping.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'RAW SUPPLIER ASSETS (MIXED RATIOS)',
      leftMain: '3:2, 4:3, 16:9 Inputs',
      leftSub: 'Causes uneven product rows & clipped items',
      leftNote: 'Hard-cropping tall bottles or wide shoes loses detail',
      rightTag: 'NORMALIZED CATALOG PIPELINE (1:1)',
      rightMain: '2048 × 2048 px Pad',
      rightSub: 'Contain inside 1:1 canvas with 10% white margin',
      rightNote: 'Consistent zoomable grid across Shopify & Amazon',
    })
  },
  {
    slug: 'understanding-ultrawide-monitors',
    cat: 'display-tech',
    badge: '21:9 & 32:9 Field of View',
    title: 'Ultrawide Monitors: 16:9 vs. 21:9 vs. 32:9',
    subtitle: 'Comparing horizontal field of view, desk footprint, and bezel-free multitasking',
    alt: 'Comparison of 16:9, 21:9 ultrawide, and 32:9 super-ultrawide monitor field of view',
    caption: '21:9 expands peripheral immersion without split bezels, while 32:9 replaces two 16:9 monitors seamlessly.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: '27" QHD Standard', sub: '2560×1440 • 100% Baseline', highlight: false },
      { w: 21, h: 9, ratioLabel: '21:9', label: '34" Curved Ultrawide', sub: '3440×1440 • +34% Width', highlight: true },
      { w: 32, h: 9, ratioLabel: '32:9', label: '49" Super Ultrawide', sub: '5120×1440 • 2× 27" Panels', highlight: false },
    ])
  },
  {
    slug: 'tv-aspect-ratios-crt-to-oled',
    cat: 'display-tech',
    badge: 'Television Evolution',
    title: 'TV Aspect Ratios: 4:3 CRT to 16:9 4K/8K OLED',
    subtitle: 'How living room displays transitioned from curved 4:3 tubes to flat 16:9 OLED panels',
    alt: 'Television aspect ratio evolution from 4:3 CRT sets to 16:9 4K OLED screens and 21:9 cinema mode',
    caption: 'Television standardized on 16:9 as the geometric midpoint between 4:3 broadcast TV and 2.39:1 cinema.',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 3, ratioLabel: '4:3', label: 'CRT Era (1940s–2000s)', sub: '480i SDTV • 1.33:1', highlight: false },
      { w: 16, h: 9, ratioLabel: '16:9', label: '4K/8K OLED Standard', sub: '3840×2160 • Universal', highlight: true },
      { w: 21, h: 9, ratioLabel: '21:9', label: 'CinemaScope Projection', sub: '2.39:1 Movies on 16:9', highlight: false },
    ])
  },
  {
    slug: 'display-scaling-non-native-aspect-ratio-artifacts',
    cat: 'display-tech',
    badge: 'GPU & Display Scaling',
    title: 'Integer Scaling vs. Non-Native Stretch Artifacts',
    subtitle: 'Why aspect-preserving scaling avoids blur and geometric distortion on LCD/OLEDs',
    alt: 'Display scaling diagram comparing non-native stretched output versus integer and aspect-preserved scaling',
    caption: 'Integer scaling (e.g., 1080p → 4K = 2×2 pixel blocks) keeps pixels razor-sharp with zero interpolation blur.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'STRETCHED / NON-INTEGER SCALING',
      leftMain: 'Blurry Interpolation',
      leftSub: '4:3 stretched to 16:9 widens shapes +33%',
      leftNote: 'Fractional ratios cause uneven pixel shimmer',
      rightTag: 'ASPECT-LOCKED / INTEGER SCALING',
      rightMain: '2×2 Exact Pixel Map',
      rightSub: '1920×1080 → 3840×2160 = clean 4-pixel blocks',
      rightNote: 'Preserves crisp retro & low-res pixel edges',
    })
  },
  {
    slug: 'foldable-phone-screen-aspect-ratios',
    cat: 'display-tech',
    badge: 'Foldable Form Factors',
    title: 'Foldable Screens: Outer Cover vs. Inner Canvas',
    subtitle: 'Adapting app UIs from narrow 21:9 cover screens to near-square 6:5 inner displays',
    alt: 'Foldable phone aspect ratio comparison showing 21:9 outer cover screen and 6:5 unfolded inner tablet canvas',
    caption: 'Foldables transition instantly from tall 21:9–23:9 cover screens to near-square ~6:5 inner multitasking canvases.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'FOLDED COVER DISPLAY (SINGLE-HAND)',
      leftMain: '21:9 – 23:9 Narrow',
      leftSub: 'Tall portrait strip (~968×2376 px)',
      leftNote: 'Ideal for quick notifications & vertical scrolling',
      rightTag: 'UNFOLDED INNER CANVAS (TABLET MODE)',
      rightMain: '6:5 – 1.1:1 Near-Square',
      rightSub: 'Wide dual-pane canvas (~1856×2160 px)',
      rightNote: 'Requires adaptive two-column responsive layouts',
    })
  },
  {
    slug: 'dual-monitor-aspect-ratio-alignment',
    cat: 'display-tech',
    badge: 'Multi-Display Ergonomics',
    title: 'Dual-Monitor Alignment: Horizontal vs. Vertical',
    subtitle: 'Matching physical height and PPI across 16:9, 21:9, and 9:16 portrait setups',
    alt: 'Dual monitor setup diagram comparing 27-inch landscape 16:9 paired with 24-inch vertical 9:16 or 34-inch 21:9',
    caption: 'Pairing monitors with matching vertical height and PPI (~109 PPI) keeps cursor movement and window scaling seamless.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9 + 16:9', label: 'Dual 27" QHD', sub: '5120×1440 • 109 PPI Match', highlight: true },
      { w: 21, h: 9, ratioLabel: '21:9 + 9:16', label: '34" UW + 24" Portrait', sub: 'Coding + Terminal Layout', highlight: false },
      { w: 16, h: 10, ratioLabel: '16:10 + 16:9', label: 'Laptop + External 27"', sub: 'Align scaling at 100–150%', highlight: false },
    ])
  },
  {
    slug: 'social-media-image-dimensions-cheat-sheet',
    cat: 'social-media',
    badge: '2026 Master Cheat Sheet',
    title: 'Social Media Dimensions Master Cheat Sheet',
    subtitle: 'Core ratios across Instagram (4:5), YouTube (16:9), TikTok (9:16), and Pinterest (2:3)',
    alt: 'Master social media aspect ratio cheat sheet covering 16:9, 4:5, 1:1, 2:3, and 9:16',
    caption: 'Three core ratios (4:5 Portrait, 16:9 Landscape, 9:16 Vertical) cover 90% of modern social media placements.',
    render: (t) => drawFrameCompare(t, [
      { w: 4, h: 5, ratioLabel: '4:5', label: 'IG / FB / LinkedIn Feed', sub: '1080×1350 px Portrait', highlight: true },
      { w: 9, h: 16, ratioLabel: '9:16', label: 'TikTok / Reels / Shorts', sub: '1080×1920 px Vertical', highlight: false },
      { w: 16, h: 9, ratioLabel: '16:9', label: 'YouTube & X Video', sub: '1920×1080 px Landscape', highlight: false },
    ])
  },
  {
    slug: 'pinterest-pin-dimensions-aspect-ratio',
    cat: 'social-media',
    badge: 'Pinterest 2:3 Specs',
    title: 'Pinterest Pin Dimensions & 2:3 Aspect Ratio',
    subtitle: 'Why 1000×1500 px (2:3) avoids feed truncation in Pinterest masonry grids',
    alt: 'Pinterest pin aspect ratio diagram comparing optimal 2:3 (1000x1500) pin against over-tall truncated pins',
    caption: 'Standard 2:3 Pins (1000×1500 px) display in full without Pinterest feed truncation above 1:2.1.',
    render: (t) => drawFrameCompare(t, [
      { w: 2, h: 3, ratioLabel: '2:3', label: 'Standard Pin (Optimal)', sub: '1000×1500 px • Full View', highlight: true },
      { w: 1, h: 1, ratioLabel: '1:1', label: 'Square Idea Pin', sub: '1000×1000 px • Compact', highlight: false },
      { w: 9, h: 16, ratioLabel: '9:16', label: 'Video Idea Pin', sub: '1080×1920 px • Max Tall', highlight: false },
    ])
  },
  {
    slug: 'twitter-x-image-sizes-aspect-ratio',
    cat: 'social-media',
    badge: 'X (Twitter) Image Specs',
    title: 'X (Twitter) Header, Post & Multi-Image Grids',
    subtitle: 'Optimal 16:9 single posts (1600×900), 3:1 headers (1500×500), and 2/4-image tiles',
    alt: 'X (Twitter) image size guide showing 3:1 profile header, 16:9 single post, and multi-image grid ratios',
    caption: 'X displays single 16:9 and 3:4 images uncropped in timeline, while 4-image grids crop each tile to 16:9.',
    render: (t) => drawFrameCompare(t, [
      { w: 16, h: 9, ratioLabel: '16:9', label: 'Single Timeline Post', sub: '1600×900 px Uncropped', highlight: true },
      { w: 3, h: 1, ratioLabel: '3:1', label: 'Profile Header Banner', sub: '1500×500 px (Avatar Safe)', highlight: false },
      { w: 1, h: 1, ratioLabel: '1:1', label: '400×400 Profile Avatar', sub: 'Circular Mask Crop', highlight: false },
    ])
  },
  {
    slug: '4k-vs-uhd-difference',
    cat: 'resolutions',
    badge: 'DCI 4K vs. 4K UHD',
    title: 'DCI 4K (4096×2160) vs. Consumer UHD (3840×2160)',
    subtitle: 'Understanding the 256-pixel horizontal difference between cinema 4K and 16:9 TVs',
    alt: 'Diagram comparing DCI 4K (4096x2160, 1.90:1) cinema standard versus 4K UHD (3840x2160, 16:9) consumer TV',
    caption: 'DCI 4K (4096×2160, 1.90:1) is 256 pixels wider than consumer 4K UHD (3840×2160, 16:9).',
    render: (t) => drawGridCompare(t, {
      leftTag: 'CONSUMER 4K UHD (16:9 TV & MONITORS)',
      leftMain: '3840 × 2160 px',
      leftSub: '8,294,400 pixels • 1.778:1 Ratio',
      leftNote: 'Exact 2× scale of 1920×1080 Full HD',
      rightTag: 'TRUE DCI 4K (THEATRICAL CINEMA)',
      rightMain: '4096 × 2160 px',
      rightSub: '8,847,360 pixels • 1.896:1 (~1.9:1)',
      rightNote: '+256 extra horizontal pixels for cinema projection',
    })
  },
  {
    slug: 'what-is-2k-resolution',
    cat: 'resolutions',
    badge: 'DCI 2K vs. 1440p QHD',
    title: 'What Is 2K? Why 1440p (QHD) Is Not 2K',
    subtitle: 'Comparing true cinema 2K (2048×1080) against 2560×1440 Quad HD monitors',
    alt: 'Resolution comparison separating true DCI 2K (2048x1080) from 1440p QHD (2560x1440)',
    caption: 'True DCI 2K is 2048×1080 (close to 1080p), whereas 2560×1440 is officially Quad HD (QHD / 2.5K).',
    render: (t) => drawGridCompare(t, {
      leftTag: 'OFFICIAL DCI 2K (CINEMA STANDARD)',
      leftMain: '2048 × 1080 px',
      leftSub: '2.21 MP • 1.90:1 (1080p Class)',
      leftNote: 'Named "2K" for ~2,000 horizontal pixels',
      rightTag: '1440P QUAD HD (OFTEN MISCALLED 2K)',
      rightMain: '2560 × 1440 px',
      rightSub: '3.69 MP • 16:9 (Officially QHD / 2.5K)',
      rightNote: '67% more pixels than DCI 2K (4× 720p HD)',
    })
  },
  {
    slug: 'resize-image-without-losing-quality',
    cat: 'image-optimization',
    badge: 'Resampling & Interpolation',
    title: 'Image Resampling: Downscaling vs. Upscaling',
    subtitle: 'Comparing Bicubic, Lanczos-3, and Nearest-Neighbor interpolation algorithms',
    alt: 'Image resampling comparison showing clean Lanczos downscaling versus blurry bicubic upscaling',
    caption: 'Downscaling preserves sharpness with Lanczos resampling, while upscaling relies on interpolation.',
    render: (t) => drawGridCompare(t, {
      leftTag: 'UPSCALING (INVENTING PIXELS)',
      leftMain: '1× → 2× Blur Risk',
      leftSub: 'Bilinear/Bicubic guesses missing pixel data',
      leftNote: 'Use vector SVG or AI super-resolution when enlarging',
      rightTag: 'DOWNSCALING (LANCZOS-3 / BICUBIC)',
      rightMain: '4K → 1080p Crisp',
      rightSub: 'Averages dense pixels into sharp smaller grids',
      rightNote: 'Always export from highest-res master source',
    })
  },
  {
    slug: 'megapixels-to-print-size-chart',
    cat: 'printing',
    badge: '300 DPI Print Limits',
    title: 'Megapixels to Maximum 300 DPI Print Size',
    subtitle: 'Calculating exact physical print inches from 12 MP, 24 MP, and 45 MP cameras',
    alt: 'Chart mapping camera megapixels (12 MP, 24 MP, 45 MP) to maximum native 300 DPI print dimensions',
    caption: 'A 24 MP (6000×4000) photo prints natively up to 20×13.3 inches at 300 DPI without upscaling.',
    render: (t) => drawFrameCompare(t, [
      { w: 3, h: 2, ratioLabel: '12 MP', label: '4000 × 3000 px', sub: '13.3" × 10" @ 300 DPI', highlight: false },
      { w: 3, h: 2, ratioLabel: '24 MP', label: '6000 × 4000 px', sub: '20" × 13.3" @ 300 DPI', highlight: true },
      { w: 3, h: 2, ratioLabel: '45 MP', label: '8192 × 5464 px', sub: '27.3" × 18.2" @ 300 DPI', highlight: false },
    ])
  },
  {
    slug: 'viewing-distance-print-resolution',
    cat: 'printing',
    badge: 'Human Eye Acuity Math',
    title: 'Viewing Distance vs. Required Print DPI',
    subtitle: 'Why 8×10 prints need 300 DPI at 12 inches while billboards look sharp at 20 DPI',
    alt: 'Formula diagram showing required print DPI decreasing inversely with viewing distance',
    caption: 'Human visual acuity (~1 arcminute) means required DPI drops inversely as viewing distance increases.',
    render: (t) => drawFormulaDiagram(t, {
      wLabel: 'Viewing Distance (D)',
      hLabel: 'DPI',
      centerRatio: '3438 ÷ D',
      centerEq: 'Minimum Sharp Print DPI',
      bottomNote: '12 in → ~286 DPI  |  36 in → ~95 DPI  |  15 ft (180 in) → ~19 DPI',
      steps: [
        { step: 'HANDHELD PHOTO (12 INCHES)', expr: '3438 ÷ 12" = 287 DPI (Use 300 DPI)' },
        { step: 'WALL POSTER (3 FEET / 36 IN)', expr: '3438 ÷ 36" = 95 DPI (Use 100–150 DPI)' },
        { step: 'BILLBOARD (20 FEET / 240 IN)', expr: '3438 ÷ 240" = 14.3 DPI (Use 15–30 DPI)' },
      ]
    })
  },
];

const imageMap = {};

for (const g of GUIDES) {
  const theme = THEMES[g.cat] || THEMES['aspect-ratios'];
  const svg = wrapSvg(theme, g.badge, g.title, g.subtitle, g.render(theme));
  const outPath = path.join(outDir, `${g.slug}.svg`);
  fs.writeFileSync(outPath, svg, 'utf8');
  imageMap[g.slug] = {
    src: `/images/guides/${g.slug}.svg`,
    alt: g.alt,
    caption: g.caption,
  };
}

const tsContent = `/**
 * Unique bespoke SVG diagram metadata for every guide article.
 * Generated to ensure every guide has distinct visual differentiation,
 * descriptive alt text, and zero-CLS explicit dimensions (1200x630).
 */

export interface GuideImageMeta {
  src: string;
  alt: string;
  caption: string;
}

export const GUIDE_IMAGES: Record<string, GuideImageMeta> = ${JSON.stringify(imageMap, null, 2)};
`;

fs.writeFileSync(path.join(process.cwd(), 'src/data/guideImages.ts'), tsContent, 'utf8');
console.log(`Generated ${GUIDES.length} unique SVG diagrams in public/images/guides/ and src/data/guideImages.ts`);
