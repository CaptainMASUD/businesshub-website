"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBalanceScale,
  FaCheckCircle,
  FaClipboardCheck,
  FaCode,
  FaEnvelope,
  FaExclamationTriangle,
  FaFileContract,
  FaHandshake,
  FaLaptopCode,
  FaLock,
  FaMoneyCheckAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaSyncAlt,
  FaUserCheck,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    icon: FaClipboardCheck,
    points: [
      "By accessing our website, contacting Business Hub BD, creating an account, using our software, or purchasing our services, you agree to these Terms and Conditions.",
      "If you do not agree with these Terms, you should not use our website, software, dashboard, support, or services.",
      "Some services may include a separate proposal, quotation, service agreement, software license, or project contract. If there is a conflict, the signed agreement will control that specific project.",
    ],
  },
  {
    title: "2. Services We Provide",
    icon: FaLaptopCode,
    points: [
      "Business Hub BD provides IT solutions including ERP, CRM, POS, payroll, accounting systems, websites, dashboards, automation, software development, maintenance, and support.",
      "Service scope, features, delivery timeline, pricing, and responsibilities will be defined in the quotation, proposal, invoice, or written project agreement.",
      "We may improve, modify, remove, or update features to keep our services secure, stable, and aligned with business needs.",
    ],
  },
  {
    title: "3. User Accounts and Access",
    icon: FaUserCheck,
    points: [
      "Users are responsible for keeping account credentials, passwords, and access information secure.",
      "You must provide accurate account and contact information when registering, requesting services, or communicating with Business Hub BD.",
      "You must not share login access with unauthorized persons or use another user's account without permission.",
      "Business Hub BD may suspend or restrict access if we detect misuse, security risk, unpaid invoices, false information, or violation of these Terms.",
    ],
  },
  {
    title: "4. Client Responsibilities",
    icon: FaHandshake,
    points: [
      "Clients must provide accurate requirements, business rules, data, content, branding materials, feedback, and approvals on time.",
      "Clients are responsible for reviewing project outputs, testing delivered features, and reporting issues within the agreed review period.",
      "Delays in client feedback, content, payment, approvals, or third-party access may affect the project timeline.",
      "Clients must ensure that any materials, images, documents, logos, or data provided to Business Hub BD are legally allowed to be used.",
    ],
  },
  {
    title: "5. Pricing, Billing and Payment",
    icon: FaMoneyCheckAlt,
    points: [
      "Pricing may be project-based, subscription-based, monthly, yearly, milestone-based, or custom depending on the service.",
      "Invoices, payment schedules, due dates, and accepted payment methods will be defined in the quotation or agreement.",
      "Work may be paused, access may be limited, or delivery may be delayed if payments are overdue.",
      "Setup fees, development fees, subscription fees, hosting fees, domain fees, third-party costs, maintenance fees, and support fees may be charged separately unless stated otherwise.",
      "All paid amounts are generally non-refundable once work has started, unless a written agreement states otherwise.",
    ],
  },
  {
    title: "6. Project Delivery, Revisions and Approval",
    icon: FaSyncAlt,
    points: [
      "Delivery timelines are estimates unless a written agreement confirms a fixed deadline.",
      "Reasonable revisions may be included based on the approved scope. Extra changes, new features, or scope changes may require additional cost and time.",
      "A project may be considered accepted when the client confirms approval, starts using the delivered system, or does not raise major issues within the agreed review period.",
      "Urgent delivery, additional modules, custom integrations, redesigns, data migration, or third-party API work may require separate approval and pricing.",
    ],
  },
  {
    title: "7. Software License and Usage",
    icon: FaCode,
    points: [
      "Software access may be provided as a license, subscription, hosted system, custom deployment, or project delivery based on the agreement.",
      "Clients may not copy, resell, reverse engineer, redistribute, modify, or commercially exploit Business Hub BD software unless written permission is given.",
      "For custom projects, ownership and usage rights will follow the written proposal or agreement.",
      "Business Hub BD may use reusable components, internal frameworks, libraries, templates, and development methods across different projects.",
    ],
  },
  {
    title: "8. Intellectual Property",
    icon: FaFileContract,
    points: [
      "Business Hub BD retains ownership of its brand, logo, internal tools, source libraries, frameworks, design systems, documentation, and reusable code unless transferred in writing.",
      "Client-provided content, business data, logos, trademarks, and materials remain the property of the client.",
      "Final ownership of custom deliverables, source code, designs, or project assets depends on the signed agreement and payment completion.",
      "Business Hub BD may display completed projects in portfolio, case studies, or marketing materials unless confidentiality terms restrict this.",
    ],
  },
  {
    title: "9. Confidentiality and Data Protection",
    icon: FaLock,
    points: [
      "We treat client business information, project data, credentials, documents, and private communication with reasonable confidentiality.",
      "Clients should avoid sharing unnecessary sensitive information unless required for service delivery.",
      "Both parties should protect confidential information and use it only for the intended project or service purpose.",
      "Our handling of personal information is also explained in our Privacy Policy.",
    ],
  },
  {
    title: "10. Third-Party Services",
    icon: FaShieldAlt,
    points: [
      "Some services may depend on third-party providers such as hosting companies, domain registrars, payment gateways, SMS gateways, email services, APIs, analytics, maps, or cloud platforms.",
      "Business Hub BD is not responsible for downtime, pricing changes, policy changes, restrictions, data loss, or service issues caused by third-party providers.",
      "Clients are responsible for third-party fees unless the agreement states that Business Hub BD will manage them.",
    ],
  },
  {
    title: "11. Service Availability and Support",
    icon: FaExclamationTriangle,
    points: [
      "We work to keep our services reliable, but we do not guarantee uninterrupted, error-free, or always-available service.",
      "Maintenance, updates, server issues, third-party failures, internet problems, cyber incidents, or emergency fixes may affect availability.",
      "Support scope, response time, maintenance period, and support channels will depend on the selected package or written agreement.",
    ],
  },
  {
    title: "12. Limitation of Liability",
    icon: FaBalanceScale,
    points: [
      "Business Hub BD will not be liable for indirect, incidental, special, consequential, or business loss such as lost profit, lost revenue, lost data, or operational interruption.",
      "Our liability for any claim related to a service is limited to the amount paid by the client for that specific service, unless applicable law requires otherwise.",
      "Clients are responsible for maintaining their own business backups, compliance obligations, internal approvals, and operational decisions.",
    ],
  },
];


