'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, ArrowRight } from 'lucide-react';
import { ARTICLES_DATA } from '@/data/articles';
import { GUIDE_IMAGES } from '@/data/guideImages';

const CATEGORY_DESCRIPTIONS = {
  'Aspect Ratio Guides': 'Foundational geometry, GCD reduction formulas, and the relationship between proportional shapes and pixel dimensions.',
  'Screen Resolution Guides': 'Display standards, pixel densities (PPI), and resolution comparisons from 720p HD up to 8K UHD.',
  'Social Media Image Sizes': 'Current aspect ratios, safe zones, and recommended pixel dimensions for YouTube, Instagram, TikTok, X, LinkedIn, and Pinterest.',
  'Video Production': 'Cinematic aspect ratios (1.85:1, 2.39:1, IMAX), anamorphic desqueeze, Open Gate sensors, and matting fixes.',
  'Photography': 'Camera sensor formats (3:2, 4:3, medium format) and matching photo proportions to standard print frames.',
  'Graphic Design': 'Sizing rules for slide decks, IAB display ads, posters, book covers, and scalable SVG viewBox containers.',
  'UI/UX Design': 'Responsive web layouts, CSS aspect-ratio for zero CLS, card grids, and ultrawide container ergonomics.',
  'Printing & Publishing': 'ISO 216 paper ratios (1:√2), print bleed & crop marks, canvas gallery wraps, and billboard viewing distance.',
  'Image Optimization': 'Quality-preserving resampling, Next.js Image optimization, WebP/AVIF formats, and batch e-commerce sizing.',
  'Display Technology': 'Ultrawide 21:9 & 32:9 monitors, foldable screens, integer scaling, and multi-monitor alignment.',
};

const SHORT_TAB_LABELS = {
  'Aspect Ratio Guides': 'Basics',
  'Screen Resolution Guides': 'Resolutions',
  'Social Media Image Sizes': 'Social Media',
  'Video Production': 'Video',
  'Photography': 'Photography',
  'Graphic Design': 'Graphic Design',
  'UI/UX Design': 'UI/UX',
  'Printing & Publishing': 'Print',
  'Image Optimization': 'Optimization',
  'Display Technology': 'Displays',
};

