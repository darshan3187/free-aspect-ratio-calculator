'use client';

import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function PpiMiniCalc() {
  const [w, setW] = useState('2560');
  const [h, setH] = useState('1440');
  const [diag, setDiag] = useState('27');

  const nw = Math.max(1, parseFloat(w) || 0);
  const nh = Math.max(1, parseFloat(h) || 0);
  const nd = Math.max(0.1, parseFloat(diag) || 1);
  const diagPx = Math.sqrt(nw * nw + nh * nh);
  const ppi = diagPx / nd;
  const dotPitch = 25.4 / ppi;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Width (px)</span>
          <input type="number" value={w} onChange={(e) => setW(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Height (px)</span>
          <input type="number" value={h} onChange={(e) => setH(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Diagonal (in)</span>
          <input type="number" step="0.1" value={diag} onChange={(e) => setDiag(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-mono">
        <span>Pixel Density: <strong className="text-blue-600 text-sm">{ppi.toFixed(1)} PPI</strong></span>
        <span>Dot Pitch: <strong className="text-slate-900">{dotPitch.toFixed(3)} mm</strong></span>
        <span>300 DPI Print: <strong className="text-slate-900">{(nw / 300).toFixed(1)}&quot; × {(nh / 300).toFixed(1)}&quot;</strong></span>
      </div>
    </div>
  );
}

function LetterboxMiniCalc() {
  const [cw, setCw] = useState('1920');
  const [ch, setCh] = useState('1080');
  const [targetRatio, setTargetRatio] = useState('2.39');

  const ncw = Math.max(1, parseFloat(cw) || 1920);
  const nch = Math.max(1, parseFloat(ch) || 1080);
  const tr = Math.max(0.1, parseFloat(targetRatio) || 2.39);
  const containerRatio = ncw / nch;

  let mode = 'Exact Fit (No Bars)';
  let barEach = 0;
  let activeW = ncw;
  let activeH = nch;

  if (tr > containerRatio + 0.005) {
    mode = 'Letterbox (Top & Bottom Bars)';
    activeH = Math.round(ncw / tr);
    barEach = Math.round((nch - activeH) / 2);
  } else if (tr < containerRatio - 0.005) {
    mode = 'Pillarbox (Left & Right Bars)';
    activeW = Math.round(nch * tr);
    barEach = Math.round((ncw - activeW) / 2);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Screen W (px)</span>
          <input type="number" value={cw} onChange={(e) => setCw(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Screen H (px)</span>
          <input type="number" value={ch} onChange={(e) => setCh(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Content Ratio</span>
          <input type="number" step="0.01" value={targetRatio} onChange={(e) => setTargetRatio(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-mono">
        <span><strong className="text-blue-600">{mode}</strong></span>
        <span>Active Picture: <strong className="text-slate-900">{activeW} × {activeH} px</strong></span>
        <span>Each Bar: <strong className="text-slate-900">{barEach} px</strong></span>
      </div>
    </div>
  );
}

function PrintDpiMiniCalc() {
  const [pw, setPw] = useState('6000');
  const [ph, setPh] = useState('4000');
  const [distanceIn, setDistanceIn] = useState('24');

  const nw = Math.max(1, parseFloat(pw) || 1);
  const nh = Math.max(1, parseFloat(ph) || 1);
  const dist = Math.max(1, parseFloat(distanceIn) || 12);
  const mp = (nw * nh) / 1_000_000;
  const minDpi = Math.round(3438 / dist);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Image W (px)</span>
          <input type="number" value={pw} onChange={(e) => setPw(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Image H (px)</span>
          <input type="number" value={ph} onChange={(e) => setPh(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">View Dist. (in)</span>
          <input type="number" value={distanceIn} onChange={(e) => setDistanceIn(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-mono">
        <span>Megapixels: <strong className="text-slate-900">{mp.toFixed(1)} MP</strong></span>
        <span>@ 300 DPI: <strong className="text-blue-600">{(nw / 300).toFixed(1)}&quot; × {(nh / 300).toFixed(1)}&quot;</strong></span>
        <span>Min Sharp DPI ({dist}&quot;): <strong className="text-slate-900">{minDpi} DPI</strong></span>
      </div>
    </div>
  );
}

function GcdMiniCalc() {
  const [w, setW] = useState('1920');
  const [h, setH] = useState('1080');

  const nw = Math.max(1, Math.round(parseFloat(w) || 1));
  const nh = Math.max(1, Math.round(parseFloat(h) || 1));
  const d = gcd(nw, nh);
  const rw = nw / d;
  const rh = nh / d;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Width</span>
          <input type="number" value={w} onChange={(e) => setW(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Height</span>
          <input type="number" value={h} onChange={(e) => setH(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-mono">
        <span>Simplified Ratio: <strong className="text-blue-600 text-sm">{rw}:{rh}</strong></span>
        <span>GCD: <strong className="text-slate-900">{d}</strong></span>
        <span>Decimal: <strong className="text-slate-900">{(nw / nh).toFixed(3)}:1</strong></span>
      </div>
    </div>
  );
}

function AnamorphicMiniCalc() {
  const [sensorRatio, setSensorRatio] = useState('1.333');
  const [squeeze, setSqueeze] = useState('1.8');

  const sr = Math.max(0.5, parseFloat(sensorRatio) || 1.333);
  const sq = Math.max(1, parseFloat(squeeze) || 1.8);
  const out = sr * sq;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Sensor Ratio</span>
          <select value={sensorRatio} onChange={(e) => setSensorRatio(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold">
            <option value="1.333">4:3 (1.33:1)</option>
            <option value="1.5">3:2 Open Gate (1.50:1)</option>
            <option value="1.778">16:9 (1.78:1)</option>
          </select>
        </label>
        <label className="block space-y-1 text-xs text-slate-600">
          <span className="font-medium">Lens Squeeze</span>
          <select value={squeeze} onChange={(e) => setSqueeze(e.target.value)} className="w-full studio-input px-3 py-2 text-sm font-semibold">
            <option value="1.33">1.33×</option>
            <option value="1.5">1.50×</option>
            <option value="1.8">1.80×</option>
            <option value="2.0">2.00×</option>
          </select>
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-mono">
        <span>Desqueezed Ratio: <strong className="text-blue-600 text-sm">{out.toFixed(2)}:1</strong></span>
        <span>Closest Cinema Std: <strong className="text-slate-900">{out >= 2.2 ? '2.39:1 Scope' : out >= 1.8 ? '1.85:1 Flat' : '16:9 HD'}</strong></span>
      </div>
    </div>
  );
}

const GUIDE_CALC_MAP = {
  'ppi-and-dpi-explained': { title: 'Interactive PPI & Print Size Calculator', Component: PpiMiniCalc },
  'letterboxing-and-pillarboxing': { title: 'Interactive Letterbox & Pillarbox Calculator', Component: LetterboxMiniCalc },
  'megapixels-to-print-size-chart': { title: 'Interactive Megapixels to Print Calculator', Component: PrintDpiMiniCalc },
  'viewing-distance-print-resolution': { title: 'Interactive Viewing Distance & Minimum DPI Calculator', Component: PrintDpiMiniCalc },
  'how-to-calculate-aspect-ratio': { title: 'Interactive GCD Aspect Ratio Simplifier', Component: GcdMiniCalc },
  'anamorphic-lens-aspect-ratio': { title: 'Interactive Anamorphic Desqueeze Calculator', Component: AnamorphicMiniCalc },
};

export default function GuideInlineCalculator({ slug }) {
  const entry = GUIDE_CALC_MAP[slug];
  if (!entry) return null;
  const { title, Component } = entry;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
          <Calculator className="w-4 h-4" />
        </span>
        <h2 className="text-sm sm:text-base font-bold text-slate-900">{title}</h2>
      </div>
      <Component />
    </section>
  );
}
