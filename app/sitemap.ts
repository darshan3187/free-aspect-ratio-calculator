import type { MetadataRoute } from 'next';
import { RATIOS_DATA } from '@/data/ratios';
import { COMPARISONS_DATA } from '@/data/comparisons';
import { ARTICLES_DATA } from '@/data/articles';
import { SITE_URL } from '@/utils/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  // Accurate ISO timestamps reflecting real content, diagram, and UX updates.
  // Legal boilerplate (/privacy-policy, /terms-and-conditions) remains live,
  // indexable, and linked from the footer, while keeping the XML sitemap
  // focused on high-value calculators, comparisons, and technical guides.
  const hubUpdateDate = '2026-12-25T00:00:00.000Z';
  const toolsUpdateDate = '2026-12-20T00:00:00.000Z';
  const articlesUpdateDate = '2026-12-25T00:00:00.000Z';
  const aboutUpdateDate = '2026-11-20T00:00:00.000Z';

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: hubUpdateDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: hubUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: hubUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: aboutUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: aboutUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // Programmatic tool landing pages (12 core aspect-ratio calculators)
  const ratioPages: MetadataRoute.Sitemap = Object.keys(RATIOS_DATA).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: toolsUpdateDate,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // Programmatic comparison pages (6 ratio comparisons)
  const comparisonPages: MetadataRoute.Sitemap = Object.keys(COMPARISONS_DATA).map((slug) => ({
    url: `${baseUrl}/compare/${slug}`,
    lastModified: hubUpdateDate,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 58 Content Hub technical guides
  const articlePages: MetadataRoute.Sitemap = ARTICLES_DATA.map((article) => ({
    url: `${baseUrl}/guides/${article.slug}`,
    lastModified: articlesUpdateDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticPages, ...ratioPages, ...comparisonPages, ...articlePages];
}
