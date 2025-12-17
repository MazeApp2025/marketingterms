import { marketingTerms } from '@/lib/marketing-data';
import type { MetadataRoute } from 'next';

const URL = process.env.CANONICAL_BASE_URL || 'https://' + process.env.VERCEL_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const terms = marketingTerms.map((term) => ({
    url: `${URL}/term/${term.id}`,
    lastModified: new Date().toISOString(),
  }));

  const categories = [
    ...new Set(marketingTerms.map((term) => term.category)),
  ].map((category) => ({
    url: `${URL}/category/${category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`,
    lastModified: new Date().toISOString(),
  }));

  const routes = ['', '/about', '/privacy-policy', '/disclaimer', '/terms-and-conditions'].map((route) => ({
    url: `${URL}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return [...routes, ...terms, ...categories];
}
