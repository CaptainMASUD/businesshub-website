"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaDatabase,
  FaLaptopCode,
  FaUsersCog,
  FaCashRegister,
  FaCalculator,
  FaBoxes,
  FaShieldAlt,
  FaRocket,
  FaHandshake,
  FaQuoteLeft,
  FaStar,
  FaPhoneAlt,
  FaEnvelope,
  FaChevronLeft,
  FaChevronRight,
  FaBullseye,
  FaChartLine,
  FaTag,
  FaCloud,
  FaUsers,
  FaLayerGroup,
} from "react-icons/fa";
import { FaRegFaceSmileBeam } from "react-icons/fa6";
import araTechnologiesLogo from "@/collaboration/ara_technologies_logo-removebg-preview.png";
import bbcfLogo from "@/collaboration/BBCF-removebg-preview.png";
import bcrcLogo from "@/collaboration/BCRC-removebg-preview.png";
import etlLogo from "@/collaboration/ETL-removebg-preview.png";
import footmarkLogo from "@/collaboration/Footmark-removebg-preview.png";
import genAirLogo from "@/collaboration/Gen_Air-removebg-preview.png";
import genexLogo from "@/collaboration/Genex-logo-removebg-preview.png";
import genevicHealthLogo from "@/collaboration/Genevic_Health-removebg-preview.png";
import medhaConstructionLogo from "@/collaboration/Medha_Constraction_Logo-removebg-preview.png";
import muktiLogo from "@/collaboration/Mukti-removebg-preview.png";
import salamShippingLogo from "@/collaboration/Salam_Shipping-removebg-preview.png";
import vogueLogo from "@/collaboration/Vogue-removebg-preview.png";
import { getBusinessModuleHref } from "@/utils/businessModules";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const heroImageUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/f_auto,q_auto,w_1920/v1782927971/ChatGPT_Image_Jul_1_2026_11_44_44_PM_jxqeqr.png";

const animatedWords = [
  "ERP Systems",
  "CRM Software",
  "Inventory POS",
  "Payroll Suite",
  "Accounting Tools",
  "Custom Websites",
];

const heroMarqueeItems = [
  { name: "ERP Systems", icon: FaDatabase },
  { name: "CRM Growth", icon: FaUsersCog },
  { name: "Inventory POS", icon: FaCashRegister },
  { name: "Accounting", icon: FaCalculator },
  { name: "Web Design", icon: FaLaptopCode },
  { name: "Automation", icon: FaRocket },
];

const businessHighlights = [
  {
    title: "Plan Smart Systems",
    desc: "We understand your workflow first, then design the right digital solution.",
    icon: FaBullseye,
  },
  {
    title: "Build Clean Software",
    desc: "Modern dashboards, smooth features, and practical tools for daily operations.",
    icon: FaLaptopCode,
  },
  {
    title: "Support Business Growth",
    desc: "Reliable support, scalable structure, and automation for long-term growth.",
    icon: FaRocket,
  },
];

const services = [
  {
    title: "ERP Solutions",
    desc: "Manage departments, users, approvals, reports, and operations from one connected platform.",
    icon: FaDatabase,
    accent: "#1D4ED8",
  },
  {
    title: "CRM Systems",
    desc: "Track leads, customers, follow-ups, pipelines, reminders, and sales team activity.",
    icon: FaUsersCog,
    accent: "#0F172A",
  },
  {
    title: "Inventory & POS",
    desc: "Control sales, stock, barcode, billing, branches, purchases, and daily reports.",
    icon: FaCashRegister,
    accent: "#2563EB",
  },
  {
    title: "Payroll Software",
    desc: "Automate salary, attendance, employee records, HR tasks, and payroll reporting.",
    icon: FaHandshake,
    accent: "#0F172A",
  },
  {
    title: "Accounting Solutions",
    desc: "Manage invoices, expenses, ledgers, cash flow, due payments, and financial summaries.",
    icon: FaCalculator,
    accent: "#1E40AF",
  },
  {
    title: "Website Design",
    desc: "Build fast, premium business websites with clean UI and strong conversion focus.",
    icon: FaLaptopCode,
    accent: "#334155",
  },
];

