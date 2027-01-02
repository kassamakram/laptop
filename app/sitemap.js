export default function sitemap() {
  const baseUrl = 'https://freebenefitsinsider.com';
  const routes = [
    '/',
    '/about/',
    '/blog/',
    '/state/',
    '/contact/',
    '/disclaimer/',
    '/documents/',
    '/find-benefits-you-may-qualify/',
    '/programs/',
    '/how-to-apply/',
    '/privacy-policy/',
    '/scam/',
    '/snap-ebt-what-it-is/',
    '/medicaid-explained-eligibility-coverage/',
    '/what-is-hud-housing-programs-eligibility/',
    '/what-is-tanf-benefits-eligibility/',
    '/term-and-condition/',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }));
}
