import "./globals.css";

import { Manrope } from "next/font/google";
import AppShell from "@/Components/Layout/AppShell";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://businesshubbd.com"
  ),
  title: {
    default: "Business Hub BD | Modern Software & Business Solutions",
    template: "%s | Business Hub BD",
  },
  description:
    "Business Hub BD provides modern enterprise software solutions, ERP systems, digital marketing, website development, and business consultation in Bangladesh.",
  keywords: [
    "Business Hub BD",
    "Business Hub",
    "Business Hub Bangladesh",
    "ERP Software Bangladesh",
    "Business Software",
    "Web Development Dhaka",
    "Enterprise Solutions",
    "Digital Marketing",
    "Tech Insights",
    "Business Hub Blog",
  ],
  authors: [{ name: "Business Hub BD", url: "https://businesshubbd.com" }],
  creator: "Business Hub BD",
  publisher: "Business Hub BD",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://businesshubbd.com",
    siteName: "Business Hub BD",
    title: "Business Hub BD | Modern Software & Business Solutions",
    description:
      "Business Hub BD provides modern enterprise software solutions, ERP systems, digital marketing, website development, and business consultation in Bangladesh.",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Business Hub BD Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Hub BD | Modern Software & Business Solutions",
    description:
      "Business Hub BD provides modern enterprise software solutions, ERP systems, and business consultation in Bangladesh.",
    images: ["/icon.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body
        suppressHydrationWarning
        className={`${manrope.className} min-h-full flex flex-col`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}