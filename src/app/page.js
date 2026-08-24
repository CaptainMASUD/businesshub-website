import HomeClient from "@/Components/Home/HomeClient";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://businesshubbd.com";

export const metadata = {
  title:
    "Business Hub BD | Leading Software, ERP & Business Solutions in Bangladesh",
  description:
    "Business Hub BD (also known as Business Hub) provides modern enterprise software solutions, ERP systems, CRM software, Inventory & POS, Payroll, Custom Web Applications, and Digital Transformation in Bangladesh.",
  keywords: [
    "Business Hub BD",
    "Business Hub",
    "Business Hub Bangladesh",
    "ERP Software Bangladesh",
    "ERP Provider Dhaka",
    "Enterprise ERP Solution",
    "CRM Software Bangladesh",
    "POS Inventory Software Dhaka",
    "Payroll Management Software",
    "Custom Software Development Company Bangladesh",
    "Web Application Development Dhaka",
    "Business Hub SUITE",
    "Business Hub SUITE LITE",
    "IT Consultancy Dhaka",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Business Hub BD | Leading Software, ERP & Business Solutions in Bangladesh",
    description:
      "Explore enterprise ERP systems, CRM, POS, Payroll, and custom software solutions designed for growing businesses in Bangladesh by Business Hub BD (Business Hub).",
    url: BASE_URL,
    siteName: "Business Hub BD",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/icon.png`,
        width: 512,
        height: 512,
        alt: "Business Hub BD - Business Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Business Hub BD | Leading Software, ERP & Business Solutions in Bangladesh",
    description:
      "Explore enterprise ERP systems, CRM, POS, Payroll, and custom software solutions in Bangladesh by Business Hub BD.",
    images: [`${BASE_URL}/icon.png`],
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Business Hub BD",
        alternateName: [
          "Business Hub",
          "Business Hub Bangladesh",
          "BusinessHubBD",
        ],
        description:
          "Business Hub BD provides modern enterprise software solutions, ERP systems, CRM, POS, web applications, and business consulting in Bangladesh.",
        publisher: {
          "@id": `${BASE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${BASE_URL}/blogs?search={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "Business Hub BD",
        alternateName: [
          "Business Hub",
          "Business Hub Bangladesh",
          "BusinessHubBD",
        ],
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
        image: `${BASE_URL}/icon.png`,
        founder: {
          "@type": "Person",
          name: "Mahmudur Rahman",
          jobTitle: "CEO & Founder",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+8801712244886",
            contactType: "customer service",
            email: "info@businesshubbd.com",
            areaServed: "BD",
            availableLanguage: ["English", "Bengali"],
          },
        ],
        sameAs: [
          "https://www.facebook.com/businesshubbd2018",
          "https://www.linkedin.com/company/109671639",
          "https://www.instagram.com/businesshubbd/",
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
          addressLocality: "Dhaka",
          streetAddress: "Dhaka, Bangladesh",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "3",
          bestRating: "5",
          worstRating: "1",
        },
        review: [
          {
            "@type": "Review",
            author: {
              "@type": "Organization",
              name: "Ojha Biswas & Co.",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "Business Hub BD's CRM software has completely organized our client pipeline, consultation records, and communication follow-ups. The clarity and reliability it brought to our firm is unmatched.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Organization",
              name: "RK Biswas & Associates",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "Using Business Hub BD's integrated Payroll and CRM system has streamlined our monthly salary processing, attendance, and client interactions with total precision and zero manual headaches.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Organization",
              name: "Book Palace",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "The POS and Inventory management software from Business Hub BD made our multi-category book stock tracking, billing, and daily sales reports lightning fast and accurate.",
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "Business Hub SUITE",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web-based, Cloud, All modern browsers",
        offers: {
          "@type": "Offer",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
        },
        description:
          "Complete ERP software solution connecting HR, Payroll, CRM, Sales, Purchase, Inventory, Accounting and Finance for growing and enterprise businesses.",
        url: `${BASE_URL}/products/suite`,
      },
      {
        "@type": "SoftwareApplication",
        name: "Business Hub SUITE LITE",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web-based, Cloud, All modern browsers",
        offers: {
          "@type": "Offer",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
        },
        description:
          "SME ERP software solution providing essential inventory, supplier, sales, employee management, and accounting tools without enterprise complexity.",
        url: `${BASE_URL}/products/suite-lite`,
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Business Hub BD (Business Hub)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Business Hub BD (also known as Business Hub) is a premier technology and software company in Bangladesh providing enterprise ERP software, custom web development, POS systems, CRM solutions, and digital transformation.",
            },
          },
          {
            "@type": "Question",
            name: "What ERP solutions does Business Hub BD offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Business Hub BD offers two flagship ERP products: Business Hub SUITE (a full-scale ERP for enterprise operations) and Business Hub SUITE LITE (a streamlined ERP tailored for small and medium enterprises).",
            },
          },
          {
            "@type": "Question",
            name: "How can I contact Business Hub BD for a software demo?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can book a free demo by emailing info@businesshubbd.com or calling +8801712-244886.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