function GuideCard({ article, layout = 'vertical', className = '' }) {
  const img = GUIDE_IMAGES[article.slug];

  if (layout === 'horizontal') {
    return (
      <Link
        href={`/guides/${article.slug}`}
        prefetch={false}
        className={`group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-12 ${className}`}
      >
        {img && (
          <div className="relative md:col-span-6 aspect-[1200/630] bg-slate-950 overflow-hidden border-b md:border-b-0 md:border-r border-slate-200">
            <img
              src={img.src}
              alt={img.alt}
              width={1200}
              height={630}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          </div>
        )}

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                Featured in {SHORT_TAB_LABELS[article.category] || article.category}
              </span>
              <span className="text-slate-500 font-mono">{article.readTimeMinutes} min read</span>
            </div>

            <h3 className="font-bold text-slate-900 text-xl sm:text-2xl leading-snug group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
              {article.metaDescription}
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors whitespace-nowrap">
            Read full guide
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/guides/${article.slug}`}
      prefetch={false}
      className={`group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all flex flex-col ${className}`}
    >
      {img && (
        <div className="relative aspect-[1200/630] bg-slate-950 overflow-hidden border-b border-slate-200">
          <img
            src={img.src}
            alt={img.alt}
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-medium text-blue-600 truncate">
              {SHORT_TAB_LABELS[article.category] || article.category}
            </span>
            <span className="text-slate-500 font-mono shrink-0">{article.readTimeMinutes} min</span>
          </div>

          <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
            {article.title}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {article.metaDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-mono">Guide</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors whitespace-nowrap">
            Read guide
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Picks a balanced bento grid layout for every category count (5, 6, 7, 8)
 * so there are never awkward empty trailing card slots on desktop.
 */
function renderBalancedCategoryGrid(articles) {
  const n = articles.length;

  // 5 items: 2 wide lead cards + 3 standard cards (100% full rows)
  if (n === 5) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {articles.map((article, idx) => (
          <GuideCard
            key={article.slug}
            article={article}
            className={idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
          />
        ))}
      </div>
    );
  }

  // 7 items: 1 horizontal hero card + 6 standard cards (3x2 grid, 100% full rows)
  if (n === 7) {
    return (
      <div className="space-y-5">
        <GuideCard article={articles[0]} layout="horizontal" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.slice(1).map((article) => (
            <GuideCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    );
  }

  // 8 items: 2 wide lead cards + 6 standard cards (3x2 grid, 100% full rows)
  if (n === 8) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {articles.map((article, idx) => (
          <GuideCard
            key={article.slug}
            article={article}
            className={idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
          />
        ))}
      </div>
    );
  }

  // Default (6 items, etc.): clean 3-column grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {articles.map((article) => (
        <GuideCard key={article.slug} article={article} />
      ))}
    </div>
  );
}

export default function GuidesSearchClient() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q) setQuery(q);
    }
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ARTICLES_DATA.filter((article) => (
      article.title.toLowerCase().includes(q) ||
      article.metaDescription.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q) ||
      article.primaryKeyword.toLowerCase().includes(q)
    ));
  }, [query]);

  const categoriesMap = useMemo(() => {
    const map = {};
    ARTICLES_DATA.forEach((article) => {
      if (!map[article.category]) {
        map[article.category] = [];
      }
      map[article.category].push(article);
    });
    return map;
  }, []);

  return (
    <div className="space-y-10">
      {/* Search Bar & Compact Category Filter Strip */}
      <div className="space-y-4">
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={(e) => e.preventDefault()}
            role="search"
            aria-label="Search Aspect Ratio Guides"
            className="flex items-center gap-2 bg-white border border-slate-200 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 rounded-full pl-4 pr-2 py-1.5 shadow-sm transition-all"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 58 guides (e.g. 16:9, Instagram, 4K, print, CSS)..."
              aria-label="Search technical guides and tutorials"
              className="w-full bg-transparent py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none font-sans"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {query && (
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600 px-2">
              <span>
                Found <strong>{filteredArticles ? filteredArticles.length : 0}</strong>{' '}
                {filteredArticles && filteredArticles.length === 1 ? 'guide' : 'guides'} for &ldquo;{query}&rdquo;
              </span>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-blue-600 font-medium hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Clean Single-Line Scrollable/Wrapped Category Tabs */}
        {!query && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              All ({ARTICLES_DATA.length})
            </button>
            {Object.entries(categoriesMap).map(([catName, items]) => (
              <button
                key={catName}
                type="button"
                onClick={() => setSelectedCategory(catName)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === catName
                    ? 'bg-blue-600 text-white border-blue-600 font-semibold shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {SHORT_TAB_LABELS[catName] || catName} ({items.length})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Active Search Results */}
      {filteredArticles !== null ? (
        <section aria-label="Search Results">
          {filteredArticles.length > 0 ? (
            renderBalancedCategoryGrid(filteredArticles)
          ) : (
            <div className="text-center py-14 px-4 rounded-2xl bg-white border border-slate-200 space-y-3">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">No Guides Found</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                No articles match &ldquo;{query}&rdquo;. Try <strong>16:9</strong>, <strong>Instagram</strong>, <strong>4K</strong>, or <strong>Printing</strong>.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors mt-2 inline-block"
              >
                Browse All 58 Guides
              </button>
            </div>
          )}
        </section>
      ) : (
        /* Pre-rendered Balanced Bento Directory of All 58 Visual Guide Cards */
        <div className="space-y-16">
          {Object.entries(categoriesMap)
            .filter(([categoryName]) => selectedCategory === 'All' || selectedCategory === categoryName)
            .map(([categoryName, articles]) => (
              <section
                key={categoryName}
                id={categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                className="space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      {categoryName}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl">
                      {CATEGORY_DESCRIPTIONS[categoryName] || 'Technical reference guides and aspect ratio calculations.'}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-slate-500 shrink-0">
                    {articles.length} {articles.length === 1 ? 'guide' : 'guides'}
                  </span>
                </div>

                {renderBalancedCategoryGrid(articles)}
              </section>
            ))}
        </div>
      )}
    </div>
  );
}
