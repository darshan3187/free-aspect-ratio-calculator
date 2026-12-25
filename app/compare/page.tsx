import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { COMPARISONS_DATA } from '@/data/comparisons';
import { COMPARE_IMAGES } from '@/data/compareImages';
import { RATIOS_DATA } from '@/data/ratios';
import CalculatorHeader from '@/components/CalculatorHeader';
import FooterSection from '@/components/FooterSection';
import { SITE_URL } from '@/utils/constants';

export const metadata: Metadata = {
  title: 'Aspect Ratio Comparisons & Screen Resolution Matrix',
  description: 'Side-by-side visual aspect ratio & resolution comparisons (16:9 vs 4:3, 16:9 vs 21:9, 1080p vs 1440p, 1440p vs 4K, and Instagram post formats).',
  alternates: {
    canonical: `${SITE_URL}/compare`,
  },
};

export default function CompareHubPage() {
  const comparisonsList = Object.values(COMPARISONS_DATA);
  const ratiosList = Object.values(RATIOS_DATA);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Compare',
        item: `${SITE_URL}/compare`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <CalculatorHeader />

        {/* Header Banner */}
        <header className="border-b border-slate-200 bg-white py-12 px-4 sm:px-6 lg:px-8 rounded-2xl mb-8">
          <div className="max-w-4xl mx-auto text-center space-y-3">
            <nav className="text-xs font-mono text-slate-600 mb-2 flex items-center justify-center gap-2">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-slate-800">Comparisons Hub</span>
            </nav>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
              Aspect Ratio &amp; Resolution Comparisons
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Detailed side-by-side visual breakdowns, specification matrices, pros/cons, and industry recommendations to help you select the ideal aspect ratio or screen resolution.
            </p>
          </div>
        </header>

        {/* Featured Side-by-Side Comparisons Grid */}
        <section aria-labelledby="featured-comparisons" className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 id="featured-comparisons" className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
                Featured Side-by-Side Comparisons
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-sans">
                In-depth head-to-head analysis comparing display canvas, field of view, and resolution requirements.
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded bg-slate-100 text-slate-600 border border-slate-300 hidden sm:inline-block">
              {comparisonsList.length} Comparisons
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comparisonsList.map((comp) => {
              const img = COMPARE_IMAGES[comp.slug];
              return (
                <article
                  key={comp.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  {img && (
                    <Link href={`/compare/${comp.slug}`} prefetch={false} className="block aspect-[1200/630] bg-slate-950 overflow-hidden border-b border-slate-200">
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={1200}
                        height={630}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </Link>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <span className="inline-block text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                        {comp.itemAName} vs {comp.itemBName}
                      </span>

                      <h3 className="font-bold text-slate-900 text-base sm:text-lg group-hover:text-blue-600 transition-colors leading-snug">
                        {comp.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {comp.overview}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-500">
                        Specs Matrix
                      </span>
                      <Link
                        href={`/compare/${comp.slug}`}
                        prefetch={false}
                        className="text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        View Comparison →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Master Comparison Reference Table */}
        <section aria-labelledby="matrix-heading" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12 space-y-6">
          <div className="space-y-1">
            <h2 id="matrix-heading" className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              Master Aspect Ratio Comparison Matrix
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-sans">
              Quick-reference benchmark of universal aspect ratios, mathematical multipliers, primary use cases, and dedicated calculators.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 font-mono text-slate-500 uppercase bg-white">
                  <th className="py-3 px-4">Aspect Ratio</th>
                  <th className="py-3 px-4">Decimal Value</th>
                  <th className="py-3 px-4">Orientation</th>
                  <th className="py-3 px-4">Standard Resolution</th>
                  <th className="py-3 px-4">Primary Application</th>
                  <th className="py-3 px-4 text-right">Calculator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-sans text-slate-600">
                {ratiosList.map((r) => (
                  <tr key={r.slug} className="hover:bg-slate-200/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900 font-mono">{r.name}</td>
                    <td className="py-3 px-4 font-mono text-blue-600">{r.decimalValue.toFixed(3)}:1</td>
                    <td className="py-3 px-4">
                      {r.ratioWidth > r.ratioHeight ? 'Landscape' : r.ratioWidth < r.ratioHeight ? 'Portrait' : 'Square'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500">
                      {r.commonResolutions[0] ? `${r.commonResolutions[0].width}x${r.commonResolutions[0].height}` : 'Custom'}
                    </td>
                    <td className="py-3 px-4 text-slate-500 max-w-xs truncate">{r.tagline}</td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/${r.slug}`}
                        prefetch={false}
                        className="text-blue-600 hover:text-slate-900 font-mono font-semibold transition-colors inline-flex items-center gap-1"
                      >
                        Calculate →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Technical Guide: How to Choose the Right Aspect Ratio */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
            How to Choose Between Display Aspect Ratios
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">1. Viewer Device Context</h3>
              <p className="text-slate-500 text-xs">
                Target audiences viewing content on smartphones held in one hand interact primarily with vertical (9:16) and portrait (4:5) frames. Desktop workstations and televisions require 16:9 widescreen or 21:9 ultrawide canvas.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">2. Productivity & Vertical FOV</h3>
              <p className="text-slate-500 text-xs">
                For coding, text document editing, and spreadsheet workflows, 16:10 and 4:3 ratios provide superior vertical viewing height, reducing the need for continuous downward scrolling compared to standard 16:9 monitors.
              </p>
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm">3. Letterbox Minimization</h3>
              <p className="text-slate-500 text-xs">
                Displaying non-native aspect ratios forces either black pillarbox/letterbox padding or destructive cropping. Always match your export container proportion to the destination screen standard whenever possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contextual Links to Technical Guides */}
        <section aria-labelledby="compare-guides-heading" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 id="compare-guides-heading" className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">
              Deep-Dive Resolution &amp; Format Guides
            </h2>
            <Link href="/guides" className="text-xs font-mono font-semibold text-blue-600 hover:underline">
              Browse All 58 Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <Link href="/guides/1080p-vs-1440p-vs-4k" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              1080p vs 1440p vs 4K →
            </Link>
            <Link href="/guides/4k-vs-uhd-difference" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              4K vs UHD Explained →
            </Link>
            <Link href="/guides/what-is-2k-resolution" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              What Is 2K Resolution? →
            </Link>
            <Link href="/guides/common-screen-resolutions" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Screen Resolutions Chart →
            </Link>
            <Link href="/guides/ultrawide-monitor-resolutions" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Ultrawide 21:9 &amp; 32:9 →
            </Link>
            <Link href="/guides/cinematic-aspect-ratios" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Cinematic Aspect Ratios →
            </Link>
            <Link href="/guides/social-media-image-dimensions-cheat-sheet" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Social Media Cheat Sheet →
            </Link>
            <Link href="/guides/viewing-distance-print-resolution" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Viewing Distance vs DPI →
            </Link>
          </div>
        </section>

        <FooterSection />
      </div>
    </div>
  );
}
