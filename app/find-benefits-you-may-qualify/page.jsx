import FindBenefitsYouMayQualifyClient from './FindBenefitsYouMayQualifyClient';
import { FAQS } from './faqs';

const schema = [
  { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Benefits Eligibility Checker', applicationCategory: 'FinanceApplication', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, isAccessibleForFree: true },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Free Benefits Insider', url: 'https://freebenefitsinsider.com/about/' },
];

export const metadata = {
  title: 'Benefits Eligibility Checker: See What You Qualify For (2027)',
  description:
    'Free benefits checker. Enter your household, income and bills to see if you may qualify for SNAP, Medicaid, WIC, LIHEAP, Lifeline and more. No sign-up, nothing saved.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Benefits Eligibility Checker' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/find-benefits-you-may-qualify/',
  },
};

export default function EligibilityCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <FindBenefitsYouMayQualifyClient />
    </>
  );
}