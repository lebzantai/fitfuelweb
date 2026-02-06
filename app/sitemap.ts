import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://fitfuel.co.za';
  const routes = [
    '',
    '/forge',
    '/threads',
    '/games',
    '/results',
    '/pricing',
    '/about',
    '/contact',
    '/policies',
    '/faq',
    '/apply',
    '/programs',
    '/sponsors'
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
