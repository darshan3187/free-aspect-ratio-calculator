import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, Clock, CheckCircle2 } from 'lucide-react';
import { ARTICLES_DATA } from '@/data/articles';
import { DETAILED_GUIDES } from '@/data/guideContent';
import { GUIDE_IMAGES } from '@/data/guideImages';
import CalculatorHeader from '@/components/CalculatorHeader';
import FooterSection from '@/components/FooterSection';
import {
  ReadingProgressBar,
  CopySnippetButton,
  ZoomableGuideFigure,
} from '@/components/GuideReadingEnhancements';
import GuideInlineCalculator from '@/components/GuideInlineCalculator';
import { generateArticleSchema, generateFAQSchema, generateBreadcrumbSchema } from '@/utils/schema';
import { SITE_URL } from '@/utils/constants';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES_DATA.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: [article.primaryKeyword, ...article.secondaryKeywords],
    alternates: {
      canonical: `${SITE_URL}/guides/${slug}`,
    },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      type: 'article',
      url: `${SITE_URL}/guides/${slug}`,
      images: [
        {
          url: `${SITE_URL}/images/guides/og/${slug}.png`,
          width: 1200,
          height: 630,
          alt: GUIDE_IMAGES[slug]?.alt || article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [`${SITE_URL}/images/guides/og/${slug}.png`],
    },
  };
}

