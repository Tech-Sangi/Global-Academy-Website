import { pageCatalog } from '../data/pageCatalog';

const BASE_URL = 'https://globalacademy.edu.np';
const LAST_MODIFIED = new Date('2026-12-13');

export default function sitemap() {
  const staticRoutes = [
    { url: `${BASE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/admission`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE_URL}/hall-of-fame`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/news-and-updates`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/gallery`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact-us`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms-of-service`, lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const catalogRoutes = pageCatalog.map((page) => {
    let priority = 0.7;
    if (page.path === '/who-we-are') priority = 0.9;
    else if (page.path === '/academic-program') priority = 0.9;
    else if (page.path === '/staff/board-of-directors') priority = 0.75;
    else if (page.path.startsWith('/forms/')) priority = 0.5;

    return {
      url: `${BASE_URL}${page.path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority,
    };
  });

  return [...staticRoutes, ...catalogRoutes];
}
