"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaArrowRight,
  FaBoxes,
  FaBullhorn,
  FaCashRegister,
  FaChartLine,
  FaCheckCircle,
  FaCloud,
  FaDatabase,
  FaLaptopCode,
  FaMobileAlt,
  FaPuzzlePiece,
  FaShoppingCart,
  FaUsersCog,
  FaWallet,
} from "react-icons/fa";
import { getBusinessModuleHref } from "@/utils/businessModules";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const heroImageUrl =
  "https://res.cloudinary.com/dkics2hr2/image/upload/v1782939593/ChatGPT_Image_Jul_2_2026_02_53_46_AM_xhf4ys.png";

const services = [
  {
    title: "ERP System",
    desc: "A complete business management software for departments, users, reports, approvals, inventory, finance and daily operations.",
    category: "Business Software",
    image:
      "https://images.pexels.com/photos/3182833/pexels-photo-3182833.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaDatabase,
  },
  {
    title: "POS System",
    desc: "A smart point-of-sale system for billing, sales, barcode, invoice management, daily reports and retail store control.",
    category: "Retail Software",
    image:
      "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaCashRegister,
  },
  {
    title: "Custom CRM",
    desc: "A customer relationship system for lead management, customer records, communication tracking and sales team activity.",
    category: "Sales Software",
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaUsersCog,
  },
  {
    title: "HR & Payroll System",
    desc: "A ready HR and payroll software for employee records, attendance, leave, salary calculation and payroll reports.",
    category: "HR Software",
    image:
      "https://images.pexels.com/photos/7821485/pexels-photo-7821485.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaWallet,
  },
  {
    title: "Inventory System",
    desc: "A clean inventory management system for stock, purchase, supplier, branch inventory, product movement and reports.",
    category: "Stock Software",
    image:
      "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaBoxes,
  },
  {
    title: "Web Development",
    desc: "Professional business websites with clean UI, responsive design, service pages, contact flow and strong presentation.",
    category: "Website Service",
    image:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaLaptopCode,
  },
  {
    title: "Mobile App",
    desc: "Mobile app solutions for business operations, customers, service access, dashboard viewing and mobile-first workflows.",
    category: "App Service",
    image:
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaMobileAlt,
  },
  {
    title: "eCommerce System",
    desc: "A complete online selling platform with products, carts, orders, customer accounts, admin panel and payment-ready flow.",
    category: "Commerce Software",
    image:
      "https://images.pexels.com/photos/5632401/pexels-photo-5632401.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaShoppingCart,
  },
  {
    title: "Social Media Marketing",
    desc: "Digital marketing support for brand presence, campaign planning, content promotion and social media growth.",
    category: "Marketing Service",
    image:
      "https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1200",
    icon: FaBullhorn,
  },
];

const softwareModules = [
  {
    name: "ERP System",
    desc: "Departments, reports, approvals and operations.",
    icon: FaDatabase,
  },
  {
    name: "POS System",
    desc: "Billing, sales, invoices and retail reports.",
    icon: FaCashRegister,
  },
  {
    name: "Custom CRM",
    desc: "Leads, customers, follow-ups and pipeline.",
    icon: FaUsersCog,
  },
  {
    name: "HR & Payroll",
    desc: "Salary, attendance, leave and employee records.",
    icon: FaWallet,
  },
  {
    name: "Inventory System",
    desc: "Stock, purchase, branches and product reports.",
    icon: FaBoxes,
  },
  {
    name: "eCommerce System",
    desc: "Products, carts, orders and online selling.",
    icon: FaShoppingCart,
  },
];

