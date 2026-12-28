import ScamClient from './ScamClient';

export const metadata = {
  title: 'Scam Alerts | Free Benefits Insider',
  description:
    'Understand warning signs of fake government benefits, EBT scams, and misleading free device offers, and find official reporting resources.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/scam/',
  },
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Scam Alerts | Free Benefits Insider' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
};

export default function Page() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I know if a benefits offer is real?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Verify the organization, website address, eligibility rules and offer details through official sources.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is every free laptop or an iPad offer a scam?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, legitimate assistance programs exist but always check the provider, eligibility requirements and actual costs.',
        },
      },
      {
        '@type': 'Question',
        name: 'Should I pay to unlock government benefits?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, never pay suspicious upfront fees to release government benefits or claim supposed rewards.',
        },
      },
      {
        '@type': 'Question',
        name: 'What if I shared my EBT PIN?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Contact your state's EBT agency immediately to secure your card, change your PIN and report unauthorized transactions.",
        },
      },
      {
        '@type': 'Question',
        name: 'What if I shared my Social Security number?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Visit IdentityTheft.gov to create a recovery plan and take steps to protect your identity.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can Free Benefits Insider investigate an offer for me?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "No, we provide independent information and scam awareness guidance but don't investigate individual offers or verify specific claims.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ScamClient />
    </>
  );
}