import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact Us | Free Government iPad Insider',
  description:
    'Contact Free Government iPad Insider to ask a question, report an outdated guide, suggest a tablet resource, or share feedback.',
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