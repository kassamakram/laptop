import DocumentsClient from './DocumentsClient';

export const metadata = {
  title: 'Documents Checklist for Free Government iPad & Tablet Application',
  description:
    'Complete checklist of required documents for free government iPad and tablet programs. Interactive tick-list with print and PDF download support.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.freegovernmentipadinsider.com/documents/',
  },
};

export default function DocumentsPage() {
  return <DocumentsClient />;
}