export default function ServicesPage() {
  const [selectedModules, setSelectedModules] = useState([
    "ERP System",
    "POS System",
    "Custom CRM",
  ]);

  const selectedModuleDetails = useMemo(() => {
    return softwareModules.filter((module) =>
      selectedModules.includes(module.name)
    );
  }, [selectedModules]);

  const toggleModule = (moduleName) => {
    setSelectedModules((prev) =>
      prev.includes(moduleName)
        ? prev.filter((item) => item !== moduleName)
        : [...prev, moduleName]
    );
  };

  return (
    <main className="services-font min-h-screen overflow-hidden bg-[#F4F3FF] text-[#111827]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .services-font {
          font-family: "Manrope", sans-serif;
        }

        .premium-border {
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.88),
            inset 0 0 0 5px rgba(255, 255, 255, 0.46),
            0 18px 40px rgba(79, 70, 229, 0.09);
        }

        .service-card-shadow {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.96),
            inset 0 -1px 0 rgba(79, 70, 229, 0.05),
            0 22px 54px rgba(79, 70, 229, 0.1);
        }

        .shine-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .shine-button::before {
          content: "";
          position: absolute;
          inset: -2px;
          z-index: -1;
          background: linear-gradient(
            115deg,
            transparent 0%,
            transparent 34%,
            rgba(255, 255, 255, 0.9) 45%,
            transparent 57%,
            transparent 100%
          );
          transform: translateX(-130%) skewX(-18deg);
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .shine-button:hover::before {
          transform: translateX(130%) skewX(-18deg);
        }
      `}</style>

      {/* Hero Image Section */}
      <section className="px-5 pb-12 pt-28 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="premium-border mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#DDD6FE] bg-[#F8F7FF] p-2"
        >
          <div className="overflow-hidden rounded-[1.55rem] border border-white/80 bg-white">
            <img
              src={heroImageUrl}
              alt="Business Hub BD Services"
              className="h-auto w-full object-cover"
              loading="eager"
            />
          </div>
        </motion.div>
      </section>

      <section className="px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header After Hero */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mx-auto mb-12 max-w-5xl text-center"
          >
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#4F46E5] shadow-[0_10px_28px_rgba(79,70,229,0.08)]">
              <FaCloud className="text-[#6D28D9]" />
              Business Hub BD
            </div>

            <h2 className="text-4xl font-medium leading-tight tracking-[-0.07em] text-[#111827] sm:text-5xl lg:text-6xl">
              Our Services
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base font-medium leading-7 text-[#64748B]">
              ERP | POS | Custom CRM | HR & Payroll | Inventory | Web
              Development | Mobile App | eCommerce | Social Media Marketing
            </p>
          </motion.div>

          {/* Service Cards */}
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              const moduleHref = getBusinessModuleHref(service.title);

              return (
                <motion.article
                  key={service.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  className="premium-border group relative block overflow-hidden rounded-[1.55rem] border border-[#DDD6FE] bg-[#F8F7FF] p-2 text-left transition duration-300 hover:-translate-y-1"
                >
                  {moduleHref && (
                    <Link
                      href={moduleHref}
                      className="absolute inset-0 z-10"
                      aria-label={`View ${service.title} module details`}
                    />
                  )}

                  <div className="service-card-shadow flex h-full flex-col overflow-hidden rounded-[1.2rem] border border-white/80 bg-white">
                    <div className="relative h-[235px] overflow-hidden bg-[#EDE9FE]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                      />

                      <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#6D28D9] shadow-[0_12px_26px_rgba(79,70,229,0.18)]">
                        <Icon />
                      </div>

                      <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold text-[#4F46E5] shadow-[0_10px_22px_rgba(15,23,42,0.12)]">
                        {service.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h2 className="text-xl font-extrabold leading-snug tracking-[-0.045em] text-[#111827]">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm font-medium leading-6 text-[#64748B]">
                        {service.desc}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-[#EDE9FE] pt-5">
                        <span className="rounded-full bg-[#EEF2FF] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#4F46E5]">
                          Service
                        </span>

                        {moduleHref ? (
                          <span className="shine-button flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE9FE] bg-[#F8F7FF] text-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_12px_28px_rgba(79,70,229,0.13)] transition group-hover:bg-[#4F46E5] group-hover:text-white">
                            <FaArrowRight className="-rotate-45 text-sm transition group-hover:rotate-0" />
                          </span>
                        ) : (
                          <a
                            href="/contact"
                            className="shine-button flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE9FE] bg-[#F8F7FF] text-[#4F46E5] shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_12px_28px_rgba(79,70,229,0.13)] transition hover:bg-[#4F46E5] hover:text-white"
                            aria-label={`Request demo for ${service.title}`}
                          >
                            <FaArrowRight className="-rotate-45 text-sm transition group-hover:rotate-0" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Software Module Picker */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="premium-border mt-16 rounded-[2rem] border border-[#DDD6FE] bg-[#F8F7FF] p-2"
          >
            <div className="rounded-[1.55rem] border border-white/80 bg-white p-6 shadow-[0_22px_54px_rgba(79,70,229,0.09)] sm:p-8 lg:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#EEF2FF] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#4F46E5]">
                    <FaPuzzlePiece className="text-[#6D28D9]" />
                    Software Module Picker
                  </div>

                  <h2 className="text-3xl font-medium leading-tight tracking-[-0.065em] text-[#111827] sm:text-4xl lg:text-5xl">
                    Pick the software modules you need.
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
                    Select only the software systems your business needs now.
                    You can start with ERP, POS, CRM, HR, inventory or
                    eCommerce and add more later.
                  </p>
                </div>

                <div className="rounded-[1.35rem] border border-[#DDD6FE] bg-[#F4F3FF] p-5 text-center lg:min-w-[190px]">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl text-[#4F46E5] shadow-[0_12px_26px_rgba(79,70,229,0.11)]">
                    <FaPuzzlePiece />
                  </div>
                  <p className="mt-3 text-3xl font-extrabold tracking-[-0.065em] text-[#111827]">
                    {selectedModules.length}
                  </p>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#64748B]">
                    Selected Software
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {softwareModules.map((module) => {
                  const Icon = module.icon;
                  const selected = selectedModules.includes(module.name);

                  return (
                    <button
                      key={module.name}
                      type="button"
                      onClick={() => toggleModule(module.name)}
                      className={`group rounded-[1.25rem] border p-4 text-left transition hover:-translate-y-0.5 ${
                        selected
                          ? "border-[#A78BFA] bg-[#EEF2FF] shadow-[0_14px_28px_rgba(79,70,229,0.12)]"
                          : "border-[#EDE9FE] bg-[#F8F7FF] hover:border-[#C4B5FD] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition ${
                            selected
                              ? "bg-[#4F46E5] text-white"
                              : "bg-white text-[#4F46E5]"
                          }`}
                        >
                          <Icon />
                        </span>

                        <span>
                          <span className="flex items-center gap-2 text-sm font-extrabold text-[#111827]">
                            {module.name}
                            {selected && (
                              <FaCheckCircle className="text-xs text-[#6D28D9]" />
                            )}
                          </span>
                          <span className="mt-1 block text-xs font-medium leading-5 text-[#64748B]">
                            {module.desc}
                          </span>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[1.35rem] border border-[#EDE9FE] bg-[#F8F7FF] p-5">
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#6D28D9]">
                        Your Selected Software
                      </p>

                      <span className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#4F46E5] shadow-[0_8px_18px_rgba(79,70,229,0.08)]">
                        {selectedModules.length} Selected
                      </span>
                    </div>

                    <div className="mt-4 flex max-w-full flex-wrap gap-2">
                      {selectedModuleDetails.length > 0 ? (
                        selectedModuleDetails.map((module) => {
                          const Icon = module.icon;

                          return (
                            <span
                              key={module.name}
                              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#DDD6FE] bg-white px-3 py-2 text-xs font-bold text-[#475569]"
                            >
                              <Icon className="shrink-0 text-[#4F46E5]" />
                              <span className="truncate">{module.name}</span>
                            </span>
                          );
                        })
                      ) : (
                        <span className="text-sm font-semibold text-[#64748B]">
                          Select at least one software module.
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-start border-t border-[#EDE9FE] pt-5 sm:justify-end">
                  <Link
                    href="/contact"
                    className="shine-button inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-[#4F46E5] px-7 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#4338CA] sm:w-auto sm:min-w-[170px]"
                  >
                    Request Demo
                    <FaArrowRight className="shrink-0 text-xs" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </section>
    </main>
  );
}