const clientLogos = [
  { name: "ARA Technologies", image: araTechnologiesLogo },
  { name: "BBCF", image: bbcfLogo },
  { name: "BCRC", image: bcrcLogo },
  { name: "ETL", image: etlLogo },
  { name: "Footmark", image: footmarkLogo },
  { name: "Gen Air", image: genAirLogo },
  { name: "Genex", image: genexLogo },
  { name: "Genevic Health", image: genevicHealthLogo },
  { name: "Medha Construction", image: medhaConstructionLogo },
  { name: "Mukti", image: muktiLogo },
  { name: "Salam Shipping", image: salamShippingLogo },
  { name: "Vogue", image: vogueLogo },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "৳2,500",
    period: "/month",
    desc: "Built for small teams taking their first step into digital growth.",
    button: "Get Started",
    features: [
      "Lead management",
      "Customer database",
      "Follow-up reminders",
      "Basic sales pipeline",
      "Monthly performance report",
    ],
  },
  {
    name: "Pro",
    price: "৳5,000",
    period: "/month",
    desc: "Perfect for growing teams needing automation and sales momentum.",
    button: "Get Started",
    popular: true,
    features: [
      "Multi-channel CRM workflow",
      "Sales pipeline automation",
      "Team member access",
      "Task and activity tracking",
      "Advanced dashboard",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Tailored for established companies seeking custom digital systems.",
    button: "Get Started",
    features: [
      "Custom business workflow",
      "Advanced analytics dashboards",
      "Role-based permissions",
      "API and third-party integration",
      "Team training integration",
      "Dedicated support",
    ],
  },
];

function formatPlanPrice(price) {
  const value = String(price || "")
    .trim()
    .replace(/^à§³/, "৳")
    .replace(/^Tk\.?\s*/i, "৳");

  if (!value || value.includes("৳") || value.toLowerCase() === "custom") {
    return value;
  }

  if (/^[\d,]+(?:\.\d+)?$/.test(value)) {
    return `৳${value}`;
  }

  return value;
}

function parsePlanAmount(price) {
  const raw = String(price || "")
    .trim()
    .replace(/^à§³/, "")
    .replace(/^৳/, "")
    .replace(/^Tk\.?\s*/i, "")
    .replace(/,/g, "");

  const value = Number(raw);

  return Number.isFinite(value) ? value : null;
}

function formatCurrencyAmount(amount) {
  return `৳${Math.round(amount).toLocaleString("en-US")}`;
}

function getPlanDisplayPrice(plan, billing) {
  if (billing === "monthly") {
    return {
      price: formatPlanPrice(plan.price),
      period: plan.period,
    };
  }

  if (plan.yearlyPrice) {
    return {
      price: formatPlanPrice(plan.yearlyPrice),
      period: plan.yearlyPeriod || "/year",
    };
  }

  const monthlyAmount = parsePlanAmount(plan.price);

  if (monthlyAmount === null) {
    return {
      price: formatPlanPrice(plan.price),
      period: plan.yearlyPeriod || "",
    };
  }

  return {
    price: formatCurrencyAmount(monthlyAmount * 12 * 0.7),
    period: plan.yearlyPeriod || "/year",
  };
}

function normalizePlanPrice(price) {
  return String(price || "")
    .trim()
    .replace(/^Ã Â§Â³/, "\u09F3")
    .replace(/^à§³/, "\u09F3")
    .replace(/^৳/, "\u09F3")
    .replace(/^Tk\.?\s*/i, "\u09F3");
}

function parsePlanNumericAmount(price) {
  const raw = String(price || "")
    .trim()
    .replace(/^Ã Â§Â³/, "")
    .replace(/^à§³/, "")
    .replace(/^৳/, "")
    .replace(/^Tk\.?\s*/i, "")
    .replace(/,/g, "");
  const value = Number(raw);

  return Number.isFinite(value) ? value : null;
}

function getFormattedPlanPrice(price) {
  const value = normalizePlanPrice(price);

  if (!value || value.includes("\u09F3") || value.toLowerCase() === "custom") {
    return value;
  }

  return /^[\d,]+(?:\.\d+)?$/.test(value) ? `\u09F3${value}` : value;
}

function getPlanYearlyAmount(plan) {
  const yearlyAmount = parsePlanNumericAmount(plan.yearlyPrice);

  if (yearlyAmount !== null) {
    return yearlyAmount;
  }

  const monthlyAmount = parsePlanNumericAmount(plan.price);

  return monthlyAmount === null ? null : monthlyAmount * 12 * 0.7;
}

function getPlanDiscountPercent(plan) {
  const monthlyAmount = parsePlanNumericAmount(plan.price);
  const yearlyAmount = getPlanYearlyAmount(plan);

  if (monthlyAmount === null || yearlyAmount === null) {
    return 0;
  }

  const fullYearAmount = monthlyAmount * 12;

  if (!fullYearAmount || yearlyAmount >= fullYearAmount) {
    return 0;
  }

  return Math.round(((fullYearAmount - yearlyAmount) / fullYearAmount) * 100);
}

function getYearlyDiscountLabel(plans) {
  const discounts = plans
    .map((plan) => getPlanDiscountPercent(plan))
    .filter((discount) => discount > 0);

  if (!discounts.length) {
    return "";
  }

  const uniqueDiscounts = [...new Set(discounts)];
  const maxDiscount = Math.max(...discounts);

  return uniqueDiscounts.length === 1
    ? `${maxDiscount}% off`
    : `Up to ${maxDiscount}% off`;
}

