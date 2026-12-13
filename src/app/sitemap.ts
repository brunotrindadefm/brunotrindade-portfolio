import type { MetadataRoute } from 'next';
import { PORTFOLIO_LAST_UPDATED } from '@/content/portfolio';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: PORTFOLIO_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/llms.txt`,
      lastModified: PORTFOLIO_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/index.md`,
      lastModified: PORTFOLIO_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
