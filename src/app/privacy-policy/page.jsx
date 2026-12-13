import PrivacyPolicyPage from '../../views/PrivacyPolicyPage'

const BASE_URL = 'https://globalacademy.edu.np';

export const metadata = {
  title: "Privacy Policy | Global Academy Secondary School",
  description: "Global Academy Secondary School Privacy Policy. Information on how we collect, use, and protect your personal data.",
  alternates: {
    canonical: `${BASE_URL}/privacy-policy`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/privacy-policy`,
    title: "Privacy Policy | Global Academy Secondary School",
    description: "Information on how Global Academy Secondary School collects, uses, and protects your personal data.",
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Global Academy Privacy Policy" }],
    locale: "en_NP",
    siteName: "Global Academy Secondary School",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Global Academy Secondary School",
    description: "Information on how Global Academy Secondary School collects, uses, and protects your personal data.",
    images: [`${BASE_URL}/twitter-image`],
  },
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
