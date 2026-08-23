"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCookieBite,
  FaDatabase,
  FaEnvelope,
  FaFileContract,
  FaLock,
  FaPhoneAlt,
  FaShieldAlt,
  FaUserCheck,
  FaUserShield,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

const policySections = [
  {
    title: "1. Information We Collect",
    icon: FaDatabase,
    points: [
      "Basic identity information such as name, business name, phone number, email address, and contact details.",
      "Account information such as username, login details, role, profile data, and workspace preferences.",
      "Project information shared with us, including business requirements, files, documents, messages, feedback, and support requests.",
      "Technical information such as IP address, browser type, device information, pages visited, usage logs, and security activity.",
      "Payment or billing-related information where required for service quotation, invoice processing, or subscription management.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    icon: FaUserCheck,
    points: [
      "To provide, operate, maintain, and improve Business Hub BD services, websites, dashboards, software systems, and support.",
      "To create accounts, manage access, verify users, respond to inquiries, and communicate project updates.",
      "To understand your business requirements and deliver ERP, CRM, POS, payroll, accounting, website, or custom software solutions.",
      "To send important service notices, security updates, billing information, and administrative messages.",
      "To improve user experience, system performance, product quality, reporting, analytics, and customer support.",
    ],
  },
  {
    title: "3. Data Security",
    icon: FaLock,
    points: [
      "We use reasonable administrative, technical, and organizational safeguards to protect personal and business information.",
      "Access to information is limited to authorized team members or service providers who need it for business purposes.",
      "We work to protect data against unauthorized access, misuse, loss, alteration, disclosure, or destruction.",
      "No online service is completely risk-free, but we continuously improve our security practices to reduce risk.",
    ],
  },
  {
    title: "4. Sharing of Information",
    icon: FaUserShield,
    points: [
      "We do not sell your personal information.",
      "We may share information with trusted service providers who help us operate hosting, analytics, communication, payment, or support services.",
      "We may disclose information when required by law, legal process, government request, or to protect our rights, users, and services.",
      "If Business Hub BD is involved in a merger, acquisition, restructuring, or asset transfer, relevant data may be transferred with appropriate safeguards.",
    ],
  },
  {
    title: "5. Cookies and Tracking",
    icon: FaCookieBite,
    points: [
      "Our website may use cookies or similar technologies to improve site performance, remember preferences, and understand visitor behavior.",
      "Analytics tools may help us measure traffic, page performance, and user interaction so we can improve our services.",
      "You can control cookies through your browser settings, but disabling cookies may affect some website features.",
    ],
  },
  {
    title: "6. Data Retention",
    icon: FaFileContract,
    points: [
      "We keep information only as long as necessary for business, legal, security, accounting, support, or service delivery purposes.",
      "Project-related records may be retained to maintain service history, provide support, resolve disputes, and improve future work.",
      "When information is no longer required, we take reasonable steps to delete, anonymize, or securely store it according to our internal process.",
    ],
  },
];


const getSectionId = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const policyMenuItems = [
  ...policySections.map((section) => ({
    id: getSectionId(section.title),
    label: section.title,
  })),
  { id: "your-rights", label: "7. Your Rights" },
  { id: "contact-privacy", label: "8. Contact" },
];

const rights = [
  "Request access to your personal information.",
  "Ask us to correct inaccurate or incomplete information.",
  "Request deletion of information where legally and operationally possible.",
  "Object to certain processing activities or request limited use of your data.",
  "Withdraw consent where processing is based on consent.",
  "Contact us for privacy questions, complaints, or data requests.",
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState(policyMenuItems[0].id);

  useEffect(() => {
    const hashId = window.location.hash.replace("#", "");

    if (policyMenuItems.some((item) => item.id === hashId)) {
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

    policyMenuItems.forEach((item) => {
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
    <main className="policy-font min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .policy-font {
          font-family: "Manrope", sans-serif;
        }

        .policy-sticky-menu {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .policy-sticky-menu::-webkit-scrollbar {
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
              <FaShieldAlt />
              Privacy Policy
            </div>

            <h1 className="text-4xl font-medium leading-[1.03] tracking-[-0.075em] text-[#07111F] sm:text-5xl lg:text-7xl">
              Privacy Policy for Business Hub BD
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:text-lg">
              This Privacy Policy explains how Business Hub BD collects, uses,
              protects, and manages information when clients, visitors, and
              users interact with our website, software, support, and digital
              services.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#policy-details"
                className="premium-button brand-gradient inline-flex w-full items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_16px_34px_rgba(79,70,229,0.24)] transition hover:-translate-y-0.5 sm:w-auto"
              >
                Read Policy
                <FaArrowRight className="text-xs" />
              </a>

              <Link
                href="/contact"
                className="premium-button inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-7 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-[0_12px_26px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto"
              >
                Contact Us
              </Link>
            </div>

            <p className="mt-6 text-sm font-bold text-[#64748B]">
              Last updated: July 5, 2026
            </p>
          </div>
        </motion.div>
      </section>

      {/* Summary */}
      <section className="px-5 pb-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {[
            {
              title: "We protect client data",
              text: "We follow secure handling practices for business, project, and account information.",
              icon: FaLock,
            },
            {
              title: "We do not sell data",
              text: "Personal information is not sold to advertisers or third parties.",
              icon: FaShieldAlt,
            },
            {
              title: "You control your requests",
              text: "You can contact us for privacy, correction, access, or deletion requests.",
              icon: FaUserCheck,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="soft-card rounded-[1.55rem] border border-white bg-white p-5"
              >
                <div className="brand-gradient mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-lg text-white shadow-[0_12px_28px_rgba(37,99,235,0.18)]">
                  <Icon />
                </div>
                <h2 className="text-lg font-extrabold tracking-[-0.045em] text-[#0F172A]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm font-medium leading-6 text-[#64748B]">
                  {item.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Policy Details */}
      <section
        id="policy-details"
        className="bg-[#F1F5F9] px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
          <aside className="policy-sticky-menu soft-card sticky top-[110px] hidden h-fit max-h-[calc(100vh-130px)] self-start overflow-y-auto rounded-[1.7rem] border border-white bg-white p-5 lg:block">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.24em] text-[#1D4ED8]">
              Policy Contents
            </p>

            <div className="grid gap-2">
              {policyMenuItems.map((item) => {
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
                Business Hub BD provides IT solutions, software development,
                websites, ERP, CRM, POS, payroll, accounting systems, digital
                automation, and related support services. By using our website or
                services, you agree to the practices described in this Privacy
                Policy.
              </p>

              <p className="mt-4 text-sm font-medium leading-7 text-[#64748B]">
                This policy is written as a professional website policy template.
                For strict legal compliance in your operating country or client
                region, review it with a qualified legal professional before
                publishing.
              </p>
            </motion.div>

            {policySections.map((section, index) => {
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
                  transition={{ delay: index * 0.04, duration: 0.5 }}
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
              id="your-rights"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5 }}
              className="soft-card scroll-mt-28 rounded-[1.8rem] border border-white bg-white p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="brand-gradient flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl text-white shadow-[0_14px_30px_rgba(37,99,235,0.18)]">
                  <FaUserShield />
                </div>
                <h2 className="text-2xl font-extrabold tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                  7. Your Privacy Rights
                </h2>
              </div>

              <p className="mb-5 text-sm font-medium leading-7 text-[#64748B]">
                Depending on your location and the services you use, you may
                have certain rights regarding your personal information. You may
                contact us to:
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {rights.map((right) => (
                  <div
                    key={right}
                    className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                    <p className="text-sm font-bold leading-6 text-[#475569]">
                      {right}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article
              id="contact-privacy"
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
                  Questions about this Privacy Policy?
                </h2>

                <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-white/82">
                  For privacy requests, data questions, or support concerns,
                  contact Business Hub BD using the details below.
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
