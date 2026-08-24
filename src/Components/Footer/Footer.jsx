import React from "react";
import Link from "next/link";
import {
  FaArrowUp,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Website", href: "/website" },
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
];

const services = [
  { name: "ERP Software", href: "/products" },
  { name: "CRM System", href: "/business-module?module=crm#crm" },
  { name: "Inventory POS", href: "/business-module?module=inventory-pos#inventory-pos" },
  { name: "Payroll Solution", href: "/business-module?module=payroll#payroll" },
  { name: "Accounting Tools", href: "/business-module?module=accounting#accounting" },
  { name: "Website Design", href: "/website" },
];

const socials = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/businesshubbd2018",
    label: "Facebook",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/109671639/",
    label: "LinkedIn",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/businesshubbd/",
    label: "Instagram",
  },
];

export default function Footer() {
  return (
    <footer className="footer-font w-full overflow-hidden bg-[#0B0614] text-white">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        .footer-font {
          font-family: "Manrope", sans-serif;
        }

        .footer-bg {
          background:
            radial-gradient(circle at top left, rgba(139, 92, 246, 0.14), transparent 34%),
            linear-gradient(180deg, #1E1B4B 0%, #120A24 48%, #0B0614 100%);
        }

        .footer-contact-card {
          background: rgba(255, 255, 255, 0.045);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.085),
            0 14px 34px rgba(0, 0, 0, 0.18);
        }

        .footer-social {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .footer-social::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0;
          background: linear-gradient(135deg, #A855F7, #7C3AED);
          transition: opacity 0.28s ease;
        }

        .footer-social:hover::before {
          opacity: 1;
        }

        .footer-link-text {
          position: relative;
        }

        .footer-link-text::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 2px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #C084FC, #A855F7);
          transition: width 0.25s ease;
        }

        .footer-link-text:hover::after {
          width: 100%;
        }

        .footer-scroll-btn {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.24),
            0 12px 28px rgba(168, 85, 247, 0.35);
        }
      `}</style>

      {/* Main Footer Container */}
      <div className="footer-bg relative">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="lg:pr-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-200/20 bg-white/10 p-2 shadow-[0_12px_26px_rgba(0,0,0,0.22)] backdrop-blur-md">
                  <img
                    src="/icon.png"
                    alt="Business Hub BD Logo"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <span className="block text-xl font-extrabold tracking-[-0.04em] text-white">
                    Business Hub BD
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-[#C084FC]">
                    Software & Business Solutions
                  </span>
                </div>
              </Link>

              <p className="mt-5 text-sm font-medium leading-7 text-violet-100/68">
                Building practical ERP, CRM, POS, Payroll, website, and digital
                systems for companies ready to scale with clarity.
              </p>

              {/* Social Icons */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social flex h-11 w-11 items-center justify-center rounded-full border border-violet-200/12 bg-white/[0.055] text-sm text-violet-100/70 transition duration-300 hover:-translate-y-1 hover:border-[#C084FC]/80 hover:text-white hover:shadow-[0_16px_34px_rgba(168,85,247,0.30)]"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-white">
                Quick Links
              </h4>

              <nav className="grid gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="group flex w-fit items-center gap-3 text-sm font-semibold text-violet-100/52 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]/60 transition group-hover:bg-[#C084FC] group-hover:shadow-[0_0_0_5px_rgba(192,132,252,0.13)]" />
                    <span className="footer-link-text">{link.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-white">
                Services
              </h4>

              <nav className="grid gap-3">
                {services.map((service) => (
                  <Link
                    key={service.name}
                    href={service.href}
                    className="group flex w-fit items-center gap-3 text-sm font-semibold text-violet-100/52 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]/60 transition group-hover:bg-[#C084FC] group-hover:shadow-[0_0_0_5px_rgba(192,132,252,0.13)]" />
                    <span className="footer-link-text">{service.name}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-white">
                Contact
              </h4>

              <div className="grid gap-3">
                <a
                  href="mailto:info@businesshubbd.com"
                  className="footer-contact-card group flex gap-3 rounded-[1.2rem] border border-violet-200/12 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#C084FC]/45 hover:bg-white/[0.065]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet-200/12 bg-white/[0.08] text-[#C4B5FD] transition duration-300 group-hover:border-[#C084FC]/60 group-hover:bg-[#7C3AED] group-hover:text-white">
                    <FaEnvelope />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-violet-100/36">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium leading-6 text-violet-100/68 transition group-hover:text-white">
                      info@businesshubbd.com
                    </span>
                  </span>
                </a>

                <a
                  href="tel:+8801712244886"
                  className="footer-contact-card group flex gap-3 rounded-[1.2rem] border border-violet-200/12 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#C084FC]/45 hover:bg-white/[0.065]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet-200/12 bg-white/[0.08] text-[#C4B5FD] transition duration-300 group-hover:border-[#C084FC]/60 group-hover:bg-[#7C3AED] group-hover:text-white">
                    <FaPhoneAlt />
                  </span>

                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-violet-100/36">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-6 text-violet-100/68 transition group-hover:text-white">
                      +8801712-244886
                    </span>
                  </span>
                </a>

                <div className="footer-contact-card group flex gap-3 rounded-[1.2rem] border border-violet-200/12 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#C084FC]/45 hover:bg-white/[0.065]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet-200/12 bg-white/[0.08] text-[#C4B5FD] transition duration-300 group-hover:border-[#C084FC]/60 group-hover:bg-[#7C3AED] group-hover:text-white">
                    <FaMapMarkerAlt />
                  </span>

                  <span>
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-violet-100/36">
                      Address
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-6 text-violet-100/68 transition group-hover:text-white">
                      House# 72/B, Malibagh Chowdhurypara
                      <br />
                      Dhaka-1219, Bangladesh
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-violet-200/10 bg-[#08040F] px-5 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs font-semibold text-violet-100/40 sm:flex-row">
          <p>{"©"} 2026 Business Hub BD. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="footer-scroll-btn flex h-9 w-9 items-center justify-center rounded-full bg-[#7C3AED] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#6D28D9]"
              aria-label="Back to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