const getSectionId = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const termsMenuItems = [
  ...termsSections.map((section) => ({
    id: getSectionId(section.title),
    label: section.title,
  })),
  { id: "termination", label: "13. Termination" },
  { id: "changes-to-terms", label: "14. Changes to Terms" },
  { id: "contact-terms", label: "15. Contact" },
];

const quickRules = [
  "Use our website and software lawfully.",
  "Do not attempt unauthorized access.",
  "Do not misuse, copy, or resell our systems.",
  "Pay invoices on time based on the agreed terms.",
  "Provide accurate project information and feedback.",
  "Respect confidentiality and intellectual property.",
];

export default function TermsAndConditionsPage() {
  const [activeSection, setActiveSection] = useState(termsMenuItems[0].id);

  useEffect(() => {
    const hashId = window.location.hash.replace("#", "");

    if (termsMenuItems.some((item) => item.id === hashId)) {
      setActiveSection(hashId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection?.target?.id) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-135px 0px -58% 0px",
        threshold: [0.12, 0.25, 0.45, 0.7],
      }
    );

    termsMenuItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleMenuClick = (sectionId) => (event) => {
    event.preventDefault();
    setActiveSection(sectionId);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <main className="terms-font min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .terms-font {
          font-family: "Manrope", sans-serif;
        }

        .terms-sticky-menu {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .terms-sticky-menu::-webkit-scrollbar {
          display: none;
        }

        .brand-gradient {
          background: linear-gradient(135deg, #2563eb 0%, #4f46e5 52%, #7c3aed 100%);
        }

        .soft-card {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.96),
            0 24px 70px rgba(15, 23, 42, 0.07);
        }

        .premium-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transform: translateZ(0);
        }

        .premium-button::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 42%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.36),
            transparent
          );
          transform: translateX(-150%) skewX(-18deg);
          opacity: 0;
          transition:
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.22s ease;
          pointer-events: none;
        }

        .premium-button:hover::after {
          transform: translateX(260%) skewX(-18deg);
          opacity: 1;
        }
      `}</style>

      {/* Hero */}
      <section className="relative isolate bg-[#F8FAFC] px-5 pb-14 pt-28 sm:px-6 sm:pb-18 sm:pt-32 lg:px-8 lg:pb-20 lg:pt-36">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[-170px] top-24 h-[360px] w-[360px] rounded-full bg-[#2563EB]/12 blur-3xl" />
          <div className="absolute right-[-180px] top-16 h-[390px] w-[390px] rounded-full bg-[#7C3AED]/12 blur-3xl" />
          <div className="absolute bottom-[-200px] left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-white blur-3xl" />
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl"
        >
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#1D4ED8] shadow-[0_12px_28px_rgba(37,99,235,0.08)]">
              <FaFileContract />
              Terms & Conditions
            </div>

            <h1 className="text-4xl font-medium leading-[1.03] tracking-[-0.075em] text-[#07111F] sm:text-5xl lg:text-7xl">
              Terms and Conditions for Business Hub BD
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:text-lg">
              These Terms and Conditions explain the rules for using Business
              Hub websites, software systems, dashboards, IT services, project
              delivery, subscriptions, support, and related digital solutions.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#terms-details"
                className="premium-button brand-gradient inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_16px_34px_rgba(79,70,229,0.24)] transition hover:-translate-y-0.5 sm:w-auto"
              >
                Read Terms
                <FaArrowRight className="text-xs" />
              </a>

              <Link
                href="/privacy-policy"
                className="premium-button inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-7 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-[0_12px_26px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto"
              >
                Privacy Policy
              </Link>
            </div>

            <p className="mt-6 text-sm font-bold text-[#64748B]">
              Last updated: July 5, 2026
            </p>
          </div>
        </motion.div>
      </section>

      {/* Quick Rules */}
      <section className="px-5 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="soft-card rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
          >
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#1D4ED8]">
                  Simple Rules
                </p>
                <h2 className="text-2xl font-extrabold tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                  Use Business Hub BD services responsibly
                </h2>
              </div>

              <div className="brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl text-white shadow-[0_14px_30px_rgba(37,99,235,0.18)]">
                <FaCheckCircle />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {quickRules.map((rule) => (
                <div
                  key={rule}
                  className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                  <p className="text-sm font-bold leading-6 text-[#475569]">
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Terms Details */}
      <section
        id="terms-details"
        className="bg-[#F1F5F9] px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
          <aside className="terms-sticky-menu soft-card sticky top-[110px] hidden h-fit max-h-[calc(100vh-130px)] self-start overflow-y-auto rounded-[1.7rem] border border-white bg-white p-5 lg:block">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.24em] text-[#1D4ED8]">
              Terms Contents
            </p>

            <div className="grid gap-2">
              {termsMenuItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleMenuClick(item.id)}
                    className={`group flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                      isActive
                        ? "bg-[#1D4ED8] text-white shadow-[0_14px_28px_rgba(37,99,235,0.20)]"
                        : "text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition ${
                        isActive
                          ? "bg-white"
                          : "bg-[#CBD5E1] group-hover:bg-[#1D4ED8]"
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </aside>

          <div className="space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="soft-card rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
            >
              <p className="text-sm font-medium leading-7 text-[#64748B]">
                Business Hub BD is an IT solutions company that builds digital
                products and business systems for modern companies. These Terms
                apply to visitors, clients, registered users, subscribers, and
                anyone using our website, software, dashboards, communication
                channels, or services.
              </p>

              <p className="mt-4 text-sm font-medium leading-7 text-[#64748B]">
                This page is a professional website terms template. For strict
                legal compliance, especially for signed contracts, payment
                disputes, consumer rights, taxation, data protection, or
                international clients, review it with a qualified legal
                professional before publishing.
              </p>
            </motion.div>

            {termsSections.map((section, index) => {
              const Icon = section.icon;
              const sectionId = getSectionId(section.title);

              return (
                <motion.article
                  id={sectionId}
                  key={section.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ delay: index * 0.035, duration: 0.5 }}
                  className="soft-card scroll-mt-28 rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
                >
                  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl text-white shadow-[0_14px_30px_rgba(37,99,235,0.18)]">
                      <Icon />
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="grid gap-3">
                    {section.points.map((point) => (
                      <div
                        key={point}
                        className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                      >
                        <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                        <p className="text-sm font-medium leading-7 text-[#475569]">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.article>
              );
            })}

            <motion.article
              id="termination"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5 }}
              className="soft-card scroll-mt-28 rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl text-white shadow-[0_14px_30px_rgba(37,99,235,0.18)]">
                  <FaExclamationTriangle />
                </div>
                <h2 className="text-2xl font-extrabold tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                  13. Termination or Suspension
                </h2>
              </div>

              <div className="grid gap-3">
                {[
                  "Business Hub BD may suspend or terminate website access, software access, support, or services if a user violates these Terms.",
                  "Services may also be paused for unpaid invoices, harmful activity, unauthorized use, security threats, or misuse of company resources.",
                  "Clients may request cancellation based on the agreed contract, subscription, or service policy.",
                  "Termination does not remove the client's responsibility to pay due invoices, third-party costs, completed work, or agreed charges.",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                    <p className="text-sm font-medium leading-7 text-[#475569]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              id="changes-to-terms"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5 }}
              className="soft-card scroll-mt-28 rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl text-white shadow-[0_14px_30px_rgba(37,99,235,0.18)]">
                  <FaSyncAlt />
                </div>
                <h2 className="text-2xl font-extrabold tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                  14. Changes to These Terms
                </h2>
              </div>

              <p className="text-sm font-medium leading-7 text-[#64748B]">
                Business Hub BD may update these Terms from time to time to reflect
                service changes, legal requirements, business updates, or
                security improvements. The updated version will be posted on
                this page with a revised “Last updated” date. Continued use of
                our website or services after changes means you accept the
                updated Terms.
              </p>
            </motion.article>

            <motion.article
              id="contact-terms"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5 }}
              className="soft-card scroll-mt-28 overflow-hidden rounded-[1.8rem] border border-white bg-white"
            >
              <div className="brand-gradient p-6 text-white sm:p-8">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-white/78">
                  Contact Business Hub BD
                </p>

                <h2 className="text-3xl font-medium tracking-[-0.065em] sm:text-4xl">
                  Questions about these Terms?
                </h2>

                <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-white/82">
                  For service agreements, invoices, support, legal notices, or
                  terms-related questions, contact Business Hub BD using the details
                  below.
                </p>
              </div>

              <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
                <a
                  href="mailto:info@businesshubbd.com"
                  className="group flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#1D4ED8] hover:bg-white"
                >
                  <span className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white">
                    <FaEnvelope />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-[0.18em] text-[#64748B]">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      info@businesshubbd.com
                    </span>
                  </span>
                </a>

                <a
                  href="tel:+8801712244886"
                  className="group flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#1D4ED8] hover:bg-white"
                >
                  <span className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white">
                    <FaPhoneAlt />
                  </span>
                  <span>
                    <span className="block text-xs font-extrabold uppercase tracking-[0.18em] text-[#64748B]">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      +8801712-244886
                    </span>
                  </span>
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </main>
  );
}
