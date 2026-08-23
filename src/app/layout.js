import "./globals.css";

import { Manrope } from "next/font/google";
import AppShell from "@/Components/Layout/AppShell";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Business Hub BD",
  description: "Business Hub BD official website",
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