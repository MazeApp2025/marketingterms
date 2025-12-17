import type { MetadataRoute } from 'next';

const URL = process.env.CANONICAL_BASE_URL || 'https://' + process.env.VERCEL_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${URL}/sitemap.xml`,
  };
}
