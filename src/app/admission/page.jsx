import AdmissionPage from '../../views/AdmissionPage'

const BASE_URL = 'https://globalacademy.edu.np';

export const metadata = {
  title: "Admission Process — Apply Now | Global Academy Secondary School",
  description: "Apply for admission at Global Academy Secondary School, Mahendranagar. Learn about our simple 3-step admission process, required documents, and enrollment fees. Admissions open for all grades.",
  keywords: [
    "school admission Mahendranagar",
    "Global Academy admission",
    "school enrollment Nepal",
    "SEE school admission Kanchanpur",
    "how to apply Global Academy",
  ],
  alternates: {
    canonical: `${BASE_URL}/admission`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/admission`,
    title: "School Admission | Global Academy Secondary School Mahendranagar",
    description: "Apply for admission at Global Academy. Simple 3-step process: Register → Evaluation → Enrollment. Admissions open for Montessori to Grade 10.",
    images: [{ url: `${BASE_URL}/admission/opengraph-image`, width: 1200, height: 630, alt: "Global Academy Admission" }],
    locale: "en_NP",
    siteName: "Global Academy Secondary School",
  },
  twitter: {
    card: "summary_large_image",
    title: "School Admission | Global Academy Secondary School",
    description: "Apply for admission at Global Academy. Admissions open for all grades from Montessori to Grade 10.",
    images: [`${BASE_URL}/admission/opengraph-image`],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which grades are open for admission at Global Academy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Global Academy Secondary School offers admissions from Pre-Primary (Montessori / Nursery, LKG, UKG) through Grade 10 (SEE) in English medium."
      }
    },
    {
      "@type": "Question",
      "name": "What are the school hours?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The school operates Sunday through Friday from 7:00 AM to 5:00 PM (with regular class timings depending on grade level). Please contact the school office at 099-524838 for grade-specific schedules."
      }
    },
    {
      "@type": "Question",
      "name": "Is school transportation available in Mahendranagar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Global Academy provides safe and reliable school bus transportation across major routes in Mahendranagar and Bhimdatta Municipality."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are required at the time of enrollment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Parents should bring a photocopy of the previous year’s mark sheet, Transfer Certificate (TC) from the previous school, two recent passport-sized photographs, and a photocopy of the student’s Birth Certificate."
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
    { "@type": "ListItem", "position": 2, "name": "Admission", "item": `${BASE_URL}/admission` },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AdmissionPage />
    </>
  );
}
