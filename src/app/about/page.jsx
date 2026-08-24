import AboutClient from "@/Components/About/AboutClient";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://businesshubbd.com";

export const metadata = {
  title: "About Us | Business Hub BD (Business Hub) - Software & ERP Solutions",
  description:
    "Learn about Business Hub BD (also known as Business Hub), founded by Mahmudur Rahman with 15+ years of software industry leadership delivering practical ERP, CRM, POS, and digital solutions in Bangladesh.",
  keywords: [
    "Business Hub BD",
    "Business Hub",
    "Business Hub Bangladesh",
    "Mahmudur Rahman Business Hub",
    "About Business Hub BD",
    "About Business Hub",
    "Software Company Dhaka",
    "ERP Software Bangladesh",
    "Business Management Software",
    "Enterprise Solutions Bangladesh",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Business Hub BD (Business Hub)",
    description:
      "Learn about Business Hub BD (also known as Business Hub), founded by Mahmudur Rahman with 15+ years of software industry leadership delivering ERP, CRM, POS, and digital solutions in Bangladesh.",
    url: `${BASE_URL}/about`,
    siteName: "Business Hub BD",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/icon.png`,
        width: 512,
        height: 512,
        alt: "Business Hub BD (Business Hub) About",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Business Hub BD (Business Hub)",
    description:
      "Learn about Business Hub BD (also known as Business Hub), founded by Mahmudur Rahman with 15+ years of software industry experience.",
    images: [`${BASE_URL}/icon.png`],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
        logo: `${BASE_URL}/icon.png`,
        founder: {
          "@type": "Person",
          name: "Mahmudur Rahman",
          jobTitle: "CEO & Founder",
        },
        sameAs: [
          "https://www.facebook.com/businesshubbd2018",
          "https://www.linkedin.com/company/109671639",
          "https://www.instagram.com/businesshubbd/",
        ],
        description:
          "Business Hub BD (also known in the market as Business Hub) provides modern enterprise software solutions, ERP systems, CRM, POS, web applications, and business consulting in Bangladesh.",
      },
      {
        "@type": "AboutPage",
        "@id": `${BASE_URL}/about#webpage`,
        url: `${BASE_URL}/about`,
        name: "About Business Hub BD (Business Hub)",
        description:
          "Learn about Business Hub BD (also known as Business Hub), founded by Mahmudur Rahman with 15+ years of software industry leadership.",
        about: {
          "@id": `${BASE_URL}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: `${BASE_URL}/about`,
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
      <AboutClient />
    </>
  );
}