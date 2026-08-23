"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/Footer";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdminRoute) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <Toaster position="bottom-center" />
      <span id="site-top" className="sr-only" aria-hidden="true" />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
