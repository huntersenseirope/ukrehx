// free signals: https://194-242-56-10.sslip.io/m/gh
import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';

// Indexable pages only. `/` is not listed, because it redirects to the dashboard.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/dashboard', '/staking', '/trade'].map((path) => ({ url: `${env.siteUrl}${path}` }));
}
