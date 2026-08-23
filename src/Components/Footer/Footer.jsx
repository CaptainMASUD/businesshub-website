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
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
];

const services = [
  "ERP Software",
  "CRM System",
  "Inventory POS",
  "Payroll Solution",
  "Accounting Tools",
  "Website Design",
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
          height: 1px;
          background: #C084FC;
          transition: width 0.28s ease;
        }

        .group:hover .footer-link-text::after {
          width: 100%;
        }
      `}</style>

      {/* Main Footer */}
      <div className="footer-bg border-t border-white/10 px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.85fr_1.25fr] lg:gap-12">
            {/* Brand */}
            <div>
              <Link href="/" className="group flex w-fit items-center gap-3">
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-violet-300/20 bg-white shadow-[0_18px_38px_rgba(0,0,0,0.30)] transition duration-300 group-hover:scale-[1.03] sm:h-[64px] sm:w-[64px]">
                  <img
                    src="/assets/logo/logo.png"
                    alt="Business Hub BD Logo"
                    className="h-[46px] w-[46px] rounded-full object-contain sm:h-[52px] sm:w-[52px]"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl font-extrabold leading-none tracking-[-0.05em] text-white">
                    Business Hub BD
                  </h3>
                  <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C4B5FD]">
                    IT Solutions
                  </p>
                </div>
              </Link>

              <p className="mt-6 max-w-md text-sm font-medium leading-7 text-violet-100/68 sm:text-[15px]">
                We build clean digital systems that help companies manage
                customers, sales, inventory, finance, HR and online growth from
                one smart place.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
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
                    key={service}
                    href="/services"
                    className="group flex w-fit items-center gap-3 text-sm font-semibold text-violet-100/52 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]/60 transition group-hover:bg-[#C084FC] group-hover:shadow-[0_0_0_5px_rgba(192,132,252,0.13)]" />
                    <span className="footer-link-text">{service}</span>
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
      <div className="border-t border-violet-200/10 bg-[#070311] px-5 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-center text-xs font-medium text-violet-100/42 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:text-sm">
          <p>{"\u00a9"} 2026 Business Hub BD. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end sm:gap-5">
            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>

            <Link
              href="#site-top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-200/12 bg-white/[0.06] text-violet-100/70 transition hover:-translate-y-0.5 hover:border-[#C084FC]/70 hover:bg-[#7C3AED] hover:text-white hover:shadow-[0_14px_30px_rgba(168,85,247,0.28)]"
              aria-label="Back to top"
            >
              <FaArrowUp />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
