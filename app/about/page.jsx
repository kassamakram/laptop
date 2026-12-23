import AboutClient from './AboutClient';

export const metadata = {
  title: 'About Free Benefits Insider – Our Story, Mission & Commitment',
  description:
    'Learn about Free Benefits Insider, our history, mission, research approach, and commitment to helping people find reliable information about government benefits and assistance programs.',
  openGraph: {
    images: [{ url: '/assets/about-banner.png', alt: 'About Free Benefits Insider' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/about-banner.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/about/',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}