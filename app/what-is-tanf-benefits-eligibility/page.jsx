
import WhatIsTanfBenefitsEligibilityClient from './WhatIsTanfBenefitsEligibilityClient';


export const metadata = {
  title: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
  description: 'Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.',
  openGraph: {
    type: 'article',
    locale: 'en_US',
    url: 'https://freebenefitsinsider.com/what-is-tanf-benefits-eligibility/',
    siteName: 'Free Benefits Insider',
    title: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
    description: 'Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.',
    images: [
      {
        url: '/assets/what-is-tanf-benefits-eligibility.webp',
        alt: 'TANF benefits, eligibility and application guide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
    description: 'Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.',
    images: ['/assets/what-is-tanf-benefits-eligibility.webp'],
  },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/what-is-tanf-benefits-eligibility/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is TANF the Same as Food Stamps?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. TANF provides cash assistance to eligible families while food stamps (SNAP) help pay for groceries. They are separate programs but you may qualify for both.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do You Have to Pay Back TANF Benefits?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Generally no. TANF benefits are not loans so eligible families usually do not have to repay them. However, states may recover certain overpayments or incorrect payments.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I Get TANF and SNAP at the Same Time?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. You can receive both TANF and SNAP if you meet the eligibility requirements for each program. Receiving one does not automatically qualify you for the other.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I Apply for TANF Without a Job?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. You can apply even if you are unemployed. However, eligible adults may need to meet work or employment-related requirements set by their state.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does TANF qualify you for Medicaid?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Many families who receive TANF also qualify for Medicaid, but you must apply and meet your state\'s Medicaid rules.',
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
      name: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
      item: 'https://freebenefitsinsider.com/what-is-tanf-benefits-eligibility/',
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'What Is TANF? Benefits, Eligibility, Income Limits & How to Apply',
  description: 'Learn what TANF is, who qualifies, income limits, work requirements, monthly benefits, and how to apply for Temporary Assistance for Needy Families.',
  image: ['https://freebenefitsinsider.com/assets/what-is-tanf-benefits-eligibility.webp'],
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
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
    '@id': 'https://freebenefitsinsider.com/what-is-tanf-benefits-eligibility/',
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
      <WhatIsTanfBenefitsEligibilityClient />
    </>
  );
}