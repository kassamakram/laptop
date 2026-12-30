import WhatIsHudHousingProgramsEligibilityClient from './WhatIsHudHousingProgramsEligibilityClient';

export const metadata = {
  title: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
  description:
  'Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.',
  openGraph: {
  type: 'article',
  locale: 'en_US',
  url: 'https://freebenefitsinsider.com/what-is-hud-housing-programs-eligibility/',
  siteName: 'Free Benefits Insider',
  title: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
  description:
    'Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.',
  images: [
    {
      url: '/assets/what-is-hud-housing-programs-eligibility.webp',
      alt: 'HUD housing programs guide',
    },
  ],
  },
  twitter: {
  card: 'summary_large_image',
  title: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
  description:
    'Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.',
  images: ['/assets/what-is-hud-housing-programs-eligibility.webp'],
  },
  alternates: {
  canonical:
    'https://freebenefitsinsider.com/what-is-hud-housing-programs-eligibility/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
  {
    '@type': 'Question',
    name: 'Is there an age limit for applying for HUD housing?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Most HUD housing programs do not have a general age requirement. However, programs like Section 202 are specifically for seniors aged 62 and above.',
    },
  },
  {
    '@type': 'Question',
    name: 'How often do I need to report my income to HUD?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Most housing programs require tenants to report income changes and complete periodic income reviews. The exact schedule depends on the program.',
    },
  },
  {
    '@type': 'Question',
    name: 'Does HUD housing allow pets?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Pet rules depend on the property and housing program. Some properties allow pets with certain restrictions, while assistance animals are covered by separate fair housing protections.',
    },
  },
  {
    '@type': 'Question',
    name: 'What happens if my HUD housing application is rejected?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'You should receive information about the decision and your review or appeal rights. Contact the housing agency to understand the reason and next steps.',
    },
  },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
  {
    '@type': 'ListItem',
    position: 1,
    name: 'Home',
    item: 'https://freebenefitsinsider.com/',
  },
  {
    '@type': 'ListItem',
    position: 2,
    name: 'Blog & Guides',
    item: 'https://freebenefitsinsider.com/blog/',
  },
  {
    '@type': 'ListItem',
    position: 3,
    name: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
    item: 'https://freebenefitsinsider.com/what-is-hud-housing-programs-eligibility/',
  },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What Is HUD Housing? Programs, Eligibility & How to Apply',
  description:
  'Learn what HUD housing is, who qualifies, how income limits work and what rent you pay. Compare public housing, Section 8 and senior programs and apply.',
  image: [
  'https://freebenefitsinsider.com/assets/what-is-hud-housing-programs-eligibility.webp',
  ],
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  author: {
  '@type': 'Organization',
  name: 'Free Benefits Insider',
  },
  publisher: {
  '@type': 'Organization',
  name: 'Free Benefits Insider',
  url: 'https://freebenefitsinsider.com/',
  },
  mainEntityOfPage: {
  '@type': 'WebPage',
  '@id':
    'https://freebenefitsinsider.com/what-is-hud-housing-programs-eligibility/',
  },
  inLanguage: 'en-US',
};

export default function HudHousingPage() {
  return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
    <WhatIsHudHousingProgramsEligibilityClient />
  </>
  );
}