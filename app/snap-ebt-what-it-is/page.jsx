// page.jsx
import SnapEbtGuideClient from './SnapEbtWhatItIsQualifiesAndHowToUseItClient';

export const metadata = {
  title: 'SNAP EBT: What It Is, Who Qualifies & How to Use It in 2027',
  description:
    'Learn what SNAP EBT is, who qualifies in 2027, income and asset limits, maximum monthly benefits, what you can buy, and how to apply for food assistance.',
  openGraph: {
    title: 'SNAP EBT: What It Is, Who Qualifies & How to Use It in 2027',
    description:
      'Learn what SNAP EBT is, who qualifies in 2027, income and asset limits, maximum monthly benefits, what you can buy, and how to apply for food assistance.',
    images: [{ url: '/assets/snap-ebt-what-it-is.webp', alt: 'SNAP EBT Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SNAP EBT: What It Is, Who Qualifies & How to Use It in 2027',
    description:
      'Learn what SNAP EBT is, who qualifies in 2027, income and asset limits, maximum monthly benefits, what you can buy, and how to apply for food assistance.',
    images: ['/assets/snap-ebt-what-it-is.webp'],
  },
  alternates: {
    canonical:
      'https://freebenefitsinsider.com/snap-ebt-what-it-is/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "Do SNAP benefits roll over if you don't use them every month?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Unused SNAP benefits usually stay in your EBT account and carry over to the next month. Your state may remove benefits if the card remains inactive for a certain period.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can someone else use your EBT card to buy groceries for you?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can generally allow a trusted person to shop for you using your EBT card and PIN. Some states also let you appoint an authorized representative.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you use your SNAP EBT card in another state?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Your SNAP EBT card can generally be used at authorized grocery stores and retailers across the United States.',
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
      name: 'SNAP EBT: What It Is, Who Qualifies & How to Use It',
      item: 'https://freebenefitsinsider.com/snap-ebt-what-it-is/',
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'SNAP EBT: What It Is, Who Qualifies & How to Use It',
  description:
    'Understand SNAP, EBT, Summer EBT and EBT Cash. Compare eligibility rules, benefit amounts and the application process.',
  image: [
    'https://freebenefitsinsider.com/assets/snap-ebt-what-it-is.webp',
  ],
  datePublished: '2026-12-22',
  dateModified: '2026-12-22',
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
      'https://freebenefitsinsider.com/snap-ebt-what-it-is/',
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
      <SnapEbtGuideClient />
    </>
  );
}