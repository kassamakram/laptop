
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,

  async redirects() {
    return [
      {
        source: '/government-benefits/',
        destination: '/programs/',
        permanent: true,
      },
      {
        source: '/browse-benefits/',
        destination: '/state/',
        permanent: true,
      },
      {
        source: '/find-government-benefits/',
        destination: '/programs/',
        permanent: true,
      },
      {
        source: '/terms-and-conditions/',
        destination: '/term-and-condition/',
        permanent: true,
      },
      {
        source: '/contact-us/',
        destination: '/contact/',
        permanent: true,
      },
      {
        source: '/apply-for-benefits/',
        destination: '/how-to-apply/',
        permanent: true,
      },
      {
        source: '/documents-required-for-benefits/',
        destination: '/documents/',
        permanent: true,
      },
      {
        source: '/benefits-by-state/',
        destination: '/state/',
        permanent: true,
      },
      {
        source: '/guides/',
        destination: '/how-to-apply/',
        permanent: true,
      },
      {
        source: '/ipad-assistance/',
        destination: '/programs/',
        permanent: true,
      },
      {
        source: '/editorial-policy/',
        destination: '/about/',
        permanent: true,
      },
      {
        source: '/benefits/',
        destination: '/programs/',
        permanent: true,
      },
      {
        source: '/calculators/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.freebenefitsinsider.com',
          },
        ],
        destination: 'https://freebenefitsinsider.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