function formatLinkAnchor(href: string): string {
  if (href.startsWith('/compare/')) {
    const slug = href.replace('/compare/', '');
    return `${slug.replace(/-/g, ' ').toUpperCase()} Comparison`;
  }
  if (href.startsWith('/guides/')) {
    const slug = href.replace('/guides/', '');
    const match = ARTICLES_DATA.find((a) => a.slug === slug);
    if (match) return match.title;
    return slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ') + ' Guide';
  }
  const toolSlug = href.replace('/', '');
  if (toolSlug.includes('aspect-ratio-calculator')) {
    const ratio = toolSlug.replace('-aspect-ratio-calculator', '').replace('-', ':');
    return `${ratio} Aspect Ratio Calculator`;
  }
  return href === '/' ? 'Main Aspect Ratio Calculator' : href;
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const customContent = DETAILED_GUIDES[slug];
  const guideImage = GUIDE_IMAGES[slug];

  const categorySiblings = ARTICLES_DATA
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 4);

  const primaryCalculator = article.internalLinks.find((l) => l.endsWith('-aspect-ratio-calculator')) || '/';

  const tocItems: Array<{ id: string; label: string }> = [
    { id: 'overview', label: 'Overview' },
    ...(customContent
      ? customContent.sections.map((s, i) => ({ id: `section-${i}`, label: s.heading }))
      : [{ id: 'formula', label: 'Calculation Formula' }]),
    { id: 'faq', label: 'FAQs' },
    { id: 'related', label: 'Related Resources' },
  ];

  const articleSchema = generateArticleSchema({
    title: article.title,
    description: article.metaDescription,
    url: `${SITE_URL}/guides/${article.slug}`,
    image: `${SITE_URL}/images/guides/og/${article.slug}.png`,
    datePublished: '2026-09-28T00:00:00.000Z',
    dateModified: '2026-12-25T00:00:00.000Z',
  });

  const faqSchema = generateFAQSchema(article.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: SITE_URL },
    { name: 'Guides', item: `${SITE_URL}/guides` },
    { name: article.title, item: `${SITE_URL}/guides/${article.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <ReadingProgressBar />

      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <CalculatorHeader />

        {/* Clean Editorial Article Header */}
        <header className="max-w-4xl pt-4 sm:pt-8 pb-6 sm:pb-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500 flex items-center gap-2 overflow-hidden">
            <Link href="/" className="hover:text-blue-600 transition-colors shrink-0">
              Home
            </Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-blue-600 transition-colors shrink-0">
              Guides
            </Link>
            <span>/</span>
            <span className="text-slate-700 truncate">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {article.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] font-sans">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {article.metaDescription}
          </p>

          {/* Editorial Byline */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-slate-500 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-mono text-[10px] font-bold flex items-center justify-center">
                Z
              </span>
              <span>
                By{' '}
                <Link href="/about-us" className="font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                  ZWP Editorial
                </Link>
              </span>
            </div>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span>
              Updated <time dateTime="2026-12-25" className="font-medium text-slate-700">Dec 25, 2026</time>
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5" />
              {article.readTimeMinutes} min read
            </span>
          </div>
        </header>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_250px] gap-8 lg:gap-10 items-start mt-2">
          {/* Main Reading Column */}
          <main className="space-y-8 min-w-0">
            {/* Zoomable Topic-Specific Technical Diagram */}
            {guideImage && (
              <ZoomableGuideFigure
                src={guideImage.src}
                alt={guideImage.alt}
                caption={guideImage.caption}
              />
            )}

            {/* Key Takeaways Callout */}
            <aside className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6 space-y-3 border-l-4 border-l-blue-600">
              <h2 className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
                Key Takeaways
              </h2>
              <ul className="space-y-2 text-sm text-slate-800 leading-relaxed">
                {customContent?.keyTakeaways ? (
                  customContent.keyTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>Aspect ratio determines proportional shape (W:H) regardless of pixel density or physical scale.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>Preserving native aspect ratio prevents warping, distortion, and unwanted black letterbox bars.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>Always verify target dimensions across desktop, tablet, and mobile viewports before exporting.</span>
                    </li>
                  </>
                )}
              </ul>
            </aside>

            {/* Interactive Inline Mini-Calculator (on math-heavy flagship guides) */}
            <GuideInlineCalculator slug={slug} />

            {/* Open Editorial Article Surface */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-10 text-slate-700 text-[15px] sm:text-base leading-[1.75]">
              {customContent ? (
                <>
                  <section id="overview" className="scroll-mt-24 space-y-4">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                      Overview
                    </h2>
                    {customContent.intro.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </section>

                  {customContent.sections.map((section, idx) => (
                    <section
                      key={idx}
                      id={`section-${idx}`}
                      className="scroll-mt-24 pt-8 border-t border-slate-200 space-y-4"
                    >
                      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, pi) => (
                        <p key={pi}>{p}</p>
                      ))}

                      {section.formula && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 border-l-4 border-l-slate-900 p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                              Formula
                            </span>
                            <CopySnippetButton text={section.formula} label="Copy" />
                          </div>
                          <div className="font-mono text-xs sm:text-[13px] text-slate-900 whitespace-pre-line leading-relaxed">
                            {section.formula}
                          </div>
                        </div>
                      )}

                      {section.table && (
                        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
                                {section.table.headers.map((h, hi) => (
                                  <th key={hi} className="px-4 py-3 whitespace-nowrap">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/80">
                              {section.table.rows.map((row, ri) => (
                                <tr key={ri} className="hover:bg-slate-50/80 transition-colors">
                                  {row.map((cell, ci) => (
                                    <td
                                      key={ci}
                                      className={`px-4 py-3 ${ci === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'}`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.codeSnippet && (
                        <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-950">
                          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                              Code Example
                            </span>
                            <CopySnippetButton text={section.codeSnippet} label="Copy" />
                          </div>
                          <pre className="p-4 font-mono text-xs text-slate-100 overflow-x-auto leading-relaxed">
                            <code>{section.codeSnippet}</code>
                          </pre>
                        </div>
                      )}
                    </section>
                  ))}
                </>
              ) : (
                <>
                  <section id="overview" className="scroll-mt-24 space-y-4">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Overview</h2>
                    <p>
                      {article.metaDescription} Understanding how to calculate and maintain correct proportions in {article.category.toLowerCase()} ensures your creative assets remain sharp, responsive, and free of letterbox bars or accidental cropping.
                    </p>
                  </section>

                  <section id="formula" className="scroll-mt-24 pt-8 border-t border-slate-200 space-y-4">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                      Calculation Formula
                    </h2>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 border-l-4 border-l-slate-900 p-4 font-mono text-xs text-slate-900 space-y-2">
                      <div><strong>Scaled Height:</strong> (Original Height × New Width) ÷ Original Width</div>
                      <div><strong>Scaled Width:</strong> (Original Width × New Height) ÷ Original Height</div>
                    </div>
                  </section>
                </>
              )}
            </article>

            {/* Interactive Tool Callout */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900">Try These Dimensions Live</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Enter any width and height in pixels or inches to preview proportions instantly.
                </p>
              </div>
              <Link
                href={primaryCalculator}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-all shrink-0 shadow-sm"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Open Calculator</span>
              </Link>
            </div>

            {/* FAQs */}
            <section id="faq" className="scroll-mt-24 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200">
                {article.faqs.map((faq, i) => (
                  <div key={i} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <h3 className="font-semibold text-slate-900 text-base">{faq.question}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Resources & Category Siblings */}
            <section id="related" className="scroll-mt-24 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">Related Calculators &amp; Guides</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {article.internalLinks.map((link) => (
                    <Link
                      key={link}
                      href={link}
                      className="text-xs sm:text-sm bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-400 transition-all flex items-center justify-between gap-2 font-medium"
                    >
                      <span className="truncate">{formatLinkAnchor(link)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              {categorySiblings.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900">
                      More in {article.category}
                    </h2>
                    <Link href="/guides" className="text-xs font-semibold text-blue-600 hover:underline">
                      All 58 guides →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {categorySiblings.map((sibling) => {
                      const sibImg = GUIDE_IMAGES[sibling.slug];
                      return (
                        <Link
                          key={sibling.slug}
                          href={`/guides/${sibling.slug}`}
                          className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl overflow-hidden transition-all flex flex-col"
                        >
                          {sibImg && (
                            <div className="aspect-[1200/630] bg-slate-950 overflow-hidden border-b border-slate-200">
                              <img
                                src={sibImg.src}
                                alt={sibImg.alt}
                                width={1200}
                                height={630}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            </div>
                          )}
                          <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                            <span className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                              {sibling.title}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500">
                              {sibling.readTimeMinutes} min read
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </main>

          {/* Sticky Editorial Table of Contents Sidebar */}
          <aside className="hidden lg:block sticky top-6 space-y-5">
            <nav aria-label="On this page" className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                On This Page
              </p>
              <ul className="space-y-2 text-xs">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-slate-600 hover:text-blue-600 transition-colors leading-snug line-clamp-2"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-300 uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" />
                <span>Free Tool</span>
              </div>
              <p className="text-sm font-bold leading-snug">
                Need exact pixel math right now?
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Lock proportions, preview framing, and copy CSS snippets client-side.
              </p>
              <Link
                href={primaryCalculator}
                className="inline-flex items-center justify-center w-full gap-1.5 py-2 rounded-full bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                Open Calculator
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        <FooterSection />
      </div>
    </div>
  );
}
