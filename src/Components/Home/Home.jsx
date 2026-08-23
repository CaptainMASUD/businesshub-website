"use client"

import { useEffect, useMemo, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  Zap,
  BarChart3,
  Settings,
  Package,
  CreditCard,
  LayoutDashboard,
  Boxes,
  Globe,
  Target,
  Sparkles,
  Cpu,
} from "lucide-react"

import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaDocker,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa"
import {
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiTailwindcss,
  SiCsharp,
  SiDotnet,
  SiPython,
  SiPhp,
  SiLaravel,
  SiDart,
  SiHtml5,
  SiCss3,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiAmazon,
  SiFlutter,
  SiRedux,
} from "react-icons/si"
import { MdApi } from "react-icons/md"
import { BsGearWideConnected } from "react-icons/bs"
import { TbBrandReactNative } from "react-icons/tb"

import logo1 from "../../collaboration/ara_technologies_logo-removebg-preview.png"
import logo2 from "../../collaboration/BBCF-removebg-preview.png"
import logo3 from "../../collaboration/BCRC-removebg-preview.png"
import logo4 from "../../collaboration/ETL-removebg-preview.png"
import logo5 from "../../collaboration/Footmark-removebg-preview.png"
import logo6 from "../../collaboration/Gen_Air-removebg-preview.png"
import logo7 from "../../collaboration/Genevic_Health-removebg-preview.png"
import logo8 from "../../collaboration/Genex-logo-removebg-preview.png"
import logo9 from "../../collaboration/Medha_Constraction_Logo-removebg-preview.png"
import logo10 from "../../collaboration/Mukti-removebg-preview.png"
import logo11 from "../../collaboration/Salam_Shipping-removebg-preview.png"
import logo12 from "../../collaboration/Vogue-removebg-preview.png"

import bannerImage from "../../images/Banner/banner.png"

import { ContactModal, ContactFormModal } from "../Add Modal/contact-modals"

