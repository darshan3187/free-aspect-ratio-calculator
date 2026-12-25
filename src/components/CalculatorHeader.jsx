'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShieldCheck, X, CheckCircle2, Shield } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Calculator', match: (p) => p === '/' || p.endsWith('-aspect-ratio-calculator') },
  { href: '/guides', label: 'Guides', match: (p) => p.startsWith('/guides') },
  { href: '/compare', label: 'Compare', match: (p) => p.startsWith('/compare') },
  { href: '/about-us', label: 'About', match: (p) => p === '/about-us' },
  { href: '/contact-us', label: 'Contact', match: (p) => p === '/contact-us' },
];

const QUICK_TOOLS = [
  { href: '/16-9-aspect-ratio-calculator', label: '16:9' },
  { href: '/4-3-aspect-ratio-calculator', label: '4:3' },
  { href: '/21-9-aspect-ratio-calculator', label: '21:9' },
  { href: '/1-1-aspect-ratio-calculator', label: '1:1' },
  { href: '/9-16-aspect-ratio-calculator', label: '9:16' },
  { href: '/3-2-aspect-ratio-calculator', label: '3:2' },
  { href: '/5-4-aspect-ratio-calculator', label: '5:4' },
  { href: '/4-5-aspect-ratio-calculator', label: '4:5' },
  { href: '/16-10-aspect-ratio-calculator', label: '16:10' },
  { href: '/2-39-1-aspect-ratio-calculator', label: '2.39:1' },
  { href: '/32-9-aspect-ratio-calculator', label: '32:9' },
  { href: '/golden-ratio-aspect-ratio-calculator', label: 'Golden' },
];

export default function CalculatorHeader({ showGuide = false, onToggleGuide = null }) {
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const pathname = usePathname() || '/';

  return (
    <header className="pt-3 sm:pt-5 pb-4 mb-5 sm:mb-6 border-b border-slate-200">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4">
        {/* Brand & Title */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-slate-50 shadow-sm group-hover:border-blue-500/50 transition-colors">
            <Image src="/logo.webp" alt="Aspect Ratio Calculator Logo" width={36} height={36} className="w-full h-full object-cover" unoptimized loading="eager" />
          </div>
          <div>
            <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 font-sans leading-tight block group-hover:text-blue-600 transition-colors">
              Aspect Ratio Calculator
            </span>
            <p className="text-xs text-slate-500 font-sans">
              Instant proportion &amp; pixel resizer
            </p>
          </div>
        </Link>

        {/* Clean Single-Row Navigation */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          <nav aria-label="Main Website Navigation" className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-full border border-slate-200">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? 'bg-slate-900 text-white font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowSecurityModal(true)}
              title="100% Client-Side Private"
              aria-label="Client-Side Privacy Guarantee details"
              className="px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Private</span>
            </button>

            {onToggleGuide && (
              <button
                onClick={onToggleGuide}
                aria-label={showGuide ? 'Hide quick start tutorial' : 'Show quick start tutorial'}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  showGuide
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-white text-slate-800 hover:text-slate-900 hover:bg-slate-100 border-slate-200'
                }`}
              >
                {showGuide ? 'Hide Help' : 'Help'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Clean Quick-Access Popular Ratio Bar */}
      <nav aria-label="Core Aspect Ratio Calculators" className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap mr-1">Popular Ratios:</span>
        {QUICK_TOOLS.map((tool) => {
          const isToolActive = pathname === tool.href;
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className={`px-2.5 py-1 rounded-lg border transition-colors whitespace-nowrap font-mono ${
                isToolActive
                  ? 'bg-blue-600/20 text-blue-700 border-blue-500/50 font-semibold'
                  : 'bg-slate-100 hover:bg-slate-200/70 text-slate-600 hover:text-slate-900 border-slate-200'
              }`}
            >
              {tool.label}
            </Link>
          );
        })}
      </nav>

      {/* Security & Privacy Audit Modal */}
      {showSecurityModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="studio-card max-w-md w-full p-5 sm:p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowSecurityModal(false)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-slate-800 mb-4">
              <Shield className="w-5 h-5 flex-shrink-0" />
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">Client-Side Privacy Guarantee</h2>
                <span className="text-[10px] sm:text-[11px] text-slate-500 font-mono">Zero server data upload</span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed font-sans">
              <p>
                Our <strong>Aspect Ratio Calculator</strong> operates 100% inside your local browser sandbox.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Zero Server Uploads</strong>: Your images and pixel data are processed using HTML5 canvas without backend storage.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>No Tracking Cookies</strong>: No analytical tracking or personal identify logs are collected.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Instant Processing</strong>: Calculations run in real-time on your graphics unit.</span>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => setShowSecurityModal(false)}
                  className="w-full py-2 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all cursor-pointer font-sans text-xs"
                >
                  Understood & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
