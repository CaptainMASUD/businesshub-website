"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaChevronDown,
  FaCloud,
  FaCode,
  FaCogs,
  FaDatabase,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaLaptopCode,
  FaLayerGroup,
  FaMobileAlt,
  FaPalette,
  FaPhoneAlt,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaShoppingCart,
  FaSyncAlt,
  FaUsers,
} from "react-icons/fa";
import {
  FaArrowTrendUp,
  FaCircleNodes,
  FaGaugeHigh,
  FaRegWindowMaximize,
} from "react-icons/fa6";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const websiteTypes = [
  {
    title: "Corporate Websites",
    desc: "Premium company websites that communicate trust, capability and a clear reason to choose your business.",
    icon: FaGlobe,
    meta: "Brand + credibility",
  },
  {
    title: "E-commerce",
    desc: "Conversion-focused storefronts with product management, checkout journeys, payment integration and scalable operations.",
    icon: FaShoppingCart,
    meta: "Sell + scale",
  },
  {
    title: "Custom Web Apps",
    desc: "Role-based portals, dashboards, booking systems, internal tools and business applications built around your workflow.",
    icon: FaLaptopCode,
    meta: "Workflow + automation",
  },
  {
    title: "Campaign Landing Pages",
    desc: "Fast, focused landing experiences, built to turn ad traffic into enquiries, demos, registrations or purchases.",
    icon: FaArrowTrendUp,
    meta: "Campaign + conversion",
  },
  {
    title: "Portals & Dashboards",
    desc: "Secure customer, employee, partner and management portals with clean information architecture and useful data views.",
    icon: FaLayerGroup,
    meta: "Access + insights",
  },
  {
    title: "Website Modernization",
    desc: "Rebuild slow, outdated or difficult-to-manage websites with a modern stack, better UX and stronger performance.",
    icon: FaSyncAlt,
    meta: "Rebuild + optimize",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    desc: "We map your goals, audience, content, competitors, integrations and the business outcome the website should create.",
    icon: FaSearch,
  },
  {
    number: "02",
    title: "Design",
    desc: "We turn strategy into page structure, user journeys, responsive UI and a visual system aligned with your brand.",
    icon: FaPalette,
  },
  {
    number: "03",
    title: "Build",
    desc: "Frontend, backend, CMS, database and integrations are developed with reusable components and a scalable architecture.",
    icon: FaCode,
  },
  {
    number: "04",
    title: "Validate",
    desc: "Responsive behavior, forms, content states, browser compatibility, accessibility and core user journeys are tested.",
    icon: FaCheckCircle,
  },
  {
    number: "05",
    title: "Launch",
    desc: "We configure deployment, analytics, search basics, monitoring and production settings for a controlled go-live.",
    icon: FaRocket,
  },
];

const deliveryPillars = [
  {
    title: "Built for people",
    desc: "Clear hierarchy, readable content, responsive layouts and journeys that feel simple on every device.",
    icon: FaUsers,
  },
  {
    title: "Built for speed",
    desc: "Lean components, optimized assets, modern rendering and performance-aware development from the beginning.",
    icon: FaGaugeHigh,
  },
  {
    title: "Built for growth",
    desc: "Reusable systems, structured content, integrations and architecture that can evolve with the business.",
    icon: FaCircleNodes,
  },
  {
    title: "Built to stay secure",
    desc: "Input validation, permission-aware architecture, safe data handling and sensible production security practices.",
    icon: FaShieldAlt,
  },
];

const stackGroups = [
  {
    title: "Experience layer",
    items: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    icon: FaRegWindowMaximize,
  },
  {
    title: "Application layer",
    items: ["Node.js", "REST APIs", "Authentication", "Business logic"],
    icon: FaCogs,
  },
  {
    title: "Data layer",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Structured content"],
    icon: FaDatabase,
  },
  {
    title: "Delivery layer",
    items: ["Cloud deployment", "CDN", "Analytics", "Monitoring"],
    icon: FaCloud,
  },
];

