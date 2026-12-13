/**
 * SchemaOrg — Server Component
 * Injects JSON-LD structured data for Google rich results and AI/GEO entity understanding.
 * Rendered once in the root layout, present on every page.
 */

const BASE_URL = 'https://globalacademy.edu.np';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "School", "LocalBusiness"],
  "@id": `${BASE_URL}/#organization`,
  "name": "Global Academy Secondary School",
  "alternateName": ["Global Academy Mahendranagar", "Global Academy", "Global Academy Sec. School"],
  "url": BASE_URL,
  "logo": {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#logo`,
    "url": `${BASE_URL}/assets/logo.png`,
    "contentUrl": `${BASE_URL}/assets/logo.png`,
    "width": 512,
    "height": 512,
    "caption": "Global Academy Secondary School Logo",
  },
  "image": [
    {
      "@type": "ImageObject",
      "url": `${BASE_URL}/opengraph-image`,
      "width": 1200,
      "height": 630,
      "caption": "Global Academy Secondary School — Mahendranagar, Kanchanpur",
    },
    {
      "@type": "ImageObject",
      "url": `${BASE_URL}/assets/hero-school-actual.jpg`,
      "caption": "Global Academy Secondary School Campus in Mahendranagar",
    },
  ],
  "description": "Global Academy Secondary School is a leading co-educational English medium school in Mahendranagar, Kanchanpur, Nepal. Established in 2005, offering Pre-Primary (Montessori) to Grade 10 (SEE) with award-winning faculty and holistic student development.",
  "foundingDate": "2005",
  "founder": {
    "@type": "Person",
    "name": "Mr. Surendra Raj Ojha",
    "jobTitle": "Founder Principal",
  },
  "slogan": "Empowering Minds, Shaping Future Leaders",
  "knowsAbout": [
    "English Medium Secondary Education",
    "Montessori Early Childhood Education",
    "SEE Board Examination Preparation",
    "STEM and Computer Education",
    "Holistic Student Development",
  ],
  "areaServed": [
    { "@type": "City", "name": "Mahendranagar" },
    { "@type": "AdministrativeArea", "name": "Bhimdatta Municipality" },
    { "@type": "AdministrativeArea", "name": "Kanchanpur District" },
    { "@type": "AdministrativeArea", "name": "Sudurpashchim Province" },
    { "@type": "Country", "name": "Nepal" },
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bhimdatta Municipality",
    "addressLocality": "Mahendranagar",
    "addressRegion": "Sudurpashchim Pradesh",
    "postalCode": "10900",
    "addressCountry": "NP",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "28.96071451691866",
    "longitude": "80.1789945",
  },
  "hasMap": "https://maps.google.com/maps?q=28.96071451691866,80.1789945",
  "telephone": "+977-99-524838",
  "email": "info@globalacademy.edu.np",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "07:00",
      "closes": "17:00",
    }
  ],
  "priceRange": "$$",
  "currenciesAccepted": "NPR",
  "sameAs": [
    "https://www.facebook.com/globalacademy.edu.np",
    "https://www.instagram.com/globalacademy.edu.np/",
    "https://www.youtube.com/@globalacademymnr",
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+977-99-524838",
    "contactType": "admissions",
    "email": "info@globalacademy.edu.np",
    "availableLanguage": ["English", "Nepali"],
    "areaServed": "NP",
  },
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "minValue": 25,
    "maxValue": 40,
  },
  "award": [
    "Innovation in Education Award — Exito International Awards Dubai 2024",
    "Most Innovative Principal of the Year — Dubai 2024",
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Academic Programs",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Course", "name": "Pre-Primary / Montessori" } },
      { "@type": "Offer", "itemOffered": { "@type": "Course", "name": "Primary Level (Grades 1–5)" } },
      { "@type": "Offer", "itemOffered": { "@type": "Course", "name": "Lower Secondary (Grades 6–8)" } },
      { "@type": "Offer", "itemOffered": { "@type": "Course", "name": "Secondary Level / SEE (Grades 9–10)" } },
    ],
  },
  "alumni": [
    {
      "@type": "Person",
      "name": "Yogesh Bokati",
      "description": "Sudurpaschim Province SEE Topper, currently pursuing MBBS",
    },
    {
      "@type": "Person",
      "name": "Yogana Bokati",
      "description": "MBBS Scholar",
    },
    {
      "@type": "Person",
      "name": "Kabita Ojha",
      "description": "Medical Professional",
    },
    {
      "@type": "Person",
      "name": "Priya Ojha",
      "description": "Nursing Supervisor in the United States",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "url": BASE_URL,
  "name": "Global Academy Secondary School",
  "description": "Official website of Global Academy Secondary School, Mahendranagar, Kanchanpur, Nepal.",
  "publisher": {
    "@id": `${BASE_URL}/#organization`,
  },
  "inLanguage": "en-NP",
};

export default function SchemaOrg() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
