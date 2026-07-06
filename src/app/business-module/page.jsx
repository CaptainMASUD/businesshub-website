"use client";

import React, { useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { getModuleId } from "@/utils/businessModules";
import {
  FaArrowRight,
  FaCalculator,
  FaCashRegister,
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaComments,
  FaFileInvoiceDollar,
  FaHandshake,
  FaLayerGroup,
  FaMoneyBillWave,
  FaShoppingCart,
  FaTasks,
  FaTruckLoading,
  FaUserCheck,
  FaUsers,
  FaUsersCog,
  FaWallet,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const modules = [
  {
    title: "CRM",
    icon: FaUsersCog,
    accent: "#1D4ED8",
    features: [
      "Lead capture",
      "Lead assignment",
      "Lead source tracking",
      "Customer profiles",
      "Contact history",
      "Follow-up reminders",
      "Call notes",
      "Meeting schedule",
      "Sales pipeline",
      "Deal stage tracking",
      "Customer status",
      "Prospect segmentation",
      "Activity timeline",
      "Next action tracking",
      "Team activity",
      "Lost lead reason",
      "Conversion reports",
      "CRM summary",
    ],
  },
  {
    title: "Sales",
    icon: FaFileInvoiceDollar,
    accent: "#2563EB",
    features: [
      "Sales orders",
      "Invoice creation",
      "Payment records",
      "Customer due",
      "Partial payment",
      "Receipts",
      "Discounts",
      "Sales returns",
      "Product sales",
      "Service sales",
      "Sales person tracking",
      "Order approval",
      "Delivery note",
      "Sales tax/VAT",
      "Daily sales summary",
      "Customer sales history",
      "Outstanding amount",
      "Sales reports",
    ],
  },
  {
    title: "Inventory & POS",
    icon: FaCashRegister,
    accent: "#0F172A",
    features: [
      "Product management",
      "Category setup",
      "Brand setup",
      "Unit setup",
      "Barcode support",
      "POS checkout",
      "Stock in/out",
      "Low stock alerts",
      "Branch stock",
      "Warehouse stock",
      "Purchase stock-in",
      "Sales stock-out",
      "Stock adjustment",
      "Stock transfer",
      "Return stock",
      "Damaged stock",
      "Opening stock",
      "Inventory valuation",
      "Inventory reports",
    ],
  },
  {
    title: "Purchase",
    icon: FaShoppingCart,
    accent: "#1E40AF",
    features: [
      "Supplier records",
      "Supplier contact",
      "Purchase orders",
      "Purchase bills",
      "Product receiving",
      "Supplier payments",
      "Partial payment",
      "Purchase due tracking",
      "Supplier balance",
      "Supplier statement",
      "Purchase returns",
      "Reorder planning",
      "Purchase approval",
      "Purchase tax/VAT",
      "Stock update",
      "Purchase history",
      "Purchase expense link",
      "Purchase reports",
    ],
  },
  {
    title: "Team Management",
    icon: FaUsers,
    accent: "#334155",
    features: [
      "Employee profiles",
      "Employee ID",
      "Department setup",
      "Position setup",
      "Joining details",
      "Employment type",
      "Employee documents",
      "Emergency contact",
      "Contact details",
      "Reporting manager",
      "Work status",
      "Active/inactive employee",
      "Employee search",
      "Team directory",
      "Employee timeline",
      "Department reports",
      "Position reports",
      "Team reports",
    ],
  },
  {
    title: "Attendance & Leave",
    icon: FaUserCheck,
    accent: "#1D4ED8",
    features: [
      "Daily attendance",
      "Check-in/out",
      "Manual attendance",
      "Biometric support",
      "App/web attendance",
      "Card punch support",
      "Late tracking",
      "Late charge",
      "Early leave",
      "Absent records",
      "Absent charge",
      "Leave requests",
      "Casual leave",
      "Sick leave",
      "Paid leave",
      "Unpaid leave",
      "Weekly holiday",
      "Holiday calendar",
      "Leave approval",
      "Attendance reports",
    ],
  },
  {
    title: "Payroll",
    icon: FaWallet,
    accent: "#0F172A",
    features: [
      "Basic salary",
      "Salary structure",
      "Job/rank based salary",
      "Negotiable salary setup",
      "Bonus",
      "Overtime",
      "Sales commission",
      "Leave pay",
      "Late deduction",
      "Absent deduction",
      "Requirement deduction",
      "Tax deduction",
      "Transport deduction",
      "Food deduction",
      "Medical deduction",
      "Loan deduction",
      "Net salary",
      "Salary sheet",
      "Payslips",
      "Payroll reports",
    ],
  },
  {
    title: "Accounting",
    icon: FaCalculator,
    accent: "#1E40AF",
    features: [
      "Income entries",
      "Expense entries",
      "CRM lead payment",
      "Additional income",
      "Employee salary expense",
      "Office rent expense",
      "Transport expense",
      "Medical expense",
      "Food expense",
      "Tax expense",
      "Loan tracking",
      "Buy/purchase expense",
      "Monthly service expense",
      "Invoices",
      "Receivables",
      "Payables",
      "Profit & loss",
      "General ledger",
      "Journal entries",
      "Trial balance",
      "Balance sheet",
      "Cash flow",
      "Accounting reports",
    ],
  },
  {
    title: "Service",
    icon: FaHandshake,
    accent: "#2563EB",
    features: [
      "Service list",
      "Service category",
      "Client services",
      "Service requests",
      "Assigned person",
      "Service status",
      "Priority",
      "Service timeline",
      "Support notes",
      "Renewal date",
      "Service invoice",
      "Service cost",
      "Service contract",
      "Client feedback",
      "Service follow-up",
      "Service reminder",
      "Work completion",
      "Service reports",
    ],
  },
  {
    title: "Task & Project",
    icon: FaTasks,
    accent: "#334155",
    features: [
      "Project list",
      "Task assignment",
      "Subtasks",
      "Task checklist",
      "Priority",
      "Deadlines",
      "Status tracking",
      "Comments",
      "Attachments",
      "Team workload",
      "Progress update",
      "Time tracking",
      "Project milestone",
      "Project discussion",
      "Task reminder",
      "Task approval",
      "Overdue tasks",
      "Project reports",
    ],
  },
  {
    title: "Reports",
    icon: FaChartLine,
    accent: "#1D4ED8",
    features: [
      "Dashboard overview",
      "Sales reports",
      "Inventory reports",
      "Purchase reports",
      "Expense reports",
      "Payroll reports",
      "Attendance reports",
      "Leave reports",
      "CRM reports",
      "Accounting reports",
      "Service reports",
      "Task reports",
      "Employee reports",
      "Profit summary",
      "Due summary",
      "Stock summary",
      "Customer summary",
      "Supplier summary",
      "Monthly summary",
      "Business summary",
    ],
  },
];

const quickBenefits = [
  {
    title: "Core business modules",
    icon: FaLayerGroup,
  },
  {
    title: "Simple feature view",
    icon: FaClipboardCheck,
  },
  {
    title: "Clear module flow",
    icon: FaTruckLoading,
  },
];

export default function BusinessModulesSection() {
  const scrollToModule = useCallback((targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const handleModuleClick = useCallback(
    (title) => {
      scrollToModule(getModuleId(title));
    },
    [scrollToModule]
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const targetId =
      params.get("module") || window.location.hash.replace(/^#/, "");

    if (!targetId) return;

    const scrollFrame = requestAnimationFrame(() => {
      scrollToModule(targetId);
    });

    return () => cancelAnimationFrame(scrollFrame);
  }, [scrollToModule]);

  return (
    <section
      id="modules"
      className="site-font overflow-hidden bg-[#F8FAFC] px-5 py-20 text-[#0F172A] sm:px-6 sm:py-24 lg:px-8"
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        .site-font {
          font-family: "Manrope", sans-serif;
        }

        .brand-gradient {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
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
            rgba(255, 255, 255, 0.34),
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

        .soft-card {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.96),
            0 24px 60px rgba(15, 23, 42, 0.06);
        }

        .module-line {
          background: linear-gradient(
            180deg,
            transparent 0%,
            #bfdbfe 16%,
            #1d4ed8 50%,
            #bfdbfe 84%,
            transparent 100%
          );
        }

        .module-section-anchor {
          scroll-margin-top: 110px;
        }

        @media (max-width: 767px) {
          .module-section-anchor {
            scroll-margin-top: 92px;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-12 max-w-4xl text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8] sm:text-sm">
            Business Modules
          </p>

          <h2 className="text-3xl font-medium leading-tight tracking-[-0.065em] text-[#0F172A] sm:text-5xl lg:text-6xl">
            Core modules with more useful features
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
            Each module now shows more clear core features, while keeping the layout clean and easy to scan.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="soft-card mb-12 rounded-[2rem] border border-white bg-white p-4"
        >
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <button
                  key={module.title}
                  type="button"
                  onClick={() => handleModuleClick(module.title)}
                  className="group cursor-pointer rounded-[1.35rem] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-[#1D4ED8] hover:bg-white focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/10"
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-xl text-white shadow-[0_12px_26px_rgba(15,23,42,0.12)] transition group-hover:scale-105"
                    style={{ backgroundColor: module.accent }}
                  >
                    <Icon />
                  </div>

                  <h3 className="text-base font-extrabold tracking-[-0.04em] text-[#0F172A]">
                    {module.title}
                  </h3>

                  <p className="mt-2 text-xs font-bold text-[#1D4ED8]">
                    {module.features.length} core features
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="relative space-y-8 lg:space-y-10">
          <div className="module-line absolute left-6 top-8 hidden h-[calc(100%-64px)] w-px lg:block" />

          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.article
                id={getModuleId(module.title)}
                key={module.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.5 }}
                className="module-section-anchor relative lg:pl-20"
              >
                <div className="hidden lg:absolute lg:left-0 lg:top-7 lg:flex lg:h-12 lg:w-12 lg:items-center lg:justify-center lg:rounded-full lg:border lg:border-[#DBEAFE] lg:bg-white lg:text-sm lg:font-extrabold lg:text-[#1D4ED8] lg:shadow-[0_12px_24px_rgba(15,23,42,0.06)]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="soft-card grid gap-5 rounded-[2rem] border border-white bg-white p-5 sm:p-6 lg:grid-cols-[0.55fr_1.45fr] lg:items-center">
                  <div className="rounded-[1.55rem] bg-[#F8FAFC] p-6">
                    <div
                      className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl text-2xl text-white shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
                      style={{ backgroundColor: module.accent }}
                    >
                      <Icon />
                    </div>

                    <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8] shadow-[0_8px_18px_rgba(15,23,42,0.04)]">
                      Module {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-5 text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl">
                      {module.title}
                    </h3>
                  </div>

                  <div>
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#1D4ED8]">
                        Core Features
                      </p>

                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1.5 text-xs font-extrabold text-[#1D4ED8]">
                        {module.features.length} Items
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {module.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex min-h-[54px] items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-bold text-[#475569] transition hover:border-[#1D4ED8] hover:bg-white"
                        >
                          <FaCheckCircle className="shrink-0 text-[#1D4ED8]" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="soft-card mt-12 flex flex-col gap-6 rounded-[2rem] border border-white bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#1D4ED8]">
              Modular Software
            </p>

            <h3 className="text-2xl font-medium tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
              Start simple, then connect more modules as needed.
            </h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {quickBenefits.map((item) => {
                const Icon = item.icon;

                return (
                  <span
                    key={item.title}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-extrabold text-[#475569]"
                  >
                    <Icon className="text-[#1D4ED8]" />
                    {item.title}
                  </span>
                );
              })}
            </div>
          </div>

          <a
            href="#contact"
            className="premium-button brand-gradient inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(37,99,235,0.18)] transition hover:-translate-y-0.5 sm:w-auto"
          >
            Request Demo
            <FaArrowRight className="text-sm" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
