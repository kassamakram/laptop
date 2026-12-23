import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact Us | Free Government iPad Insider',
  description:
    'Contact Free Government iPad Insider to ask a question, report an outdated guide, suggest a tablet resource, or share feedback.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Contact Free Benefits Insider' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/contact/',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}