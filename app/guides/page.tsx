import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { ARTICLES_DATA } from '@/data/articles';
import { GUIDE_IMAGES } from '@/data/guideImages';
import CalculatorHeader from '@/components/CalculatorHeader';
import FooterSection from '@/components/FooterSection';
import GuidesSearchClient from '@/components/GuidesSearchClient';
import { SITE_URL } from '@/utils/constants';
import { generateOrganizationSchema } from '@/utils/schema';

export const metadata: Metadata = {
  title: 'Aspect Ratio & Screen Resolution Technical Guides Hub',
  description: 'Browse our complete directory of 58 in-depth aspect ratio, display resolution, social media sizing, photography, video production, and UI design guides.',
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
};

const organizationSchema = generateOrganizationSchema();

const FEATURED_SLUGS = [
  'what-is-aspect-ratio',
  '1080p-vs-1440p-vs-4k',
  'social-media-image-dimensions-cheat-sheet',
  'golden-ratio-aspect-ratio',
];

const START_HERE_STEPS = [
  {
    step: '01',
    title: 'Understand Aspect Ratios',
    desc: 'Learn how W:H shape works, GCD math, and pixel scaling.',
    href: '/guides/what-is-aspect-ratio',
  },
  {
    step: '02',
    title: 'Pick the Right Resolution',
    desc: 'Compare 1080p, 1440p, 4K, social feeds, and print sizes.',
    href: '/guides/common-screen-resolutions',
  },
  {
    step: '03',
    title: 'Resize Without Distortion',
    desc: 'Lock proportions, crop cleanly, and prevent CSS layout shift.',
    href: '/guides/resizing-images-without-stretching',
  },
];

export default function GuidesHubPage() {
  const featuredArticles = FEATURED_SLUGS.map((slug) =>
    ARTICLES_DATA.find((a) => a.slug === slug)
  ).filter((a): a is NonNullable<typeof a> => Boolean(a));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Aspect Ratio & Screen Resolution Technical Guides Hub',
    url: `${SITE_URL}/guides`,
    description: 'Complete directory of 58 technical guides covering aspect ratio mathematics, screen resolutions, video production, photography framing, and responsive UI design.',
    hasPart: ARTICLES_DATA.map((article) => ({
      '@type': 'Article',
      headline: article.title,
      url: `${SITE_URL}/guides/${article.slug}`,
      description: article.metaDescription,
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <CalculatorHeader />

        {/* Editorial Header */}
        <header className="py-8 sm:py-12 mb-6 text-center space-y-4">
          <nav className="text-xs font-mono text-slate-500 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-800">Guides</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans max-w-3xl mx-auto leading-tight">
            Aspect Ratio &amp; Resolution Guides
          </h1>
          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Visual, math-backed tutorials on screen resolutions, social media sizing, cinema framing, print standards, and responsive CSS layouts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600 pt-1">
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 font-medium">{ARTICLES_DATA.length} Illustrated Guides</span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 font-medium">10 Categories</span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 font-medium">Updated Dec 2026</span>
          </div>
        </header>

        {/* 3-Step Start Here Strip */}
        <section aria-label="Beginner learning path" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {START_HERE_STEPS.map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-5 flex items-start gap-4 transition-all hover:shadow-sm"
            >
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 shrink-0">
                {item.step}
              </span>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                  {item.title}
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </section>

        {/* Featured Visual Guides */}
        {featuredArticles.length > 0 && (
          <section aria-labelledby="featured-guides-heading" className="mb-14">
            <div className="flex items-center justify-between mb-5">
              <h2 id="featured-guides-heading" className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Featured Guides
              </h2>
              <span className="text-xs font-mono text-slate-500">Most Popular</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredArticles.map((article) => {
                const img = GUIDE_IMAGES[article.slug];
                return (
                  <Link
                    key={article.slug}
                    href={`/guides/${article.slug}`}
                    className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all flex flex-col"
                  >
                    {img && (
                      <div className="relative aspect-[1200/630] bg-slate-950 overflow-hidden border-b border-slate-200">
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={1200}
                          height={630}
                          loading="eager"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-blue-600">{article.category}</span>
                          <span className="font-mono text-slate-500">{article.readTimeMinutes} min read</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {article.metaDescription}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 group-hover:text-blue-600 pt-1">
                        Read full guide
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Search & Categorized Visual Directory (all 58 links in static HTML) */}
        <GuidesSearchClient />

        {/* Cross-Link Strip to Comparisons & Golden Ratio Calculator */}
        <section aria-labelledby="compare-strip-heading" className="mt-14">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 id="compare-strip-heading" className="text-lg sm:text-xl font-bold text-slate-900">
                Side-by-Side Format Comparisons
              </h2>
              <Link href="/compare" className="text-xs font-mono font-semibold text-blue-600 hover:underline">
                Open Comparisons Hub →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <Link href="/compare/16-9-vs-4-3" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                16:9 vs 4:3 Aspect Ratio →
              </Link>
              <Link href="/compare/instagram-post-vs-reel" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                Instagram Post vs Reel →
              </Link>
              <Link href="/compare/portrait-vs-landscape" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                Portrait vs Landscape →
              </Link>
              <Link href="/golden-ratio-aspect-ratio-calculator" className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-slate-900 font-medium transition-colors">
                Golden Ratio (1.618:1) Tool →
              </Link>
            </div>
          </div>
        </section>

        <FooterSection />
      </div>
    </div>
  );
}