function getVisiblePlanPrice(plan, billing) {
  if (billing === "monthly") {
    return {
      price: getFormattedPlanPrice(plan.price),
      period: plan.period,
    };
  }

  const yearlyAmount = getPlanYearlyAmount(plan);

  if (yearlyAmount !== null) {
    return {
      price: `\u09F3${Math.round(yearlyAmount).toLocaleString("en-US")}`,
      period: plan.yearlyPeriod || "/year",
    };
  }

  return {
    price: getFormattedPlanPrice(plan.price),
    period: plan.yearlyPeriod || "",
  };
}

function CountUpNumber({
  value = 100,
  prefix = "",
  suffix = "%",
  duration = 1200,
  className = "",
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const numberRef = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const target = Number(value) || 0;
    const element = numberRef.current;

    if (!element) return;

    const runCounter = () => {
      if (hasStarted.current) return;
      hasStarted.current = true;

      const startTime = performance.now();

      const animate = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setDisplayValue(Math.round(target * easedProgress));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(target);
        }
      };

      requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCounter();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={numberRef} className={className}>
      {prefix}
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const problemCards = [
  {
    title: "Manual business process?",
    desc: "Paper-based work slows your team and makes daily operation harder to control.",
    tag: "Workflow",
    image:
      "https://images.pexels.com/photos/7691722/pexels-photo-7691722.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "No clear sales reports?",
    desc: "Without clean dashboards, business decisions become slow and confusing.",
    tag: "Reports",
    image:
      "https://images.pexels.com/photos/5831666/pexels-photo-5831666.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Poor inventory tracking?",
    desc: "Stock mistakes create loss, wrong billing, and weak branch control.",
    tag: "Inventory",
    image:
      "https://images.pexels.com/photos/7691706/pexels-photo-7691706.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Slow customer follow-up?",
    desc: "Missed calls, delayed replies, and lost leads reduce your sales conversion.",
    tag: "CRM",
    image:
      "https://images.pexels.com/photos/7691726/pexels-photo-7691726.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Payroll calculation mistakes?",
    desc: "Manual salary, attendance, and HR records can create costly errors.",
    tag: "Payroll",
    image:
      "https://images.pexels.com/photos/7698799/pexels-photo-7698799.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Disconnected business tools?",
    desc: "Separate tools make your operation harder to manage as your company grows.",
    tag: "Automation",
    image:
      "https://images.pexels.com/photos/7691730/pexels-photo-7691730.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const chooseUs = [
  {
    title: "Built Around Your Business",
    desc: "We design software based on your real workflow, not random templates.",
    label: "Custom workflow",
    number: "01",
    icon: FaBoxes,
  },
  {
    title: "Secure & Reliable",
    desc: "Your users, data, reports, and business records stay protected.",
    label: "Protected system",
    number: "02",
    icon: FaShieldAlt,
  },
  {
    title: "Launch Ready Solution",
    desc: "Clean UI, practical features, and smooth delivery for your team.",
    label: "Ready to use",
    number: "03",
    icon: FaRocket,
  },
];

const reviews = [
  {
    name: "Rahman Traders",
    role: "Retail Business",
    text: "Business Hub helped us manage sales, stock, and reports from one clean dashboard.",
  },
  {
    name: "Prime Distribution",
    role: "Distribution Company",
    text: "Their CRM planning improved our team workflow and reduced manual work.",
  },
  {
    name: "Urban Mart",
    role: "POS & Inventory Client",
    text: "The POS and inventory system made our daily operation much faster.",
  },
];

const HeroWordAnimation = React.memo(function HeroWordAnimation() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWord((prev) => (prev + 1) % animatedWords.length);
    }, 2300);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={animatedWords[activeWord]}
        initial={{ y: 18, opacity: 0, filter: "blur(8px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        exit={{ y: -18, opacity: 0, filter: "blur(8px)" }}
        transition={{
          duration: 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="hero-animated-word hero-word-gradient font-extrabold"
      >
        {animatedWords[activeWord]}
      </motion.span>
    </AnimatePresence>
  );
});

const HeroSection = React.memo(function HeroSection() {
  return (
    <section
      className="relative min-h-[620px] overflow-hidden bg-cover bg-center bg-no-repeat px-5 pb-8 pt-[96px] sm:min-h-[660px] sm:px-6 sm:pt-[108px] lg:min-h-[700px] lg:px-8 lg:pt-[112px]"
      style={{ backgroundImage: `url(${heroImageUrl})` }}
    >
      <div className="relative z-10 mx-auto flex min-h-[470px] w-full max-w-7xl items-center justify-center">
        <div className="mx-auto max-w-6xl text-center">
         

          <h1 className="hero-title-readable mx-auto max-w-7xl whitespace-normal text-center text-[2.3rem] font-semibold leading-[0.98] tracking-[-0.075em] text-[#07111F] sm:text-[3.8rem] lg:whitespace-nowrap lg:text-[5rem] xl:text-[5.35rem]">
            Build smarter business with
          </h1>

          <div className="mt-2 flex justify-center">
            <span className="hero-word-frame">
              <HeroWordAnimation />
            </span>
          </div>

          <p className="hero-copy-readable mx-auto mt-6 max-w-2xl text-center text-base font-bold leading-8 text-[#1E293B] sm:text-lg">
            Business Hub creates ERP, CRM, POS, payroll, accounting and custom
            website systems that help companies manage operations with clarity,
            speed and better control.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="premium-button brand-gradient blue-glow inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#60A5FA]/40 px-7 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 sm:w-auto sm:text-base"
            >
              Book Free Demo
              <FaArrowRight className="text-sm" />
            </a>

            <a
              href="#services"
              className="premium-button inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#D8E2F0] bg-white/88 px-7 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-[0_14px_28px_rgba(15,23,42,0.10)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto sm:text-base"
            >
              View Services
              <FaLayerGroup className="text-sm" />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-marquee relative z-10 mx-auto mt-3 w-full max-w-7xl overflow-hidden rounded-full border border-white/70 bg-white/54 px-4 py-3 shadow-[0_16px_40px_rgba(15,23,42,0.05)] backdrop-blur-md">
        <div className="hero-marquee-track">
          {[...heroMarqueeItems, ...heroMarqueeItems].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={`${item.name}-${index}`}
                className="flex shrink-0 items-center gap-2.5 text-[#0F172A]"
              >
                <Icon className="text-xl text-[#1D4ED8] sm:text-2xl" />
                <span className="text-lg font-extrabold tracking-[-0.05em] sm:text-xl">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

const ProblemCarousel = React.memo(function ProblemCarousel() {
  const scrollerRef = useRef(null);
  const normalizeRaf = useRef(null);
  const dragRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });

  const problemTrackCards = useMemo(
    () => [...problemCards, ...problemCards, ...problemCards],
    []
  );

  const getOneSetWidth = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    return scroller.scrollWidth / 3;
  }, []);

  const normalizeInfiniteScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const oneSetWidth = getOneSetWidth();
    if (!oneSetWidth) return;

    if (scroller.scrollLeft < oneSetWidth * 0.5) {
      scroller.scrollLeft += oneSetWidth;
    } else if (scroller.scrollLeft > oneSetWidth * 1.5) {
      scroller.scrollLeft -= oneSetWidth;
    }
  }, [getOneSetWidth]);

  const setInitialPosition = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const oneSetWidth = getOneSetWidth();
    if (!oneSetWidth) return;

    scroller.scrollLeft = oneSetWidth;
  }, [getOneSetWidth]);

  useEffect(() => {
    const firstFrame = requestAnimationFrame(() => {
      const secondFrame = requestAnimationFrame(setInitialPosition);
      return () => cancelAnimationFrame(secondFrame);
    });

    const handleResize = () => {
      requestAnimationFrame(setInitialPosition);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(firstFrame);
      window.removeEventListener("resize", handleResize);
      if (normalizeRaf.current) cancelAnimationFrame(normalizeRaf.current);
    };
  }, [setInitialPosition]);

  const handleScroll = useCallback(() => {
    if (normalizeRaf.current) return;

    normalizeRaf.current = requestAnimationFrame(() => {
      normalizeRaf.current = null;
      normalizeInfiniteScroll();
    });
  }, [normalizeInfiniteScroll]);

  const getCardStep = useCallback(() => {
    const scroller = scrollerRef.current;
    const firstCard = scroller?.querySelector("[data-problem-card]");
    if (!scroller || !firstCard) return 320;

    const styles = window.getComputedStyle(scroller);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "20") || 20;

    return firstCard.getBoundingClientRect().width + gap;
  }, []);

  const slideProblem = useCallback(
    (direction) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      scroller.scrollBy({
        left: direction * getCardStep(),
        behavior: "smooth",
      });

      window.setTimeout(normalizeInfiniteScroll, 520);
    },
    [getCardStep, normalizeInfiniteScroll]
  );

  const handlePointerDown = useCallback((event) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    dragRef.current = {
      isDown: true,
      startX: event.clientX,
      scrollLeft: scroller.scrollLeft,
    };

    scroller.classList.add("is-dragging");

    if (event.pointerType === "mouse") {
      scroller.setPointerCapture?.(event.pointerId);
    }
  }, []);

  const handlePointerMove = useCallback((event) => {
    const scroller = scrollerRef.current;
    if (!scroller || !dragRef.current.isDown) return;

    const distance = event.clientX - dragRef.current.startX;
    scroller.scrollLeft = dragRef.current.scrollLeft - distance;
  }, []);

  const endPointerDrag = useCallback((event) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    dragRef.current.isDown = false;
    scroller.classList.remove("is-dragging");

    if (event?.pointerType === "mouse") {
      scroller.releasePointerCapture?.(event.pointerId);
    }

    normalizeInfiniteScroll();
  }, [normalizeInfiniteScroll]);

  return (
    <section className="overflow-hidden bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8] sm:text-sm">
              The Problem
            </p>

            <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-5xl">
              What stops business growth
            </h2>

            <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              These common gaps slow companies down before they move to a proper
              digital system.
            </p>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => slideProblem(-1)}
              className="premium-button flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              aria-label="Previous problem"
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={() => slideProblem(1)}
              className="premium-button brand-gradient flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)] transition hover:scale-105"
              aria-label="Next problem"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointerDrag}
          onPointerCancel={endPointerDrag}
          onPointerLeave={endPointerDrag}
          className="problem-carousel-scroll hide-scrollbar"
        >
          {problemTrackCards.map((item, index) => (
            <article
              data-problem-card
              key={`${item.title}-${index}`}
              className="problem-carousel-card group overflow-hidden rounded-[1.65rem] border border-[#E6EDF6] bg-white transition duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[220px] overflow-hidden bg-[#EEF3F8]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="problem-card-image h-full w-full object-cover transition duration-700"
                  loading="lazy"
                  draggable="false"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#1D4ED8] px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_20px_rgba(37,99,235,0.18)]">
                  {item.tag}
                </span>
              </div>

              <div className="bg-white p-5">
                <div className="mb-4 h-1 w-10 rounded-full bg-[#1D4ED8]" />

                <h3 className="text-xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

export default function HomePage() {
  const [billing, setBilling] = useState("monthly");
  const [plans, setPlans] = useState(pricingPlans);
  const yearlyDiscountLabel = getYearlyDiscountLabel(plans);

  useEffect(() => {
    async function loadPlans() {
      try {
        const response = await fetch("/api/plans");
        const data = await response.json();

        if (response.ok && data.plans?.length) {
          setPlans(data.plans);
        }
      } catch {
        setPlans(pricingPlans);
      }
    }

    loadPlans();
  }, []);

  return (
    <main className="site-font min-h-screen overflow-hidden bg-[#F8FAFC] text-[#0F172A]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .site-font {
          font-family: "Manrope", sans-serif;
        }

        .brand-gradient {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
        }

        .hero-word-gradient {
          background: linear-gradient(
            135deg,
            #1d4ed8 0%,
            #2563eb 36%,
            #4f46e5 66%,
            #7c3aed 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .premium-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transform: translateZ(0);
        }

        .premium-button::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.16),
            rgba(255, 255, 255, 0)
          );
          transition: opacity 0.28s ease;
          pointer-events: none;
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

        .premium-button:hover::before {
          opacity: 1;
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

        .blue-glow {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.32),
            0 14px 28px rgba(37, 99, 235, 0.22);
        }

        .pricing-border {
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.92),
            inset 0 0 0 5px rgba(255, 255, 255, 0.45),
            0 18px 44px rgba(15, 23, 42, 0.08);
        }

        .hero-word-frame {
          position: relative;
          display: inline-flex;
          width: min(82vw, 700px);
          height: clamp(3.2rem, 5.4vw, 5.7rem);
          vertical-align: middle;
          align-items: center;
          justify-content: center;
        }

        .hero-animated-word {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(2.75rem, 5.45vw, 5.6rem);
          line-height: 0.94;
          letter-spacing: -0.075em;
          white-space: nowrap;
          will-change: transform, opacity, filter;
          backface-visibility: hidden;
          transform: translateZ(0);
          filter: drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75))
            drop-shadow(0 14px 30px rgba(37, 99, 235, 0.26));
        }

        .hero-title-readable {
          text-shadow:
            0 2px 0 rgba(255, 255, 255, 0.84),
            0 18px 36px rgba(255, 255, 255, 0.62),
            0 14px 36px rgba(15, 23, 42, 0.1);
        }

        .hero-copy-readable {
          text-shadow:
            0 1px 0 rgba(255, 255, 255, 0.86),
            0 12px 30px rgba(255, 255, 255, 0.76);
        }

        .hero-marquee {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 12%,
            black 88%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 12%,
            black 88%,
            transparent
          );
        }

        .hero-marquee-track {
          display: flex;
          width: max-content;
          gap: 52px;
          animation: heroMarquee 24s linear infinite;
          will-change: transform;
        }

        @keyframes heroMarquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .problem-carousel-scroll {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          overflow-y: hidden;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          overscroll-behavior-x: contain;
          touch-action: pan-x;
          cursor: grab;
          padding-bottom: 2px;
          user-select: none;
          -webkit-overflow-scrolling: touch;
        }

        .problem-carousel-scroll.is-dragging {
          cursor: grabbing;
          scroll-snap-type: none;
          scroll-behavior: auto;
        }

        .problem-carousel-card {
          flex: 0 0 calc((100% - 60px) / 4);
          scroll-snap-align: start;
          scroll-snap-stop: always;
          box-shadow: 0 12px 34px rgba(15, 23, 42, 0.035);
          transform: translateZ(0);
          backface-visibility: hidden;
          contain: paint;
        }


        .client-logo-image,
        .problem-card-image {
          opacity: 1;
          filter: grayscale(0);
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        @media (hover: hover) and (pointer: fine) {
          .client-logo-image {
            opacity: 0.8;
            filter: grayscale(1);
          }

          .group:hover .client-logo-image {
            opacity: 1;
            filter: grayscale(0);
          }

          .problem-card-image {
            filter: grayscale(1);
          }

          .group:hover .problem-card-image {
            filter: grayscale(0);
            transform: scale(1.05);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-marquee-track {
            animation: none;
          }

          .problem-carousel-scroll {
            scroll-behavior: auto;
          }
        }

        @media (max-width: 1023px) {
          .problem-carousel-card {
            flex-basis: calc((100% - 20px) / 2);
          }
        }

        @media (max-width: 639px) {
          .hero-word-frame {
            width: min(92vw, 440px);
            height: 3.45rem;
          }

          .hero-animated-word {
            font-size: clamp(2.2rem, 11vw, 3.15rem);
            white-space: normal;
            text-align: center;
            letter-spacing: -0.065em;
          }

          .hero-marquee-track {
            gap: 32px;
            animation-duration: 18s;
          }

          .problem-carousel-card {
            flex-basis: 100%;
          }
        }
      `}</style>

      <HeroSection />

      {/* What We Do */}
      <section
        id="welcome"
        className="bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <FaStar className="text-[#1D4ED8]" />
              What We Do
            </div>

            <h2 className="mx-auto max-w-5xl text-3xl font-medium leading-tight tracking-[-0.065em] text-[#0F172A] sm:text-5xl lg:text-6xl">
              From <span className="text-[#64748B]">strategy</span> to
              execution, we help your business grow with{" "}
              <span className="text-[#1D4ED8]">clarity</span> and control.
            </h2>

            <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
              {businessHighlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className="soft-card group rounded-[1.6rem] border border-white bg-white p-6 text-left transition duration-300 hover:-translate-y-1"
                  >
                    <div className="brand-gradient mb-6 flex h-14 w-14 items-center justify-center rounded-full text-xl text-white transition duration-300 group-hover:scale-105">
                      <Icon />
                    </div>

                    <h3 className="text-xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-medium leading-7 text-[#64748B]">
                      {item.desc}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <ProblemCarousel />

      {/* Services */}
      <section
        id="services"
        className="bg-[#F1F5F9] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8] sm:text-sm">
              Services
            </p>

            <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-6xl">
              Digital systems for modern business
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              ERP, CRM, POS, payroll, accounting and website design in one clean
              service ecosystem.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                  transition={{ delay: index * 0.06, duration: 0.46 }}
                  className="soft-card group relative block overflow-hidden rounded-[1.6rem] border border-white bg-white p-6 text-left transition duration-300 hover:-translate-y-1"
                >
                  {moduleHref && (
                    <Link
                      href={moduleHref}
                      className="absolute inset-0 z-10"
                      aria-label={`View ${service.title} module details`}
                    />
                  )}

                  <div
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] transition group-hover:scale-105"
                    style={{ backgroundColor: service.accent }}
                  >
                    <Icon />
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#64748B]">
                    {service.desc}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748B]">
                      Business Hub
                    </span>

                    <span className="premium-button flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition group-hover:border-[#1D4ED8] group-hover:text-[#1D4ED8]">
                      <FaArrowRight />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="crm-plans"
        className="bg-[#F0F0EF] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#DEDEDC] bg-[#F6F6F4] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-600 shadow-[0_10px_24px_rgba(0,0,0,0.05)]">
              <FaTag className="text-[#111918]" />
              Pricing
            </div>

            <h2 className="text-4xl font-medium tracking-[-0.075em] text-black sm:text-5xl lg:text-6xl">
              Plans Built To Scale
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-7 text-zinc-600">
              Flexible pricing plans that fit your budget & scale with needs.
            </p>

            <div className="pricing-border mx-auto mt-8 inline-flex items-center rounded-[14px] border border-[#DEDEDC] bg-[#F6F6F4] p-1 shadow-[0_18px_44px_rgba(17,17,17,0.08)]">
              <button
                onClick={() => setBilling("monthly")}
                className={`rounded-[10px] px-5 py-2 text-sm font-bold transition ${
                  billing === "monthly"
                    ? "bg-white text-black shadow-[0_8px_18px_rgba(0,0,0,0.07)]"
                    : "text-zinc-500 hover:bg-white/70 hover:text-black"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBilling("yearly")}
                className={`rounded-[10px] px-5 py-2 text-sm font-bold transition ${
                  billing === "yearly"
                    ? "bg-white text-black shadow-[0_8px_18px_rgba(0,0,0,0.07)]"
                    : "text-zinc-500 hover:bg-white/70 hover:text-black"
                }`}
              >
                Yearly
              </button>

              {yearlyDiscountLabel && (
                <span className="ml-1 rounded-[10px] bg-white px-4 py-2 text-sm font-bold text-zinc-600 shadow-[0_8px_18px_rgba(0,0,0,0.055)]">
                  {yearlyDiscountLabel}
                </span>
              )}
            </div>
          </motion.div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {plans.map((plan, index) => {
              const displayPlan = getVisiblePlanPrice(plan, billing);

              return (
                <motion.article
                    key={plan.name}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className={`pricing-border relative rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 transition duration-300 hover:-translate-y-1 ${
                      plan.popular ? "lg:-translate-y-2" : ""
                    }`}
                  >
                    <div className="rounded-[1.25rem] border border-white/80 bg-[#F3F3F1] p-5">
                      <div className="rounded-[1rem] bg-[#EEEEEC] p-5">
                        <div className="mb-8 flex min-h-[28px] items-center justify-between gap-3">
                          <p className="text-sm font-bold text-[#28364D]">
                            {plan.name}
                          </p>

                          {plan.popular && (
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#7CBCC2] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-[0_14px_24px_rgba(76,151,157,0.35)]">
                              <FaRocket className="text-[11px]" />
                              Popular
                            </span>
                          )}
                        </div>

                        <div className="flex items-end gap-1">
                          <span className="text-5xl font-medium tracking-[-0.08em] text-black sm:text-6xl">
                            {displayPlan.price}
                          </span>

                          {displayPlan.period && (
                            <span className="pb-2 text-sm font-medium text-[#28364D]">
                              {displayPlan.period}
                            </span>
                          )}
                        </div>
                      </div>

                  <p className="mt-6 min-h-[68px] text-base font-medium leading-7 text-[#28364D]">
                    {plan.desc}
                  </p>

                  <a
                    href="#contact"
                    className={`premium-button mt-6 inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-extrabold transition ${
                      plan.popular
                        ? "bg-[#1D4ED8] text-white shadow-[0_14px_28px_rgba(37,99,235,0.2)] hover:-translate-y-0.5 hover:bg-[#1E40AF]"
                        : "border border-[#BFDBFE] bg-white text-[#1D4ED8] shadow-[0_12px_24px_rgba(37,99,235,0.08)] hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                    }`}
                  >
                    {plan.button}
                    <FaBoxes className="text-xs opacity-75" />
                  </a>
                </div>

                <div className="px-5 py-6">
                  <div className="space-y-4">
                    {plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm font-medium text-[#28364D]"
                      >
                        <FaCheckCircle className="shrink-0 text-[#1D4ED8]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About / Statistics */}
      <section
        id="why-us"
        className="bg-[#F1F5F9] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-3xl sm:mb-16"
          >
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#475569]">
              <FaStar className="text-[#1D4ED8]" />
              About Us
            </p>

            <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-6xl">
              A few statistics about us
            </h2>

            <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              We help ambitious businesses grow, connect and achieve measurable
              success through smart digital systems.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="soft-card rounded-[1.8rem] border border-white bg-white p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A] text-2xl text-white">
                  <FaBullseye />
                </div>

                <div>
                  <p className="text-3xl font-extrabold tracking-[-0.05em] text-[#0F172A]">
                    20k+
                  </p>

                  <p className="text-sm font-medium text-[#64748B]">
                    Tasks Automated
                  </p>
                </div>
              </div>

              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Business strategy"
                className="mt-7 h-44 w-full rounded-2xl object-cover grayscale"
                loading="lazy"
              />

              <p className="mt-6 text-base font-medium leading-7 text-[#64748B]">
                Data-driven systems that help teams work faster and perform
                consistently.
              </p>
            </motion.div>

            <div className="grid gap-6">
              {chooseUs.slice(0, 2).map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    className="soft-card rounded-[1.8rem] border border-white bg-white p-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] text-xl text-white">
                        <Icon />
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748B]">
                          {item.number}
                        </span>

                        <h3 className="mt-1 text-xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-[#64748B]">
                      {item.desc}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <div className="grid gap-6">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="soft-card rounded-[1.8rem] border border-white bg-white p-6"
              >
                <FaQuoteLeft className="mb-5 text-3xl text-[#1D4ED8]" />

                <p className="text-base font-medium leading-7 text-[#64748B]">
                  Strengthening businesses through focused planning, automation
                  and clean software delivery.
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.08, duration: 0.6 }}
                className="soft-card rounded-[1.8rem] border border-white bg-white p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A] text-xl font-extrabold text-white">
                    <CountUpNumber value={100} />
                  </div>

                  <div>
                    <p className="text-xl font-extrabold text-[#0F172A]">
                      Client Satisfaction Rate
                    </p>

                    <p className="mt-1 text-sm text-[#64748B]">
                      Built on trust and support.
                    </p>
                  </div>
                </div>

                <img
                  src="https://images.pexels.com/photos/3184464/pexels-photo-3184464.jpeg?auto=compress&cs=tinysrgb&w=900"
                  alt="Client success"
                  className="mt-7 h-44 w-full rounded-2xl object-cover grayscale"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="bg-[#F8FAFC] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-10 max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <FaHandshake className="text-[#1D4ED8]" />
              Our Clients
            </div>

            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.075em] text-[#0F172A] sm:text-5xl">
              Trusted by growing businesses
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-7 text-[#64748B]">
              We collaborate with teams across industries to build practical
              systems, websites, and digital growth tools.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="group flex h-28 items-center justify-center rounded-2xl border border-[#EEF2F7] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-[0_18px_34px_rgba(29,78,216,0.1)]"
              >
                <img
                  src={client.image.src}
                  alt={`${client.name} logo`}
                  className="client-logo-image max-h-16 max-w-full object-contain transition duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Client Success / Reviews */}
      <section
        id="reviews"
        className="bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-xl"
            >
              <div className="mb-6 inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                Client Success
              </div>

              <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.075em] text-[#0F172A] sm:text-5xl lg:text-6xl">
                Smarter systems, better business results
              </h2>

              <p className="mt-6 max-w-lg text-base font-medium leading-7 text-[#64748B]">
                We help businesses simplify work, improve reporting and build
                stronger customer relationships with practical digital systems.
              </p>

              <a
                href="#contact"
                className="premium-button mt-7 inline-flex items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-extrabold text-[#0F172A] shadow-[0_12px_24px_rgba(15,23,42,0.05)] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                Learn More
                <FaArrowRight className="text-xs" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="grid gap-5 sm:grid-cols-[1fr_110px]"
            >
              <div className="grid gap-5">
                <div className="pricing-border rounded-[1.55rem] border border-[#E2E8F0] bg-white p-2">
                  <div className="rounded-[1.2rem] border border-[#F1F5F9] bg-[#FAFBFC] p-6">
                    <div className="mb-7 flex items-start justify-between gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1D4ED8] text-2xl text-white">
                        <FaChartLine />
                      </div>

                      <div className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-[#64748B] shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                        <span className="inline-flex items-center gap-2">
                          <FaCloud className="text-[#1D4ED8]" />
                          Cloud
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <h3 className="text-5xl font-medium tracking-[-0.075em] text-[#0F172A] sm:text-6xl">
                        <CountUpNumber value={100} prefix="+" />
                      </h3>

                      <p className="mt-3 text-sm font-semibold text-[#64748B]">
                        Increase in sales conversions
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pricing-border rounded-[1.35rem] border border-[#E2E8F0] bg-white p-2">
                  <div className="flex items-center gap-5 rounded-[1.05rem] border border-[#F1F5F9] bg-[#FAFBFC] p-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-2xl text-white">
                      <FaUsers />
                    </div>

                    <div>
                      <h3 className="text-3xl font-medium tracking-[-0.06em] text-[#0F172A]">
                        <CountUpNumber value={100} prefix="+" />
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-[#64748B]">
                        Faster customer follow-up
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pricing-border flex min-h-[250px] flex-col items-center justify-between rounded-full border border-[#E2E8F0] bg-white p-2">
                <div className="mt-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#1D4ED8] text-3xl shadow-[0_16px_30px_rgba(29,78,216,0.18)]">
                  <FaRegFaceSmileBeam className="text-white" />
                </div>

                <div className="pb-8 text-center">
                  <p className="text-xl font-extrabold text-[#0F172A]">
                    <CountUpNumber value={100} />
                  </p>

                  <p className="mt-2 text-sm font-semibold leading-5 text-[#64748B]">
                    Client
                    <br />
                    Satisfaction
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <motion.article
                key={review.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="soft-card rounded-[1.55rem] border border-white bg-white p-6 transition hover:-translate-y-1"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D4ED8] text-white">
                    <FaQuoteLeft />
                  </div>

                  <div className="flex gap-1 text-[#1D4ED8]">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-sm" />
                    ))}
                  </div>
                </div>

                <p className="text-sm font-medium leading-7 text-[#64748B]">
                  “{review.text}”
                </p>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <h4 className="font-extrabold tracking-[-0.03em] text-[#0F172A]">
                    {review.name}
                  </h4>

                  <p className="mt-1 text-sm font-medium text-[#64748B]">
                    {review.role}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="bg-[#F1F5F9] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="soft-card overflow-hidden rounded-[2rem] border border-white bg-white p-6 text-center sm:p-10 md:p-12"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
              Contact Business Hub
            </p>

            <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl md:text-6xl">
              Ready to build your business system?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:mt-6 sm:text-lg">
              Let Business Hub create the right digital solution for your
              company.
            </p>

            <div className="mt-8 flex flex-col items-cenBusinesster justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <a
                href="mailto:info@businesshubbd.com"
                className="premium-button brand-gradient inline-flex w-full items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-white shadow-[0_14px_28px_rgba(37,99,235,0.18)] transition hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                <FaEnvelope />
                Email Us
              </a>

              <a
                href="tel:+8801712244886"
                className="premium-button inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] shadow-[0_12px_24px_rgba(15,23,42,0.05)] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                <FaPhoneAlt />
                +8801712-244886
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
