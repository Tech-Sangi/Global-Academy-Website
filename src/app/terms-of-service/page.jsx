import TermsOfServicePage from '../../views/TermsOfServicePage'

const BASE_URL = 'https://globalacademy.edu.np';

export const metadata = {
  title: "Terms of Service | Global Academy Secondary School",
  description: "Terms and conditions for using the Global Academy Secondary School website and services.",
  alternates: {
    canonical: `${BASE_URL}/terms-of-service`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/terms-of-service`,
    title: "Terms of Service | Global Academy Secondary School",
    description: "Terms and conditions for using the Global Academy Secondary School website and services.",
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Global Academy Terms of Service" }],
    locale: "en_NP",
    siteName: "Global Academy Secondary School",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Global Academy Secondary School",
    description: "Terms and conditions for using the Global Academy Secondary School website and services.",
    images: [`${BASE_URL}/twitter-image`],
  },
};

export default function Page() {
  return <TermsOfServicePage />;
}
