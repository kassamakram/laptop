export default function sitemap() {
  const baseUrl = 'https://freebenefitsinsider.com';
  const routes = [
    '/',
    '/about/',
    '/blog/',
    '/browse-benefits/',
    '/contact/',
    '/disclaimer/',
    '/documents/',
    '/find-benefits-you-may-qualify/',
    '/find-government-benefits/',
    '/how-to-apply/',
    '/privacy-policy/',
    '/scam/',
    '/snap-ebt-what-it-is-who-qualifies-and-how-to-use-it/',
    '/term-and-condition/',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }));
}