const outcomes = [
  { value: "Responsive", label: "Across desktop, tablet and mobile" },
  { value: "Scalable", label: "Built to support new pages and features" },
  { value: "Editable", label: "Content can be managed without rebuilding" },
  { value: "Measurable", label: "Ready for analytics and conversion tracking" },
];

const faqs = [
  {
    q: "Can you design and develop the complete website?",
    a: "Yes. The workflow can cover discovery, information architecture, UI/UX design, frontend development, backend or CMS development, integrations, testing and launch support.",
  },
  {
    q: "Can you rebuild an existing website without losing its business purpose?",
    a: "Yes. We can preserve the useful content and business logic while improving structure, user experience, responsiveness, maintainability and performance.",
  },
  {
    q: "Do you build websites that my team can update later?",
    a: "Yes. Depending on the project, we can connect a CMS or create manageable admin workflows so your team can update pages, products, articles, media or other structured content.",
  },
  {
    q: "Can the website connect with our CRM, ERP or third-party tools?",
    a: "Yes. Where APIs or integration options are available, the website can be connected with internal systems, payment gateways, analytics, marketing tools, CRM platforms and other services.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. Ongoing support can include updates, bug fixes, performance checks, content assistance, small improvements and future feature development based on the support plan.",
  },
];

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] ${
        dark
          ? "border-white/12 bg-white/7 text-white/70"
          : "border-[#DCE6F4] bg-white text-[#31527D] shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-[#8FB7FF]" : "bg-[#2563EB]"}`}
      />
      {children}
    </span>
  );
}

function BrowserExperience() {
  const bars = [38, 55, 46, 68, 58, 82, 73, 94];

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="absolute -left-12 top-16 -z-10 h-48 w-48 rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="absolute -right-10 bottom-4 -z-10 h-52 w-52 rounded-full bg-[#7C3AED]/10 blur-3xl" />

      <div className="overflow-hidden rounded-[1.75rem] border border-[#D7E2EF] bg-white shadow-[0_34px_90px_rgba(15,23,42,0.12)]">
        <div className="flex h-12 items-center justify-between border-b border-[#E5ECF4] bg-white px-4 sm:px-5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          </div>

          <div className="hidden h-7 w-[46%] items-center rounded-full border border-[#E5ECF5] bg-[#F8FAFC] px-3 text-[10px] font-semibold text-[#64748B] sm:flex">
            businesshubbd.com/your-next-website
          </div>

          <FaExternalLinkAlt className="text-xs text-[#94A3B8]" />
        </div>

        <div className="grid bg-[#F7F9FC] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="border-b border-[#E4ECF5] bg-[#0B1220] p-6 text-white sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/65">
              <FaBolt className="text-[#8FB7FF]" />
              Website system
            </div>

            <h3 className="mt-6 max-w-md text-3xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-4xl">
              Designed to look sharp. Built to work hard.
            </h3>

            <p className="mt-4 max-w-md text-sm font-medium leading-7 text-white/55">
              UI/UX, responsive components, business logic and conversion paths
              working together in one maintainable website.
            </p>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {[
                "Responsive system",
                "Fast interaction",
                "Clear conversion paths",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-3"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#9FC0FF]">
                    <FaCheckCircle className="text-xs" />
                  </span>
                  <span className="text-xs font-semibold text-white/75">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DDE7F2] bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:col-span-2 sm:p-5">
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
                      Conversion flow
                    </p>
                    <p className="mt-1 text-lg font-bold tracking-[-0.035em] text-[#0F172A] sm:text-xl">
                      Visit → Trust → Action
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                    <FaArrowTrendUp />
                  </div>
                </div>

                <div className="mt-5 flex h-24 items-end gap-1.5">
                  {bars.map((height, index) => (
                    <span
                      key={`${height}-${index}`}
                      style={{ height: `${height}%` }}
                      className="block flex-1 rounded-t-md bg-gradient-to-t from-[#1D4ED8] to-[#8BB4FF]"
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#DDE7F2] bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                  <FaGaugeHigh />
                </div>
                <p className="mt-4 text-xl font-bold tracking-[-0.04em] text-[#0F172A]">
                  Fast
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-5 text-[#64748B]">
                  Performance-aware development
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE7F2] bg-white p-4 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#7C3AED]">
                  <FaMobileAlt />
                </div>
                <p className="mt-4 text-xl font-bold tracking-[-0.04em] text-[#0F172A]">
                  Fluid
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-5 text-[#64748B]">
                  Responsive across every screen
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DDE7F2] bg-[#0E1729] p-4 text-white shadow-[0_14px_30px_rgba(15,23,42,0.08)] sm:col-span-2 sm:p-5">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.15em] text-white/45">
                  <span>Component system</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div className="mt-3 grid gap-x-8 gap-y-1 font-mono text-[10px] leading-5 text-white/60 sm:grid-cols-2">
                  <p>
                    <span className="text-[#8FB7FF]">const</span> experience ={" "}
                    <span className="text-[#D8B4FE]">build</span>({`{`}
                  </p>
                  <p>
                    strategy: <span className="text-[#86EFAC]">true</span>,
                  </p>
                  <p>
                    responsive: <span className="text-[#86EFAC]">true</span>,
                  </p>
                  <p>
                    scalable: <span className="text-[#86EFAC]">true</span> {`}`}
                    );
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ item, index, active, setActive }) {
  const isOpen = active === index;

  return (
    <div className="border-b border-[#DCE5EF] last:border-b-0">
      <button
        type="button"
        onClick={() => setActive(isOpen ? -1 : index)}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-base font-bold tracking-[-0.025em] text-[#0F172A] sm:text-lg">
          {item.q}
        </span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
            isOpen
              ? "rotate-180 border-[#2563EB] bg-[#2563EB] text-white"
              : "border-[#CBD5E1] bg-white text-[#475569]"
          }`}
        >
          <FaChevronDown className="text-xs" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 pr-12 text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function WebsiteClient() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="website-page min-h-screen overflow-x-hidden bg-[#F7F9FC] text-[#0F172A]">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        .website-page {
          font-family: inherit;
        }

        .web-grid {
          background-image:
            linear-gradient(rgba(37, 99, 235, 0.045) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(37, 99, 235, 0.045) 1px,
              transparent 1px
            );
          background-size: 34px 34px;
        }

        .dot-field {
          background-image: radial-gradient(
            rgba(37, 99, 235, 0.24) 1px,
            transparent 1px
          );
          background-size: 18px 18px;
        }

        .premium-action {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transform: translateZ(0);
        }

        .premium-action::after {
          content: "";
          position: absolute;
          inset: 0 auto 0 -42%;
          width: 34%;
          transform: skewX(-18deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );
          transition: transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .premium-action:hover::after {
          transform: translateX(430%) skewX(-18deg);
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b border-[#DDE6F0] bg-[#F8FAFD] px-5 pb-16 pt-[102px] sm:px-6 sm:pb-20 sm:pt-[112px] lg:px-8 lg:pb-24 lg:pt-[118px]">
        <div className="web-grid absolute inset-0 -z-20 opacity-65" />
        <div className="absolute -left-28 top-12 -z-10 h-80 w-80 rounded-full bg-[#2563EB]/9 blur-[100px]" />
        <div className="absolute right-[-8rem] top-[-5rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-[#8B5CF6]/9 blur-[120px]" />
        <div className="dot-field absolute right-[5%] top-[14%] -z-10 h-36 w-36 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58 }}
            className="mx-auto max-w-4xl text-center"
          >
            <SectionLabel>Website Development</SectionLabel>

            <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.7rem,5.2vw,4.9rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-[#0A1322]">
              Websites built to look sharp
              <span className="block text-[#2563EB]">
                and move business forward.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[15px] font-medium leading-7 text-[#53657B] sm:text-lg sm:leading-8">
              We combine strategy, UI/UX and modern development to create fast,
              responsive and scalable websites built around real business goals.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="premium-action inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_40px_rgba(37,99,235,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:w-auto sm:text-base"
              >
                Start a Website Project
                <FaArrowRight className="text-xs" />
              </a>

              <a
                href="#capabilities"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#CBD8E7] bg-white/95 px-7 py-3.5 text-sm font-bold text-[#0F172A] shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] sm:w-auto sm:text-base"
              >
                Explore Capabilities
                <FaLayerGroup className="text-xs" />
              </a>
            </div>

            <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#DCE5EF] pt-5">
              {[
                "UI/UX + development",
                "Responsive by default",
                "Launch & support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-bold text-[#617286] sm:text-sm"
                >
                  <FaCheckCircle className="shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="mt-10 sm:mt-12 lg:mt-14">
            <BrowserExperience />
          </div>
        </div>
      </section>

      {/* OUTCOME STRIP */}
      <section className="border-b border-[#DDE6F0] bg-white px-5 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#E3EAF2] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {outcomes.map((item, index) => (
            <motion.div
              key={item.value}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="px-2 py-7 sm:px-6 lg:px-8"
            >
              <p className="text-xl font-bold tracking-[-0.04em] text-[#0F172A]">
                {item.value}
              </p>
              <p className="mt-2 text-xs font-semibold leading-5 text-[#6B7B8F]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section
        id="capabilities"
        className="bg-[#F7F9FC] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel>What we build</SectionLabel>
              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
                Websites built for real business goals.
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="max-w-2xl text-base font-medium leading-8 text-[#617286] lg:justify-self-end"
            >
              The right website depends on what your business needs it to do. We
              shape the experience, technology and content structure around that
              goal instead of forcing every project into the same template.
            </motion.p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {websiteTypes.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.05, duration: 0.48 }}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-[#DDE6F0] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.045)] transition duration-300 hover:-translate-y-1.5 hover:border-[#BFD3ED] hover:shadow-[0_26px_60px_rgba(15,23,42,0.08)] sm:p-7"
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-[5rem] bg-[#F1F6FF] transition duration-300 group-hover:scale-110" />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F172A] text-lg text-white shadow-[0_12px_24px_rgba(15,23,42,0.16)] transition duration-300 group-hover:bg-[#2563EB]">
                        <Icon />
                      </div>
                      <span className="rounded-full border border-[#DCE6F2] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7B8F]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="mt-8 text-2xl font-bold tracking-[-0.045em] text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm font-medium leading-7 text-[#64748B]">
                      {item.desc}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-[#E5ECF4] pt-5">
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8A98AA]">
                        Business Hub BD
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E0EC] text-[#0F172A] transition duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                        <FaArrowRight className="text-xs" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESIGN + BUILD SYSTEM */}
      <section className="overflow-hidden border-y border-[#DDE6F0] bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div className="absolute -left-20 top-14 h-52 w-52 rounded-full bg-[#2563EB]/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-[#D8E3EF] bg-[#F8FAFD] p-3 shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
              <div className="overflow-hidden rounded-[1.55rem] border border-[#E1E9F2] bg-white">
                <div className="flex items-center justify-between border-b border-[#E5ECF4] px-5 py-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8B99AA]">
                      Design system
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F172A]">
                      A reusable interface language
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="h-8 w-8 rounded-full bg-[#0F172A]" />
                    <span className="h-8 w-8 rounded-full bg-[#2563EB]" />
                    <span className="h-8 w-8 rounded-full bg-[#E8EEF7]" />
                  </div>
                </div>

                <div className="grid gap-px bg-[#E6EDF5] sm:grid-cols-[0.82fr_1.18fr]">
                  <div className="bg-white p-5">
                    <p className="text-xs font-bold text-[#0F172A]">
                      Components
                    </p>
                    <div className="mt-5 space-y-3">
                      {[
                        "Navigation",
                        "Hero",
                        "Service card",
                        "CTA",
                        "Form",
                        "Footer",
                      ].map((item, index) => (
                        <div
                          key={item}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-semibold ${
                            index === 2
                              ? "border-[#B8CFF1] bg-[#F2F7FF] text-[#2563EB]"
                              : "border-[#E3EAF2] bg-[#FAFBFD] text-[#637386]"
                          }`}
                        >
                          <span>{item}</span>
                          <span
                            className={`h-2 w-2 rounded-full ${index === 2 ? "bg-[#2563EB]" : "bg-[#CBD5E1]"}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] p-5">
                    <div className="rounded-2xl border border-[#DDE6F0] bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
                      <div className="h-2.5 w-16 rounded-full bg-[#CBD5E1]" />
                      <div className="mt-4 h-8 w-[78%] rounded-lg bg-[#0F172A]" />
                      <div className="mt-2 h-8 w-[58%] rounded-lg bg-[#0F172A]" />
                      <div className="mt-5 space-y-2">
                        <div className="h-2.5 w-full rounded-full bg-[#E8EEF5]" />
                        <div className="h-2.5 w-[84%] rounded-full bg-[#E8EEF5]" />
                        <div className="h-2.5 w-[68%] rounded-full bg-[#E8EEF5]" />
                      </div>
                      <div className="mt-5 flex gap-2">
                        <div className="h-9 w-28 rounded-full bg-[#2563EB]" />
                        <div className="h-9 w-24 rounded-full border border-[#D7E1EC] bg-white" />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-[#DDE6F0] bg-white p-4">
                        <FaMobileAlt className="text-[#2563EB]" />
                        <p className="mt-6 text-xs font-bold text-[#0F172A]">
                          Responsive rules
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#DDE6F0] bg-[#0F172A] p-4 text-white">
                        <FaCode className="text-[#8FB7FF]" />
                        <p className="mt-6 text-xs font-bold">Reusable code</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.08, duration: 0.65 }}
            className="max-w-xl lg:justify-self-end"
          >
            <SectionLabel>Design meets engineering</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
              Design and development, built as one system.
            </h2>
            <p className="mt-6 text-base font-medium leading-8 text-[#617286]">
              A strong website is a connected product: visual hierarchy,
              content, reusable components, responsive behavior, forms, data,
              integrations and deployment all need to work together.
            </p>

            <div className="mt-8 space-y-4">
              {[
                [
                  "UI/UX with implementation in mind",
                  "Layouts are designed around real responsive behavior and reusable components.",
                ],
                [
                  "Content that supports the journey",
                  "Page structure is shaped around what visitors need to understand and do next.",
                ],
                [
                  "Development that can evolve",
                  "The codebase is organized so new pages, sections and integrations are easier to add.",
                ],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="grid grid-cols-[38px_1fr] gap-4 border-t border-[#E1E8F0] pt-4 first:border-t-0 first:pt-0"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
                    <FaCheckCircle className="text-sm" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] sm:text-base">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium leading-6 text-[#6A7A8D]">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="bg-[#0A1220] px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel dark>Our process</SectionLabel>
              <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
                A clear path from idea to launch.
              </h2>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="max-w-2xl text-base font-medium leading-8 text-white/55 lg:justify-self-end"
            >
              Each phase is connected to the next, so design decisions stay
              practical, development stays aligned with the approved experience,
              and launch does not become a last-minute handoff.
            </motion.p>
          </div>

          <div className="mt-14 border-y border-white/10">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: index * 0.045, duration: 0.5 }}
                  className={`group grid gap-5 py-7 sm:grid-cols-[74px_1fr_1.15fr_50px] sm:items-center ${
                    index > 0 ? "border-t border-white/10" : ""
                  }`}
                >
                  <span className="text-sm font-bold text-[#86ABF7]">
                    {step.number}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#8FB7FF] transition group-hover:border-[#2563EB]/60 group-hover:bg-[#2563EB]/15">
                      <Icon />
                    </span>
                    <h3 className="text-xl font-bold tracking-[-0.035em] text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm font-medium leading-6 text-white/48">
                    {step.desc}
                  </p>
                  <FaArrowRight className="hidden justify-self-end text-sm text-white/25 transition duration-300 group-hover:translate-x-1 group-hover:text-[#8FB7FF] sm:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUALITY PILLARS */}
      <section className="bg-[#F7F9FC] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <SectionLabel>Quality by design</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
              Quality built into every website.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-8 text-[#617286]">
              Good UI is only one layer. We also plan for responsiveness, speed,
              maintainability, content growth and sensible security practices.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {deliveryPillars.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  className="rounded-[1.65rem] border border-[#DCE6F0] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-lg text-[#2563EB]">
                    <Icon />
                  </div>
                  <h3 className="mt-7 text-xl font-bold tracking-[-0.04em] text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-7 text-[#68798C]">
                    {item.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="border-y border-[#DDE6F0] bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <SectionLabel>Technology stack</SectionLabel>
              <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
                Modern technology. Practical choices.
              </h2>
              <p className="mt-6 text-base font-medium leading-8 text-[#617286]">
                We choose technology around the project requirements,
                maintainability and integration needs—not simply because a
                framework is fashionable.
              </p>
              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#2563EB] transition hover:gap-4"
              >
                Discuss your stack
                <FaArrowRight className="text-xs" />
              </a>
            </motion.div>

            <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-[#DCE6F0] bg-[#DCE6F0] sm:grid-cols-2">
              {stackGroups.map((group, index) => {
                const Icon = group.icon;

                return (
                  <motion.article
                    key={group.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ delay: index * 0.06, duration: 0.5 }}
                    className="bg-[#F9FBFD] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
                        <Icon />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9AA7B6]">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold tracking-[-0.035em] text-[#0F172A]">
                      {group.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#DDE6F0] bg-white px-3 py-1.5 text-[11px] font-bold text-[#617286]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#DDE6F0] bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
              Questions before we start.
            </h2>
            <p className="mt-6 text-base font-medium leading-8 text-[#617286]">
              If your project has unusual requirements, integrations or a
              specific workflow, we can shape the scope around it.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="border-y border-[#DCE5EF]"
          >
            {faqs.map((item, index) => (
              <FaqItem
                key={item.q}
                item={item}
                index={index}
                active={activeFaq}
                setActive={setActiveFaq}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        id="contact"
        className="border-t border-[#E2E8F0] bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] border border-[#DCE6F0] bg-white px-6 py-12 shadow-[0_24px_70px_rgba(15,23,42,0.07)] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
        >
          <div className="web-grid absolute inset-0 opacity-[0.18]" />
          <div className="absolute -right-20 -top-36 h-80 w-80 rounded-full bg-[#DBEAFE]/70 blur-[90px]" />
          <div className="absolute -bottom-36 left-[18%] h-72 w-72 rounded-full bg-[#EDE9FE]/60 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionLabel>Start your website project</SectionLabel>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0A1322] sm:text-4xl lg:text-5xl">
                Build a website ready for what comes next.
              </h2>
              <p className="mt-6 max-w-2xl text-base font-medium leading-8 text-[#617286]">
                Tell us what the website needs to achieve. We can help shape the
                structure, user experience, technology and launch plan around
                that goal.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href="mailto:info@businesshubbd.com"
                className="premium-action inline-flex items-center justify-center gap-3 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_38px_rgba(37,99,235,0.20)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <FaEnvelope />
                Email Us
              </a>
              <a
                href="tel:+8801712244886"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-7 py-3.5 text-sm font-bold text-[#334155] shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <FaPhoneAlt />
                +8801712-244886
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
