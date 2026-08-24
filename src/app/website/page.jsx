import WebsiteClient from "@/Components/Website/WebsiteClient";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://businesshubbd.com";

export const metadata = {
  title: "Website Design & Web Development Services | Business Hub BD",
  description:
    "Custom website design, high-converting landing pages, corporate portals, e-commerce web applications, and web modernization in Bangladesh by Business Hub BD (Business Hub).",
  keywords: [
    "Website Design Bangladesh",
    "Web Development Dhaka",
    "Custom Web Applications Bangladesh",
    "Corporate Website Design",
    "E-commerce Website Development",
    "Website Modernization",
    "Landing Page Design Dhaka",
    "Business Hub BD Website",
    "Web Developer Bangladesh",
    "Business Hub",
  ],
  alternates: {
    canonical: "/website",
  },
  openGraph: {
    title: "Website Design & Web Development Services | Business Hub BD",
    description:
      "Custom website design, high-converting landing pages, corporate portals, and e-commerce web applications in Bangladesh by Business Hub BD.",
    url: `${BASE_URL}/website`,
    siteName: "Business Hub BD",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/icon.png`,
        width: 512,
        height: 512,
        alt: "Website Design & Web Development - Business Hub BD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design & Web Development Services | Business Hub BD",
    description:
      "Custom website design, corporate portals, and e-commerce web applications in Bangladesh by Business Hub BD.",
    images: [`${BASE_URL}/icon.png`],
  },
};

export default function WebsitePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BASE_URL}/website/#webpage`,
        url: `${BASE_URL}/website`,
        name: "Website Design & Web Development Services | Business Hub BD",
        description:
          "Professional website design, web applications, corporate websites, e-commerce platforms, and website modernization services in Bangladesh.",
        isPartOf: {
          "@id": `${BASE_URL}/#website`,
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
            name: "Services",
            item: `${BASE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Website Development",
            item: `${BASE_URL}/website`,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Website Design & Web Development",
        serviceType: "Web Development",
        provider: {
          "@type": "Organization",
          name: "Business Hub BD",
          alternateName: ["Business Hub", "Business Hub Bangladesh"],
          url: BASE_URL,
        },
        areaServed: "BD",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web Development Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Corporate Websites",
                description:
                  "Premium company websites that communicate trust, capability, and brand credibility.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-commerce Stores",
                description:
                  "Conversion-focused storefronts with product management, checkout, and payment gateways.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Web Applications & Portals",
                description:
                  "Role-based portals, dashboards, booking systems, and internal workflow tools.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Modernization",
                description:
                  "Rebuilding outdated websites with modern architecture, speed, and responsive UI.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can Business Hub BD design and develop complete websites from scratch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Our workflow covers UI/UX design, responsive frontend development, backend/CMS systems, payment & API integrations, testing, and production deployment.",
            },
          },
          {
            "@type": "Question",
            name: "Can our website be integrated with Business Hub ERP or CRM systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Websites built by Business Hub BD can seamlessly integrate with Business Hub SUITE, SUITE LITE, CRM, POS, and third-party APIs.",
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
      <WebsiteClient />
    </>
  );
}
