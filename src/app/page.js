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
import { Cormorant_Garamond } from "next/font/google";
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
  FaMobileAlt,
  FaTools,
  FaBrain,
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

const editorialAccent = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});


const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const heroImageUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/f_auto,q_auto,w_1920/v1782927971/ChatGPT_Image_Jul_1_2026_11_44_44_PM_jxqeqr.png";

const suiteLogoUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1786955963/photo_2026-08-17_14-39-11_hhdmaf.jpg";

const suiteLiteLogoUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1786956112/ChatGPT_Image_Aug_17_2026_02_26_50_PM_2_qo7cc5.png";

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
    desc: "Connected ERP systems for finance, HR, inventory, sales, procurement, operations, approvals and reporting.",
    icon: FaDatabase,
    accent: "#1D4ED8",
  },
  {
    title: "Custom Software",
    desc: "Purpose-built software shaped around your workflow, users, business rules, automation and reporting needs.",
    icon: FaLayerGroup,
    accent: "#0F172A",
  },
  {
    title: "Web Development",
    desc: "Fast, responsive and scalable websites and web applications designed for performance, usability and growth.",
    icon: FaLaptopCode,
    accent: "#2563EB",
  },
  {
    title: "App Development",
    desc: "Modern mobile applications with practical user experiences, secure APIs and reliable business integrations.",
    icon: FaMobileAlt,
    accent: "#4F46E5",
  },
  {
    title: "IT Consultancy",
    desc: "Technology planning, architecture guidance and digital transformation support for better business decisions.",
    icon: FaHandshake,
    accent: "#0F172A",
  },
  {
    title: "IT Maintenance",
    desc: "Ongoing maintenance, upgrades, troubleshooting, optimization and technical support for your digital systems.",
    icon: FaTools,
    accent: "#334155",
  },
  {
    title: "AI & ML",
    desc: "Practical AI and machine-learning solutions for automation, intelligent insights, prediction and smarter workflows.",
    icon: FaBrain,
    accent: "#6D28D9",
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

const businessProducts = [
  {
    key: "suite",
    tab: "SUITE",
    label: "Business Hub SUITE",
    badge: "Complete ERP",
    logo: suiteLogoUrl,
    headline: "Complete ERP. Intelligent automation.",
    description:
      "Built for growing and enterprise businesses that need departments, finance, people, sales, inventory, procurement and operations connected in one scalable ERP ecosystem.",
    audience: "Growing & enterprise businesses",
    modules: [
      "HR & Payroll",
      "CRM & Sales",
      "Purchase & Supplier",
      "Inventory & Warehouse",
      "Accounting & Finance",
      "Projects & Operations",
    ],
    automationFlow: [
      "Sale created",
      "Inventory updated",
      "Invoice generated",
      "Accounting posted",
      "Dashboard refreshed",
    ],
    cta: "Request SUITE Demo",
  },
  {
    key: "suite-lite",
    tab: "SUITE LITE",
    label: "Business Hub SUITE LITE",
    badge: "SME ERP",
    logo: suiteLiteLogoUrl,
    headline: "Essential ERP. Built for SMEs.",
    description:
      "A simpler business management experience for SMEs that need the essential tools to run daily operations without the complexity of a full enterprise ERP.",
    audience: "Small & medium-sized businesses",
    modules: [
      "Employee Management",
      "Payroll",
      "Inventory",
      "Supplier & Purchase",
      "Sales",
      "Basic–Medium Accounting",
    ],
    automationFlow: [
      "Purchase recorded",
      "Stock updated",
      "Supplier balance updated",
      "Cash & bank synced",
      "Reports refreshed",
    ],
    cta: "Request SUITE LITE Demo",
  },
];

const chooseUs = [
  {
    title: "Built Around Your Business",
    desc: "We design software based on your real workflow, not random templates.",
    label: "Custom workflow",
    icon: FaBoxes,
  },
  {
    title: "Secure & Reliable",
    desc: "Your users, data, reports, and business records stay protected.",
    label: "Protected system",
    icon: FaShieldAlt,
  },
  {
    title: "Launch Ready Solution",
    desc: "Clean UI, practical features, and smooth delivery for your team.",
    label: "Ready to use",
    icon: FaRocket,
  },
];

const reviews = [
  {
    name: "Rahman Traders",
    role: "Retail Business",
    text: "Business Hub BD helped us manage sales, stock, and reports from one clean dashboard.",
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
    const timer = window.setInterval(() => {
      setActiveWord((prev) => (prev + 1) % animatedWords.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto mt-2 flex h-[3.7rem] w-[min(94vw,760px)] items-center justify-center overflow-hidden sm:h-[4.8rem] lg:h-[6rem]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={animatedWords[activeWord]}
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -22, opacity: 0 }}
          transition={{
            duration: 0.42,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 flex items-center justify-center whitespace-nowrap text-center text-[clamp(2.45rem,5.45vw,5.65rem)] font-bold leading-[0.94] tracking-[-0.065em] text-[#1D4ED8]"
        >
          {animatedWords[activeWord]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
});

const HeroSection = React.memo(function HeroSection() {
  return (
    <section
      className="relative isolate min-h-[650px] overflow-hidden bg-[#F8FAFC] px-5 pb-8 pt-[102px] sm:min-h-[690px] sm:px-6 sm:pt-[112px] lg:min-h-[720px] lg:px-8 lg:pt-[118px]"
      style={{
        backgroundImage: `url(${heroImageUrl})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 -z-10 bg-white/20" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[500px] w-full max-w-7xl items-center justify-center">
        <div className="mx-auto w-full max-w-6xl text-center">
          <h1 className="mx-auto max-w-6xl text-center text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.065em] text-[#07111F] sm:text-[4rem] lg:text-[5.1rem] xl:text-[5.45rem]">
            Build smarter business with
          </h1>

          <HeroWordAnimation />

          <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] font-semibold leading-7 text-[#334155] sm:text-lg sm:leading-8">
            Business Hub BD connects ERP, CRM, POS, payroll, accounting and custom
            digital systems so your team can work with more clarity, speed and control.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#4F46E5] px-7 py-3.5 text-sm font-bold text-white shadow-[0_16px_38px_rgba(79,70,229,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#4338CA] sm:w-auto sm:text-base"
            >
              Book Free Demo
              <FaArrowRight className="text-sm" />
            </a>

            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#D8E2F0] bg-white/90 px-7 py-3.5 text-sm font-bold text-[#0F172A] shadow-[0_14px_28px_rgba(15,23,42,0.08)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#4F46E5] hover:text-[#1D4ED8] sm:w-auto sm:text-base"
            >
              View Services
              <FaLayerGroup className="text-sm" />
            </a>
          </div>
        </div>
      </div>

      <div
        className="relative z-10 mx-auto mt-4 w-full max-w-7xl overflow-hidden rounded-full border border-white/80 bg-white/72 px-4 py-3 shadow-[0_16px_40px_rgba(15,23,42,0.05)] backdrop-blur-md"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="hero-marquee-track flex w-max items-center">
          {[0, 1].map((groupIndex) => (
            <div
              key={`hero-marquee-group-${groupIndex}`}
              className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              aria-hidden={groupIndex === 1 ? true : undefined}
            >
              {heroMarqueeItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={`${groupIndex}-${item.name}`}
                    className="flex shrink-0 items-center gap-2.5 text-[#0F172A]"
                  >
                    <Icon className="text-lg text-[#1D4ED8] sm:text-xl" />
                    <span className="text-base font-bold tracking-[-0.025em] sm:text-lg">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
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
            <p className="mb-3 text-xs font-bold uppercase text-[#1D4ED8] sm:text-sm">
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

                <h3 className="text-xl font-bold tracking-[-0.045em] text-[#0F172A]">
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


const ProductBrandName = React.memo(function ProductBrandName({
  isLite = false,
  className = "",
}) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-[#0B1324]">Business Hub</span>
      <span className="text-[#1D4ED8]">SUITE</span>
      {isLite && (
        <span className="inline-flex rounded-full bg-[#6D28D9] px-2.5 py-1 text-[0.42em] font-bold leading-none text-white">
          LITE
        </span>
      )}
    </span>
  );
});

const ProductExperienceSection = React.memo(function ProductExperienceSection() {
  const bannerImages = {
    suite:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1800",
    "suite-lite":
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1800",
  };

  const productMeta = {
    suite: {
      shortLabel: "Complete ERP",
      introLine: "For growing and enterprise businesses",
      introCopy:
        "Connect departments, automate routine work and manage the business from one ERP.",
      highlights: ["All ERP modules", "Advanced automation", "Built to scale"],
      imageTitle: "One connected ERP ecosystem",
      imageCopy: "People, operations and finance working through one system.",
      flowTitle: "Your core modules stay connected",
      flowCopy:
        "A single action can update the next parts of the process automatically.",
    },
    "suite-lite": {
      shortLabel: "SME ERP",
      introLine: "For small and medium-sized businesses",
      introCopy:
        "Run the essentials with a simpler ERP that is easier to set up, learn and use.",
      highlights: ["Essential modules", "Faster setup", "Simpler workflows"],
      imageTitle: "Focused business management",
      imageCopy: "The daily tools SMEs need, kept simple and connected.",
      flowTitle: "The essentials, without enterprise complexity",
      flowCopy:
        "Keep routine business updates connected without adding enterprise-level complexity.",
    },
  };

  return (
    <section id="products" className="overflow-hidden bg-white">
      {/* Product introduction */}
      <div className="border-y border-[#E2E8F0] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-5xl text-center"
          >
            <h2 className="mx-auto mt-0 max-w-5xl text-[2.15rem] font-semibold leading-[1.02] tracking-[-0.045em] text-[#0B1324] sm:text-[3rem] lg:text-[3.85rem]">
              Meet{" "}
              <span
                className={`${editorialAccent.className} relative inline-block font-semibold italic tracking-[-0.035em] text-[#1D4ED8]`}
              >
                SUITE
                <span className="absolute -bottom-1 left-1/2 h-px w-[78%] -translate-x-1/2 bg-[#1D4ED8]/55" />
              </span>{" "}
              and{" "}
              <span
                className={`${editorialAccent.className} relative inline-flex items-center gap-2 font-semibold italic tracking-[-0.035em] text-[#1D4ED8]`}
              >
                SUITE
                <span className="relative -top-1 inline-flex rounded-full bg-[#6D28D9] px-2.5 py-1 font-sans text-[0.22em] font-bold not-italic leading-none tracking-normal text-white sm:px-3">
                  LITE
                </span>
                <span className="absolute -bottom-1 left-1/2 h-px w-[78%] -translate-x-1/2 bg-[#1D4ED8]/55" />
              </span>
              .
            </h2>

            <p
              className={`${editorialAccent.className} mx-auto mt-5 max-w-2xl text-[1.55rem] font-medium italic leading-snug text-[#64748B] sm:text-[1.9rem]`}
            >
              Built to fit the way your business grows.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-7 text-[#64748B] sm:text-lg">
              Choose the complete ERP for broader operations, or a focused ERP for simpler SME workflows.
            </p>
          </motion.div>

          <div className="mt-14 border-y border-[#E2E8F0] lg:mt-16">
            <div className="grid lg:grid-cols-2">
              {businessProducts.map((product, index) => {
                const meta = productMeta[product.key];
                const isLite = product.key === "suite-lite";

                return (
                  <motion.div
                    key={`intro-${product.key}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`py-9 sm:py-11 lg:py-12 ${
                      isLite
                        ? "border-t border-[#E2E8F0] lg:border-l lg:border-t-0 lg:pl-12 xl:pl-14"
                        : "lg:pr-12 xl:pr-14"
                    }`}
                  >
                    <div className="grid gap-7 sm:grid-cols-[190px_1fr] sm:items-center lg:grid-cols-[180px_1fr] xl:grid-cols-[210px_1fr]">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                        className="flex h-[150px] items-center justify-center overflow-hidden sm:h-[165px]"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.label} logo`}
                          loading="lazy"
                          className={`h-full w-full object-contain mix-blend-multiply ${
                            isLite ? "scale-[1.08]" : "scale-[1.04]"
                          }`}
                        />
                      </motion.div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#64748B]">
                          {meta.shortLabel}
                        </p>
                        <h3 className="mt-2 text-[1.85rem] font-semibold leading-tight tracking-[-0.035em] sm:text-[2rem]">
                          <ProductBrandName isLite={isLite} />
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-[#334155] sm:text-base">
                          {meta.introLine}
                        </p>
                        <p className="mt-3 max-w-md text-sm font-medium leading-6 text-[#64748B] sm:text-[15px]">
                          {meta.introCopy}
                        </p>

                        <ul className="mt-5 grid gap-2">
                          {meta.highlights.map((highlight) => (
                            <li
                              key={`${product.key}-${highlight}`}
                              className="flex items-center gap-2.5 text-sm font-semibold text-[#334155]"
                            >
                              <FaCheckCircle className="shrink-0 text-[#1D4ED8]" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                          {isLite ? "See SUITE LITE" : "Explore SUITE first"}
                          <FaArrowRight className={isLite ? "" : "rotate-90"} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {businessProducts.map((product) => {
        const isLite = product.key === "suite-lite";
        const meta = productMeta[product.key];
        const bannerImage = bannerImages[product.key];

        return (
          <article
            key={product.key}
            className="relative border-b border-[#E2E8F0] bg-white"
          >
            {/* Main product story */}
            <div className="mx-auto max-w-[1560px]">
              <div className="grid lg:min-h-[620px] lg:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: isLite ? 32 : -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-center px-5 py-14 sm:px-8 sm:py-16 lg:px-14 xl:px-20 ${
                    isLite ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="w-full max-w-xl">
                    <div className="flex items-center gap-5 border-b border-[#E2E8F0] pb-7">
                      <div className="flex h-[110px] w-[170px] shrink-0 items-center justify-center overflow-hidden sm:h-[125px] sm:w-[195px]">
                        <img
                          src={product.logo}
                          alt={`${product.label} logo`}
                          loading="lazy"
                          className={`h-full w-full object-contain mix-blend-multiply ${
                            isLite ? "scale-[1.08]" : "scale-[1.04]"
                          }`}
                        />
                      </div>

                      <div className="min-w-0 border-l border-[#CBD5E1] pl-5 sm:pl-6">
                        <p className="text-sm font-semibold text-[#64748B]">
                          {meta.shortLabel}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-[1.8rem]">
                          <ProductBrandName isLite={isLite} />
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-[#475569]">
                          {product.audience}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-8 max-w-lg text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.045em] text-[#0B1324] sm:text-[2.8rem] lg:text-[3rem]">
                      {product.headline}
                    </h3>

                    <p className="mt-5 max-w-lg text-base font-medium leading-7 text-[#64748B]">
                      {meta.introCopy}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-[#475569]">
                      <span>Permanent license</span>
                      <span className="h-1 w-1 rounded-full bg-[#94A3B8]" />
                      <span>Subscription</span>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a
                        href="#contact"
                        className="premium-button inline-flex items-center justify-center gap-3 rounded-full bg-[#1D4ED8] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1E40AF]"
                      >
                        {product.cta}
                        <FaArrowRight className="text-xs" />
                      </a>

                      <a
                        href="#services"
                        className="premium-button inline-flex items-center justify-center gap-3 rounded-full border border-[#CBD5E1] px-7 py-3.5 text-sm font-bold text-[#0F172A] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      >
                        Explore modules
                        <FaLayerGroup className="text-xs" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 1.025 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative min-h-[390px] overflow-hidden bg-[#F1F5F9] lg:min-h-full ${
                    isLite ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <motion.img
                    src={bannerImage}
                    alt={`${product.label} business workflow`}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    initial={{ scale: 1.05 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-[#07111F]/25" />

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.65, delay: 0.12 }}
                    className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10"
                  >
                    <div className="max-w-lg border-l-2 border-white/80 pl-5">
                      <p className="text-sm font-semibold text-white/85">
                        {product.label}
                      </p>
                      <h4 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                        {meta.imageTitle}
                      </h4>
                      <p className="mt-3 max-w-md text-sm font-medium leading-6 text-white/85 sm:text-base">
                        {meta.imageCopy}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Connected modules */}
            <div className="border-t border-[#E2E8F0] px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
              <div className="mx-auto max-w-7xl">
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1D4ED8]">
                      Connected modules
                    </p>
                    <h4 className="mt-2 max-w-2xl text-2xl font-semibold tracking-[-0.03em] text-[#0B1324] sm:text-3xl">
                      {meta.flowTitle}
                    </h4>
                  </div>
                  <p className="text-sm font-medium text-[#64748B]">
                    Built to share data across the workflow.
                  </p>
                </motion.div>

                <div className="mt-8 border-y border-[#E2E8F0]">
                  {product.modules.map((module, index) => (
                    <motion.div
                      key={`${product.key}-${module}`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.55 }}
                      transition={{ duration: 0.42, delay: index * 0.045 }}
                      className={`group flex min-h-[82px] items-center justify-between gap-6 py-5 ${
                        index > 0 ? "border-t border-[#E2E8F0]" : ""
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <motion.span
                          animate={{ opacity: [0.55, 1, 0.55] }}
                          transition={{
                            duration: 2.1,
                            repeat: Infinity,
                            delay: index * 0.12,
                          }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4F46E5]"
                        />

                        <span className="truncate text-[1.05rem] font-semibold tracking-[-0.02em] text-[#0B1324] sm:text-lg">
                          {module}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 text-[#64748B] transition group-hover:text-[#1D4ED8]">
                        <span className="hidden text-sm font-semibold sm:inline">
                          Connected
                        </span>
                        <span className="hidden h-px w-12 bg-[#CBD5E1] transition group-hover:bg-[#4F46E5] sm:block lg:w-16" />
                        <FaArrowRight className="text-sm text-[#1D4ED8] transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className="mt-10 border-y border-[#E2E8F0] py-8"
                >
                  <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
                    <div>
                      <p className="text-sm font-semibold text-[#1D4ED8]">
                        Automation workflow
                      </p>
                      <p className="mt-2 max-w-md text-xl font-semibold tracking-[-0.02em] text-[#0B1324] sm:text-2xl">
                        One action keeps the next steps moving.
                      </p>
                      <p className="mt-3 max-w-md text-sm font-medium leading-6 text-[#64748B]">
                        {meta.flowCopy}
                      </p>
                    </div>

                    <div className="grid gap-px overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 xl:grid-cols-5">
                      {product.automationFlow.map((step, index) => (
                        <motion.div
                          key={`${product.key}-${step}`}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.45 }}
                          transition={{ delay: index * 0.07, duration: 0.42 }}
                          className="relative min-h-[118px] bg-white p-5"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1D4ED8]">
                            {index === product.automationFlow.length - 1 ? (
                              <FaCheckCircle className="text-sm" />
                            ) : (
                              <FaArrowRight className="text-xs" />
                            )}
                          </div>
                          <p className="mt-4 text-sm font-semibold leading-5 text-[#0B1324]">
                            {step}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {!isLite && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.55 }}
                className="bg-[#F8FAFC] px-5 py-8 sm:px-6 lg:px-8"
              >
                <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-lg font-semibold text-[#0B1324] sm:text-xl">
                    Need a simpler ERP? Meet Business Hub{" "}
                    <span className="text-[#1D4ED8]">SUITE</span>{" "}
                    <span className="inline-flex rounded-full bg-[#6D28D9] px-2 py-1 text-xs font-bold text-white">
                      LITE
                    </span>
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                    Built for SMEs
                    <FaArrowRight />
                  </span>
                </div>
              </motion.div>
            )}
          </article>
        );
      })}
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
    <main className="site-font min-h-screen overflow-x-hidden bg-[#F8FAFC] text-[#0F172A]">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        .site-font {
          font-family: inherit;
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

        @keyframes businessHubHeroMarquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .hero-marquee-track {
          animation: businessHubHeroMarquee 28s linear infinite;
          will-change: transform;
          backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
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
          .problem-carousel-scroll {
            scroll-behavior: auto;
          }

          .hero-marquee-track {
            animation-duration: 70s;
          }
        }

        @media (max-width: 1023px) {
          .problem-carousel-card {
            flex-basis: calc((100% - 20px) / 2);
          }
        }

        @media (max-width: 639px) {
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
            <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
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

                    <h3 className="text-xl font-bold tracking-[-0.045em] text-[#0F172A]">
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

      <ProductExperienceSection />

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
            <p className="mb-3 text-xs font-bold uppercase text-[#1D4ED8] sm:text-sm">
              Services
            </p>

            <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-6xl">
              Technology services built around your business
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              From ERP and custom software to web, mobile, IT consulting, maintenance and AI — one technology partner for the systems behind your growth.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
                  className={`soft-card group relative block overflow-hidden rounded-[1.6rem] border border-white bg-white p-6 text-left transition duration-300 hover:-translate-y-1 ${
                    index === services.length - 1 ? "sm:col-span-2 xl:col-span-2" : ""
                  }`}
                >
                  {moduleHref && (
                    <Link
                      href={moduleHref}
                      className="absolute inset-0 z-10"
                      aria-label={`View ${service.title} module details`}
                    />
                  )}

                  <div className="mb-6 flex items-center justify-between gap-5">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-[0_12px_28px_rgba(15,23,42,0.12)] transition duration-300 group-hover:scale-105"
                      style={{ backgroundColor: service.accent }}
                    >
                      <Icon />
                    </div>

                    <motion.span
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.6, delay: 0.12 + index * 0.035 }}
                      className="h-px flex-1 origin-left bg-gradient-to-r from-[#1D4ED8]/45 to-transparent"
                    />
                  </div>

                  <h3 className="text-2xl font-bold tracking-[-0.045em] text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#64748B]">
                    {service.desc}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
                    <span className="text-xs font-bold uppercase text-[#64748B]">
                      Business Hub BD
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
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#DEDEDC] bg-[#F6F6F4] px-4 py-2 text-xs font-bold uppercase text-zinc-600 shadow-[0_10px_24px_rgba(0,0,0,0.05)]">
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
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#7CBCC2] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_14px_24px_rgba(76,151,157,0.35)]">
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
                    className={`premium-button mt-6 inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold transition ${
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
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase text-[#475569]">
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
                  <p className="text-3xl font-bold tracking-[-0.05em] text-[#0F172A]">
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
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D4ED8]">
                          {item.label}
                        </p>

                        <h3 className="mt-1.5 text-xl font-bold tracking-[-0.045em] text-[#0F172A]">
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
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A] text-xl font-bold text-white">
                    <CountUpNumber value={100} />
                  </div>

                  <div>
                    <p className="text-xl font-bold text-[#0F172A]">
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
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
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
              <div className="mb-6 inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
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
                className="premium-button mt-7 inline-flex items-center justify-center gap-3 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] shadow-[0_12px_24px_rgba(15,23,42,0.05)] transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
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

                      <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#64748B] shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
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
                  <p className="text-xl font-bold text-[#0F172A]">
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
                  <h4 className="font-bold tracking-[-0.03em] text-[#0F172A]">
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
            <p className="mb-4 text-xs font-bold uppercase text-[#1D4ED8]">
              Contact Business Hub BD
            </p>

            <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl md:text-6xl">
              Ready to build your business system?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:mt-6 sm:text-lg">
              Let Business Hub BD create the right digital solution for your
              company.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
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
