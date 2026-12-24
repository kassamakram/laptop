// page.jsx
import MedicaidExplainedClient from './MedicaidExplainedEligibilityCoverageClient';

export const metadata = {
  title:
    'Medicaid Explained: Eligibility, Coverage & How to Apply | Free Benefits Insider',
  description:
    'Understand Medicaid eligibility, coverage, income limits, and how to apply in 2026. A clear guide to Medicaid vs Medicare, benefits, and the application process.',
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Medicaid Explained: Eligibility, Coverage & How to Apply',
    description:
      'Understand Medicaid eligibility, coverage, income limits, and how to apply in 2026.',
    images: [{ url: '/assets/medicaid-explained-eligibility-coverage.webp', alt: 'Medicaid guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicaid Explained: Eligibility, Coverage & How to Apply',
    description:
      'Understand Medicaid eligibility, coverage, income limits, and how to apply in 2026.',
    images: ['/assets/medicaid-explained-eligibility-coverage.webp'],
  },
  alternates: {
    canonical:
      'https://freebenefitsinsider.com/medicaid-explained-eligibility-coverage/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can I have private insurance and Medicaid at the same time?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, you may qualify for both. Medicaid can sometimes pay costs that your private insurance does not cover.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I use Medicaid in another state?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Medicaid usually covers care within the state where you enrolled. Emergency treatment may be covered when you travel to another state.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Medicaid cover dental and vision care for adults?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Coverage depends on your state. Some states offer adult dental and vision benefits while others provide limited services.',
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
      name: 'Medicaid Explained: Eligibility, Coverage & How to Apply',
      item: 'https://freebenefitsinsider.com/medicaid-explained-eligibility-coverage/',
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Medicaid Explained: Eligibility, Coverage & How to Apply',
  description:
    'Understand Medicaid eligibility, coverage, income limits, and how to apply.',
  image: [
    'https://freebenefitsinsider.com/assets/medicaid-explained-eligibility-coverage.webp',
  ],
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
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
    '@id': 'https://freebenefitsinsider.com/medicaid-explained-eligibility-coverage/',
  },
  inLanguage: 'en-US',
};

export default function Page() {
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
      <MedicaidExplainedClient />
    </>
  );
}