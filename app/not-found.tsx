import React from "react";
import Link from "next/link";
import CalculatorHeader from "@/components/CalculatorHeader";
import FooterSection from "@/components/FooterSection";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-6">
      <CalculatorHeader />

      <div className="studio-card p-8 sm:p-12 text-center space-y-6 max-w-xl mx-auto my-8 sm:my-12">
        <div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold text-slate-900 bg-slate-100 border border-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            <span>404 NOT FOUND</span>
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-display-lg font-sans leading-tight">
            404: This page could not be found.
          </h1>
          <p className="text-xs sm:text-sm text-[#888888] font-sans max-w-md mx-auto leading-relaxed">
            The URL you requested does not exist, has been removed, or moved to a new route.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs font-sans transition-all active:scale-95 cursor-pointer shadow-md"
          >
            Return to Calculator Home
          </Link>
        </div>

        <div className="pt-6 border-t border-slate-200 space-y-3">
          <span className="text-[11px] font-mono text-[#888888] uppercase tracking-wider block">
            Popular Converters
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            <Link
              href="/16-9-aspect-ratio-calculator"
              prefetch={false}
              className="px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 transition-all"
            >
              16:9 Calculator
            </Link>
            <Link
              href="/4-5-aspect-ratio-calculator"
              prefetch={false}
              className="px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 transition-all"
            >
              4:5 Instagram Calculator
            </Link>
            <Link
              href="/guides"
              prefetch={false}
              className="px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 transition-all"
            >
              Knowledge Guides
            </Link>
            <Link
              href="/compare"
              prefetch={false}
              className="px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 transition-all"
            >
              Comparisons
            </Link>
          </div>
        </div>
      </div>


      <FooterSection />
    </div>
  );
}
