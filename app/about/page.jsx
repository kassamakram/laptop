import AboutClient from './AboutClient';

export const metadata = {
  title: 'About Free Benefits Insider – Our Story, Mission & Commitment',
  description:
    'Learn about Free Benefits Insider, our history, mission, research approach, and commitment to helping people find reliable information about government benefits and assistance programs.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/about-us/',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}