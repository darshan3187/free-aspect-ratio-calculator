import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { COMPARISONS_DATA } from '@/data/comparisons';
import { COMPARE_IMAGES } from '@/data/compareImages';
import { ComparisonTemplate } from '@/components/templates/ComparisonTemplate';
import { SITE_URL } from '@/utils/constants';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(COMPARISONS_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = COMPARISONS_DATA[slug];

  if (!data) {
    return {
      title: 'Comparison Not Found',
    };
  }

  return {
    title: data.meta.title,
    description: data.meta.description,
    keywords: data.meta.keywords,
    alternates: {
      canonical: `${SITE_URL}/compare/${slug}`,
    },
    openGraph: {
      title: data.meta.title,
      description: data.meta.description,
      type: 'article',
      url: `${SITE_URL}/compare/${slug}`,
      images: COMPARE_IMAGES[slug]
        ? [{ url: `${SITE_URL}${COMPARE_IMAGES[slug].og}`, width: 1200, height: 630, alt: COMPARE_IMAGES[slug].alt }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: data.meta.title,
      description: data.meta.description,
      images: COMPARE_IMAGES[slug] ? [`${SITE_URL}${COMPARE_IMAGES[slug].og}`] : undefined,
    },
  };
}


export default async function ComparisonPage({ params }: PageProps) {
  const { slug } = await params;
  const data = COMPARISONS_DATA[slug];

  if (!data) {
    notFound();
  }

  return <ComparisonTemplate data={data} />;
}