const AnimatedWords = ({ text, className = "", once = false, reduceMotion, variants }) => {
  return (
    <motion.div
      className={className}
      variants={variants.wordStagger}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "show"}
      viewport={{ once, amount: 0.5 }}
    >
      {text.split(" ").map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={variants.wordReveal}
          className="inline-block mr-[0.35em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

const ProcessAnimatedWords = ({ text, className = "", once = false, reduceMotion, variants }) => {
  return (
    <motion.div
      className={className}
      variants={variants.wordStagger}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "show"}
      viewport={{ once, amount: 0.5 }}
      style={{ perspective: 1000 }}
    >
      {text.split(" ").map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          variants={variants.processWordReveal}
          className="inline-block mr-[0.35em]"
          style={{ transformOrigin: "50% 100%" }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

const HeroAnimatedText = ({ reduceMotion }) => {
  const texts = useMemo(
    () => [
      "for Modern Business",
      "for Smarter Growth",
      "for Better Operations",
      "for Digital Success",
    ],
    []
  )

  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion) return

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length)
    }, 2200)

    return () => clearInterval(interval)
  }, [reduceMotion, texts.length])

  if (reduceMotion) {
    return (
      <span className="block hero-animated-text bg-gradient-to-r from-orange-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
        {texts[0]}
      </span>
    )
  }

  return (
    <span className="relative mt-1 block h-[1.2em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={texts[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
          className="absolute left-0 top-0 block w-full hero-animated-text bg-gradient-to-r from-orange-300 via-orange-400 to-red-500 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,115,0,0.28)]"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const VerticalTechColumn = ({ items, direction = "up", duration = 20, isDarkMode }) => {
  const ColumnContent = ({ ariaHidden = false }) => (
    <div className="vertical-marquee-group" aria-hidden={ariaHidden}>
      {items.map((item, index) => {
        const Icon = item.icon
        return (
          <div
            key={`${item.name}-${index}-${ariaHidden ? "clone" : "main"}`}
            className={`flex items-center gap-4 px-2 py-4 ${
              index !== items.length - 1
                ? isDarkMode
                  ? "border-b border-white/10"
                  : "border-b border-gray-200"
                : ""
            }`}
          >
            <div
              className={`text-[28px] sm:text-[30px] shrink-0 ${
                isDarkMode ? "text-gray-300" : "text-gray-500"
              }`}
            >
              <Icon />
            </div>

            <div className="min-w-0">
              <h4
                className={`text-base sm:text-lg font-semibold tracking-tight ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {item.name}
              </h4>
              <p
                className={`text-xs sm:text-sm ${
                  isDarkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {item.tag}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <div className="relative overflow-hidden h-[380px] sm:h-[430px] lg:h-[500px]">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 z-10 ${
          isDarkMode
            ? "bg-gradient-to-b from-[#071427] to-transparent"
            : "bg-gradient-to-b from-[#ffffff] to-transparent"
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10 ${
          isDarkMode
            ? "bg-gradient-to-t from-[#071427] to-transparent"
            : "bg-gradient-to-t from-[#f7f9fb] to-transparent"
        }`}
      />

      <div
        className={`vertical-marquee-shell ${
          direction === "down" ? "vertical-down" : "vertical-up"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        <ColumnContent />
        <ColumnContent ariaHidden />
      </div>
    </div>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const { isDarkMode } = useSelector((state) => state.theme)
  const reduceMotion = useReducedMotion()

  const [showContactModal, setShowContactModal] = useState(false)
  const [showFormModal, setShowFormModal] = useState(false)

  const aboutUsMarqueeImagesTop = useMemo(
    () => [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
        title: "Strategy Planning",
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
        title: "Team Collaboration",
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
        title: "Process Automation",
      },
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80",
        title: "Retail Systems",
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
        title: "Business Analysis",
      },
    ],
    []
  )

  const aboutUsMarqueeImagesBottom = useMemo(
    () => [
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
        title: "Workflow Setup",
      },
      {
        id: 7,
        src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
        title: "Technology Support",
      },
      {
        id: 8,
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
        title: "CRM & ERP",
      },
      {
        id: 9,
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        title: "Growth Insights",
      },
      {
        id: 10,
        src: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
        title: "Operational Excellence",
      },
    ],
    []
  )

  const collaborations = useMemo(
    () => [
      { name: "Ara Tech", logo: logo1 },
      { name: "BBCF", logo: logo2 },
      { name: "BCRC", logo: logo3 },
      { name: "ETL", logo: logo4 },
      { name: "Footmark", logo: logo5 },
      { name: "Gen Air", logo: logo6 },
      { name: "Genevic Health", logo: logo7 },
      { name: "Genex", logo: logo8 },
      { name: "Medha Construction", logo: logo9 },
      { name: "Mukti", logo: logo10 },
      { name: "Salam Shipping", logo: logo11 },
      { name: "Vogue", logo: logo12 },
    ],
    []
  )

  const offerings = useMemo(
    () => [
      {
        title: "QuickBooks Services",
        icon: BarChart3,
        points: ["Setup & migration", "Chart of accounts design", "Custom reports & training"],
      },
      {
        title: "ERP Implementation",
        icon: Settings,
        points: ["Process mapping", "Modules & integrations", "Go-live support"],
      },
      {
        title: "CRM Automation",
        icon: LayoutDashboard,
        points: ["Pipeline design", "Lead forms & routing", "Dashboards & KPIs"],
      },
      {
        title: "POS Solutions",
        icon: CreditCard,
        points: ["Retail & restaurant POS", "Multi-branch control", "VAT and discount rules"],
      },
      {
        title: "Inventory Management",
        icon: Package,
        points: ["Stock & valuation", "Barcode & batch", "Reorder alerts"],
      },
      {
        title: "Integrations",
        icon: Boxes,
        points: ["API integrations", "SMS and Email automation", "Payment & bank sync"],
      },
    ],
    []
  )

  const techStackColumnOne = useMemo(
    () => [
      { name: "TypeScript", tag: "Typed Frontend", icon: SiTypescript },
      { name: "JavaScript", tag: "Core Web", icon: FaJs },
      { name: "React.js", tag: "Component UI", icon: FaReact },
      { name: "Next.js", tag: "Full Stack React", icon: SiNextdotjs },
      { name: "Express.js", tag: "REST Backend", icon: SiExpress },
      { name: "Tailwind CSS", tag: "Utility Styling", icon: SiTailwindcss },
      { name: "Redux", tag: "State Mgmt", icon: SiRedux },
      { name: "Node.js", tag: "Runtime", icon: FaNodeJs },
    ],
    []
  )

  const techStackColumnTwo = useMemo(
    () => [
      { name: "C#", tag: "Enterprise Apps", icon: SiCsharp },
      { name: ".NET", tag: "Backend Framework", icon: SiDotnet },
      { name: "Python", tag: "Automation & APIs", icon: SiPython },
      { name: "PHP", tag: "Server-side", icon: SiPhp },
      { name: "Laravel", tag: "PHP Framework", icon: SiLaravel },
      { name: "Dart", tag: "App Language", icon: SiDart },
      { name: "HTML5", tag: "Markup", icon: SiHtml5 },
      { name: "CSS3", tag: "Styling", icon: SiCss3 },
    ],
    []
  )

  const techStackColumnThree = useMemo(
    () => [
      { name: "MongoDB", tag: "NoSQL Database", icon: SiMongodb },
      { name: "MySQL", tag: "Structured Data", icon: SiMysql },
      { name: "PostgreSQL", tag: "Scalable DB", icon: SiPostgresql },
      { name: "Firebase", tag: "BaaS", icon: SiFirebase },
      { name: "AWS", tag: "Cloud Infra", icon: SiAmazon },
      { name: "REST API", tag: "Integration", icon: MdApi },
      { name: "Docker", tag: "Deployment", icon: FaDocker },
      { name: "GitHub", tag: "Versioning", icon: FaGithub },
      { name: "React Native", tag: "Mobile Apps", icon: TbBrandReactNative },
      { name: "Flutter", tag: "Cross Platform", icon: SiFlutter },
      { name: "Automation", tag: "Workflow", icon: BsGearWideConnected },
      { name: "Cyber Security", tag: "Protection", icon: FaShieldAlt },
    ],
    []
  )

  const steps = useMemo(
    () => [
      {
        title: "Discovery",
        icon: Target,
        text: "We understand your business, pain points, and reporting needs. Then we propose the best-fit stack.",
      },
      {
        title: "Implementation",
        icon: Zap,
        text: "Configuration, migration, integrations, and UAT with a clear timeline and milestones.",
      },
      {
        title: "Enablement",
        icon: Sparkles,
        text: "Team training, SOPs, and role-based access so everyone can work confidently from day one.",
      },
      {
        title: "Support & Growth",
        icon: Globe,
        text: "Ongoing support, enhancements, and optimization as your operations scale.",
      },
    ],
    []
  )

  const v = useMemo(() => {
    const fadeUp = {
      hidden: { opacity: 0, y: 24 },
      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    }

    const stagger = {
      hidden: {},
      show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
    }

    const softIn = {
      hidden: { opacity: 0, scale: 0.985 },
      show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
    }

    const wordStagger = {
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.06,
          delayChildren: 0.08,
        },
      },
    }

    const wordReveal = {
      hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.55, ease: "easeOut" },
      },
    }

    const processWordReveal = {
      hidden: { opacity: 0, y: 26, rotateX: -70, filter: "blur(10px)" },
      show: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      },
    }

    const processLine = {
      hidden: { scaleX: 0, opacity: 0 },
      show: {
        scaleX: 1,
        opacity: 1,
        transition: { duration: 0.8, ease: "easeOut", delay: 0.15 },
      },
    }

    return { fadeUp, stagger, softIn, wordStagger, wordReveal, processWordReveal, processLine }
  }, [])

  const handleContactModalOpen = () => setShowContactModal(true)

  const handleContactNow = () => {
    setShowContactModal(false)
    setShowFormModal(true)
  }

  const handleCloseFormModal = () => setShowFormModal(false)

  const shellBg = isDarkMode ? "bg-[#030712] text-white" : "bg-white text-gray-900"

  const heroBaseBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#020617_0%,#030712_100%)]"
    : "bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]"

  const aboutBg = isDarkMode ? "bg-[#060d18]" : "bg-[#f8fafc]"
  const offeringsBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#06101f_0%,#071427_100%)]"
    : "bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]"

  const techBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#071427_0%,#060d18_100%)]"
    : "bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fb_100%)]"

  const processBg = isDarkMode ? "bg-[#071427]" : "bg-white"
  const collabBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#060d18_0%,#071427_100%)]"
    : "bg-[linear-gradient(180deg,#ffffff_0%,#f7f9fc_100%)]"
  const ctaBg = isDarkMode ? "bg-[#071427]" : "bg-gray-50"

  const surface = isDarkMode ? "bg-[#081222]/84 border-white/10" : "bg-white/84 border-gray-200"
  const mutedText = isDarkMode ? "text-gray-300" : "text-gray-600"

  const inViewProps = reduceMotion
    ? { initial: false, whileInView: undefined }
    : { initial: "hidden", whileInView: "show" }

  const aboutHeadingWords = ["About", "Our", "Vision"]
  const serviceHeadingWords = ["Services", "That", "Move", "Business", "Forward"]
  const processHeadingWords = ["A", "proven", "delivery", "process"]
  const partnerHeadingWords = ["Trusted", "Partners"]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${shellBg}`}>
      <style>{`
        .marquee-wrap {
          overflow: hidden;
          position: relative;
          width: 100%;
        }

        .marquee-track {
          display: flex;
          width: max-content;
          gap: 20px;
        }

        .marquee-left {
          animation: marqueeLeft 35s linear infinite;
        }

        .marquee-right {
          animation: marqueeRight 35s linear infinite;
        }

        .marquee-wrap:hover .marquee-left,
        .marquee-wrap:hover .marquee-right {
          animation-play-state: paused;
        }

        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .vertical-marquee-shell {
          display: flex;
          flex-direction: column;
          gap: 0;
          will-change: transform;
        }

        .vertical-marquee-group {
          display: flex;
          flex-direction: column;
          gap: 0;
          flex-shrink: 0;
        }

        .vertical-up {
          animation: seamlessVerticalUp linear infinite;
        }

        .vertical-down {
          animation: seamlessVerticalDown linear infinite;
        }

        .vertical-up:hover,
        .vertical-down:hover {
          animation-play-state: paused;
        }

        @keyframes seamlessVerticalUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        @keyframes seamlessVerticalDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }

        .animated-gradient-text,
        .type-glow,
        .process-gradient-text,
        .partner-gradient-text,
        .hero-animated-text {
          background-size: 200% 200%;
          animation: gradientShift 6s ease infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <section className={`relative ${heroBaseBg} h-[82vh] min-h-[680px] flex items-center overflow-hidden`}>
        <div className="absolute inset-0">
          <img
            src={bannerImage}
            alt="Business Hub BD Banner"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-2xl text-left"
            variants={v.stagger}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
          >
            <motion.div
              variants={v.fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md"
            >
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white">
                Business Hub BD Solutions
              </span>
            </motion.div>

            <motion.h1
              variants={v.fadeUp}
              className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white"
            >
              Smart Digital Solutions
              <HeroAnimatedText reduceMotion={reduceMotion} />
            </motion.h1>

            <motion.p
              variants={v.fadeUp}
              className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-white/85"
            >
              We help businesses simplify operations with ERP, CRM, POS, inventory,
              and accounting solutions built for growth.
            </motion.p>

            <motion.div variants={v.fadeUp} className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={handleContactModalOpen}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition hover:scale-[1.02]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => navigate("/services")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                Our Services
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="about"
        className={`relative z-30 pt-14 sm:pt-16 lg:pt-20 pb-16 lg:pb-20 ${aboutBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
          >
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <span className="text-xs font-semibold tracking-[0.18em] uppercase">Who we are</span>
            </motion.div>

            <motion.h2
              variants={v.fadeUp}
              className="mt-5 text-3xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              {aboutHeadingWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
                  whileInView={
                    reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  transition={{ duration: 0.65, delay: index * 0.14 }}
                  viewport={{ once: false }}
                  className={`inline-block mr-3 ${
                    index === 1
                      ? "animated-gradient-text bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <AnimatedWords
              className={`mt-5 text-base sm:text-lg lg:text-xl leading-relaxed ${mutedText}`}
              text="We help businesses build practical digital systems for finance, sales, inventory, customer management, and operations with a cleaner, smarter, and more scalable setup."
              reduceMotion={reduceMotion}
              variants={v}
              once={false}
            />
          </motion.div>

          <div className="mt-10 space-y-5">
            <div className="marquee-wrap">
              <div className="marquee-track marquee-left">
                {[...aboutUsMarqueeImagesTop, ...aboutUsMarqueeImagesTop].map((item, index) => (
                  <div
                    key={`top-${item.id}-${index}`}
                    className={`relative w-[280px] sm:w-[320px] lg:w-[360px] h-[190px] sm:h-[210px] lg:h-[230px] shrink-0 overflow-hidden rounded-[26px] border ${
                      isDarkMode ? "border-white/10" : "border-gray-200"
                    } shadow-lg`}
                  >
                    <img src={item.src} alt={item.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white text-base sm:text-lg font-semibold">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="marquee-wrap">
              <div className="marquee-track marquee-right">
                {[...aboutUsMarqueeImagesBottom, ...aboutUsMarqueeImagesBottom].map((item, index) => (
                  <div
                    key={`bottom-${item.id}-${index}`}
                    className={`relative w-[240px] sm:w-[280px] lg:w-[320px] h-[160px] sm:h-[180px] lg:h-[200px] shrink-0 overflow-hidden rounded-[24px] border ${
                      isDarkMode ? "border-white/10" : "border-gray-200"
                    } shadow-md`}
                  >
                    <img src={item.src} alt={item.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-sm sm:text-base font-medium">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`relative pt-6 sm:pt-8 pb-14 lg:pb-20 ${offeringsBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div className="max-w-4xl" variants={v.stagger} {...inViewProps} viewport={{ amount: 0.25 }}>
            <motion.h2
              variants={v.fadeUp}
              className="mt-5 text-2xl sm:text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight"
            >
              {serviceHeadingWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={reduceMotion ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 28, rotateX: -80 }}
                  whileInView={
                    reduceMotion ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 1, y: 0, rotateX: 0 }
                  }
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  viewport={{ once: false }}
                  className={`inline-block mr-3 ${
                    index === 0 || index === 3
                      ? "type-glow bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
                      : ""
                  }`}
                  style={{ transformOrigin: "50% 100%" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <AnimatedWords
              className={`mt-4 text-base sm:text-lg ${mutedText}`}
              text="BUSINESS HUB designs, deploys, and supports systems that fit your workflow so your team works faster with fewer mistakes."
              reduceMotion={reduceMotion}
              variants={v}
              once={false}
            />

            <motion.div variants={v.fadeUp} className="mt-6 flex items-center gap-3">
              <div
                className={`h-[3px] w-24 rounded-full ${
                  isDarkMode
                    ? "bg-gradient-to-r from-blue-500/20 via-violet-500 to-cyan-400/20"
                    : "bg-gradient-to-r from-blue-500/20 via-violet-600 to-cyan-500/20"
                }`}
              />
              <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${mutedText}`}>
                Premium workflow stack
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.2 }}
          >
            {offerings.map((o, index) => {
              const gradients = [
                "from-blue-600 to-violet-600",
                "from-violet-600 to-indigo-600",
                "from-blue-500 to-indigo-600",
                "from-indigo-600 to-violet-600",
                "from-blue-600 to-sky-500",
                "from-violet-600 to-blue-600",
              ]

              return (
                <motion.div
                  key={o.title}
                  variants={v.softIn}
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  className={`group rounded-3xl border ${surface} backdrop-blur-xl overflow-hidden shadow-lg hover:shadow-2xl transition relative`}
                >
                  <div className="relative p-6">
                    <div className="flex items-start justify-between">
                      <motion.div
                        initial={reduceMotion ? false : { rotate: -8, scale: 0.9, opacity: 0 }}
                        whileInView={reduceMotion ? undefined : { rotate: 0, scale: 1, opacity: 1 }}
                        transition={{ duration: 0.55, delay: index * 0.08 }}
                        viewport={{ once: false }}
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center shadow-lg`}
                      >
                        <o.icon className="w-6 h-6 text-white" />
                      </motion.div>

                      <div className="opacity-0 group-hover:opacity-100 transition">
                        <ArrowRight className="w-5 h-5 text-violet-400" />
                      </div>
                    </div>

                    <motion.h3
                      initial={reduceMotion ? false : "hidden"}
                      whileInView={reduceMotion ? undefined : "show"}
                      viewport={{ once: false }}
                      variants={v.wordStagger}
                      className="mt-4 text-lg font-bold leading-snug"
                    >
                      {o.title.split(" ").map((word, i) => (
                        <motion.span
                          key={`${o.title}-${word}-${i}`}
                          variants={v.wordReveal}
                          className="inline-block mr-[0.35em]"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.h3>

                    <ul className="mt-3 space-y-2.5">
                      {o.points.map((p, pointIndex) => (
                        <motion.li
                          key={p}
                          initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: pointIndex * 0.08 }}
                          viewport={{ once: false }}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                          <span className={`text-sm ${mutedText}`}>{p}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center gap-3">
                      <button
                        onClick={() => navigate("/services")}
                        className={`text-sm font-semibold ${
                          isDarkMode ? "text-violet-300 hover:text-violet-200" : "text-violet-700 hover:text-violet-800"
                        } transition`}
                      >
                        Learn more
                      </button>

                      <span className={`${isDarkMode ? "text-gray-700" : "text-gray-300"}`}>•</span>

                      <button
                        onClick={handleContactModalOpen}
                        className={`text-sm font-semibold ${
                          isDarkMode ? "text-gray-200 hover:text-white" : "text-gray-700 hover:text-gray-900"
                        } transition`}
                      >
                        Get pricing
                      </button>
                    </div>
                  </div>

                  <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 opacity-80" />
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className={`relative py-16 lg:py-24 ${techBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className="grid lg:grid-cols-12 gap-10 items-start"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.2 }}
          >
            <motion.div className="lg:col-span-4" variants={v.fadeUp}>
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
                  isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
                }`}
              >
                <Cpu className="w-4 h-4 text-gray-400" />
                <span className="text-xs font-semibold tracking-[0.18em] uppercase">Technologies we use</span>
              </div>

              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                Built with a{" "}
                <span className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-400 bg-clip-text text-transparent">
                  modern stack
                </span>
              </h2>

              <AnimatedWords
                className={`mt-5 text-base sm:text-lg leading-relaxed ${mutedText}`}
                text="We work with modern programming languages and frameworks including TypeScript, JavaScript, React, Next.js, Express, C#, .NET, Python, PHP, Laravel, Dart, and cloud-first tools to build fast, scalable, and maintainable digital products."
                reduceMotion={reduceMotion}
                variants={v}
                once={false}
              />

              <div className="mt-7 space-y-4">
                {[
                  "Next.js and React for modern frontend delivery",
                  "Express, .NET, Python, and PHP for backend systems",
                  "Tailwind CSS and reusable UI patterns for clean design",
                ].map((item) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="lg:col-span-8" variants={v.fadeUp}>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                <VerticalTechColumn items={techStackColumnOne} direction="up" duration={20} isDarkMode={isDarkMode} />
                <VerticalTechColumn items={techStackColumnTwo} direction="down" duration={22} isDarkMode={isDarkMode} />
                <VerticalTechColumn items={techStackColumnThree} direction="up" duration={24} isDarkMode={isDarkMode} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={`${processBg} py-14 lg:py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
          >
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-5xl font-extrabold leading-tight"
              variants={v.wordStagger}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: false, amount: 0.6 }}
              style={{ perspective: 1000 }}
            >
              {processHeadingWords.map((word, index) => (
                <motion.span
                  key={word}
                  variants={v.processWordReveal}
                  className={`inline-block mr-3 ${
                    index === 1 || index === 2
                      ? "process-gradient-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent"
                      : ""
                  }`}
                  style={{ transformOrigin: "50% 100%" }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <ProcessAnimatedWords
              className={`mt-4 text-base sm:text-lg leading-relaxed ${mutedText}`}
              text="Clear milestones, practical training, and support you can rely on."
              reduceMotion={reduceMotion}
              variants={v}
              once={false}
            />

            <motion.div
              variants={v.processLine}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: false, amount: 0.6 }}
              className="mt-6 mx-auto h-[3px] w-28 origin-center rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />
          </motion.div>

          <motion.div
            className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.2 }}
          >
            {steps.map((s, idx) => {
              const stepGradients = [
                "from-blue-600 to-violet-600",
                "from-violet-600 to-indigo-600",
                "from-blue-500 to-indigo-600",
                "from-indigo-600 to-violet-600",
              ]

              return (
                <motion.div
                  key={s.title}
                  variants={v.fadeUp}
                  className={`relative rounded-3xl border ${surface} backdrop-blur-xl p-6 shadow-lg`}
                >
                  <div
                    className={`absolute -top-3 -left-3 w-10 h-10 rounded-2xl bg-gradient-to-r ${stepGradients[idx % stepGradients.length]} flex items-center justify-center shadow-lg`}
                  >
                    <span className="text-white font-extrabold text-sm">{idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                      <s.icon className="w-6 h-6 text-violet-400" />
                    </div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                  </div>

                  <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>{s.text}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className={`relative py-20 ${collabBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14 max-w-3xl mx-auto"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
          >
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <FaHandshake className="text-violet-500 text-sm" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase">Our Partners</span>
            </motion.div>

            <motion.h2
              variants={v.fadeUp}
              className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight"
            >
              {partnerHeadingWords.map((word, index) => (
                <motion.span
                  key={word}
                  initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
                  whileInView={
                    reduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  viewport={{ once: false }}
                  className={`inline-block mr-3 ${
                    index === 1
                      ? "partner-gradient-text bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>

            <AnimatedWords
              className={`mt-5 text-base sm:text-lg leading-relaxed ${mutedText}`}
              text="We collaborate with brands and organizations across multiple industries through polished, practical, and results-driven digital solutions."
              reduceMotion={reduceMotion}
              variants={v}
              once={false}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 sm:gap-8"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.2 }}
          >
            {collaborations.map((company, index) => (
              <motion.div
                key={company.name}
                variants={v.softIn}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 20 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: false, amount: 0.25 }}
                whileHover={reduceMotion ? undefined : { y: -6, scale: 1.03 }}
                className={`group ${
                  isDarkMode
                    ? "bg-[#0b1528] border-white/10"
                    : "bg-gradient-to-br from-gray-50 to-blue-50/40 border-gray-200"
                } border p-6 sm:p-8 rounded-[26px] shadow-lg hover:shadow-2xl transition-all duration-300 text-center relative overflow-hidden`}
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 opacity-90" />

                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-gradient-to-br from-blue-500/10 to-violet-500/10 group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={company.logo || "/placeholder.svg"}
                    alt={company.name}
                    className="max-h-12 w-auto object-contain"
                  />
                </div>

                <h3 className={`text-base sm:text-lg font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  {company.name}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${ctaBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
            className={`relative overflow-hidden rounded-[28px] sm:rounded-[32px] border ${
              isDarkMode ? "border-white/10 bg-[#0f172a]" : "border-gray-200 bg-white"
            } shadow-[0_20px_60px_rgba(0,0,0,0.12)]`}
          >
            <div className="relative grid lg:grid-cols-12 gap-8 p-8 md:p-10 lg:p-12 items-center">
              <motion.div variants={v.fadeUp} className="lg:col-span-7">
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${
                    isDarkMode
                      ? "border border-white/10 bg-white/5 text-white"
                      : "border border-gray-200 bg-gray-50 text-gray-900"
                  }`}
                >
                  <Zap className={`h-4 w-4 ${isDarkMode ? "text-white/80" : "text-gray-700"}`} />
                  <span className={`text-xs font-semibold tracking-wide ${isDarkMode ? "text-white/90" : "text-gray-700"}`}>
                    Strategy • Setup • Training • Support
                  </span>
                </div>

                <h2
                  className={`mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Build a smarter business system with a cleaner rollout.
                </h2>

                <p
                  className={`mt-4 max-w-2xl text-base sm:text-lg leading-relaxed ${
                    isDarkMode ? "text-white/70" : "text-gray-600"
                  }`}
                >
                  From QuickBooks and ERP to CRM, POS, and inventory workflows, we design a practical setup that feels
                  organized, scalable, and easy for your team to use.
                </p>

                <div className="mt-6 grid sm:grid-cols-3 gap-3 max-w-3xl">
                  {["Tailored implementation", "Smooth onboarding", "Reliable long-term support"].map((item) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 rounded-2xl px-4 py-3 border ${
                        isDarkMode ? "border-white/10 bg-white/5" : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <CheckCircle2 className={`h-4 w-4 ${isDarkMode ? "text-white/80" : "text-gray-700"}`} />
                      <span className={`text-sm ${isDarkMode ? "text-white/90" : "text-gray-700"}`}>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={v.fadeUp} className="lg:col-span-5">
                <div
                  className={`rounded-[28px] border p-6 sm:p-7 shadow-xl ${
                    isDarkMode ? "border-white/10 bg-white/5" : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <h3 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    Start with a better plan
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDarkMode ? "text-white/70" : "text-gray-600"}`}>
                    Let’s build the right system structure for your business with a more polished and efficient rollout.
                  </p>

                  <div className="mt-6 space-y-3">
                    <button
                      onClick={handleContactModalOpen}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-95 shadow-lg"
                    >
                      <Phone className="h-4 w-4" />
                      Book a Free Consultation
                    </button>

                    <button
                      onClick={() => navigate("/contact")}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition ${
                        isDarkMode
                          ? "border-white/20 bg-transparent text-white hover:bg-white/10"
                          : "border-gray-300 bg-white text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      Request Project Discussion
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div
                    className={`mt-6 rounded-2xl border px-4 py-4 ${
                      isDarkMode ? "border-white/10 bg-transparent" : "border-gray-200 bg-white"
                    }`}
                  >
                    <p className={`text-xs uppercase tracking-[0.18em] ${isDarkMode ? "text-white/45" : "text-gray-500"}`}>
                      What you get
                    </p>
                    <div className="mt-3 space-y-2">
                      {[
                        "Business workflow review",
                        "Implementation direction",
                        "Clear next-step recommendation",
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${isDarkMode ? "bg-white/70" : "bg-gray-500"}`} />
                          <span className={`text-sm ${isDarkMode ? "text-white/85" : "text-gray-700"}`}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        onContactNow={handleContactNow}
      />
      <ContactFormModal isOpen={showFormModal} onClose={handleCloseFormModal} />
    </div>
  )
}