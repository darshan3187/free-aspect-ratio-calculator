'use client';

import React, { useEffect, useState } from 'react';

const RATIOS = ['1:1', '4:3', '16:9'];
const BOT_UA_RE = /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baiduspider|duckduckbot|lighthouse|headless|prerender|pagespeed/i;

export default function LogoPreloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [ratioIndex, setRatioIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Never block search crawlers, automated audits, or reduced-motion users
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBot = BOT_UA_RE.test(navigator.userAgent || '');
    // Show studio preloader only on the main dashboard (/), keeping inner SEO landing pages instant (0ms LCP)
    const isDashboard = window.location.pathname === '/';

    if (prefersReduced || isBot || !isDashboard) {
      return;
    }

    setVisible(true);

    // Lock body scroll while preloader is active, then unlock to reveal dashboard
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setRatioIndex(1), 650);
    const t2 = setTimeout(() => setRatioIndex(2), 1300);
    const tExit = setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = prevOverflow;
    }, 2200);
    const tDone = setTimeout(() => setVisible(false), 2900);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(tExit);
      clearTimeout(tDone);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-slate-50 transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Subtle architectural drafting grid */}
      <div className="absolute inset-0 studio-grid-pattern opacity-80 pointer-events-none" />

      {/* Center Emblem & Morphing Aspect Ratio Frame */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center justify-center w-48 h-32 mb-7">
          {/* Morphing Geometric Frame */}
          <div
            className={`relative border-2 border-slate-900 rounded-xl bg-white shadow-md flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ratioIndex === 0
                ? 'w-20 h-20'
                : ratioIndex === 1
                ? 'w-32 h-24'
                : 'w-44 h-[99px]'
            }`}
          >
            {/* Corner registration marks */}
            <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-blue-600 rounded-tl-sm" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-blue-600 rounded-tr-sm" />
            <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-blue-600 rounded-bl-sm" />
            <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-blue-600 rounded-br-sm" />

            {/* Precision SVG Diagonal & Ratio Emblem */}
            <svg
              viewBox="0 0 120 68"
              className="w-4/5 h-4/5 overflow-visible"
              fill="none"
            >
              <line
                x1="6"
                y1="62"
                x2="114"
                y2="6"
                stroke="#2563eb"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="animate-[strokeDraw_1.1s_cubic-bezier(0.16,1,0.3,1)_0.15s_both]"
                style={{ strokeDasharray: 140, strokeDashoffset: 140 }}
              />
              <circle
                cx="60"
                cy="34"
                r="4.5"
                fill="#0f172a"
                className="animate-[scalePop_0.5s_cubic-bezier(0.16,1,0.3,1)_0.4s_both]"
              />
            </svg>

            {/* Live Ratio Tag */}
            <span className="absolute -bottom-7 font-mono text-xs font-bold tracking-widest text-blue-600">
              {RATIOS[ratioIndex]}
            </span>
          </div>
        </div>

        {/* Masked Kinetic Brand Lockup */}
        <div className="overflow-hidden mt-3">
          <div className="animate-[maskSlideUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] text-center">
            <span className="block text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
              Aspect Ratio Calculator
            </span>
          </div>
        </div>

        <div className="overflow-hidden mt-2">
          <div className="animate-[maskSlideUp_0.7s_cubic-bezier(0.16,1,0.3,1)_0.5s_both] text-center">
            <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500">
              A Digital Experience by ZWP
            </span>
          </div>
        </div>

        {/* Smooth Progress Line */}
        <div className="mt-7 w-40 h-[2.5px] bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-slate-900 rounded-full animate-[preloaderBar_2.1s_cubic-bezier(0.16,1,0.3,1)_forwards]" />
        </div>
      </div>
    </div>
  );
}
