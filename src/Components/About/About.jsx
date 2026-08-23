"use client"

import { useMemo, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
  ShieldCheck,
  Users,
  Globe2,
  Lightbulb,
  Rocket,
  HeartHandshake,
  Building2,
  Phone,
  Star,
  Quote,
} from "lucide-react"
import { FaHandshake } from "react-icons/fa"

import logo1 from "../../collaboration/ara_technologies_logo-removebg-preview.png"
import logo2 from "../../collaboration/BBCF-removebg-preview.png"
import logo3 from "../../collaboration/BCRC-removebg-preview.png"
import logo4 from "../../collaboration/ETL-removebg-preview.png"
import logo5 from "../../collaboration/Footmark-removebg-preview.png"
import logo6 from "../../collaboration/Gen_Air-removebg-preview.png"

import { ContactModal, ContactFormModal } from "../Add Modal/contact-modals"

const HERO_BANNER_IMAGE =
  "https://plus.unsplash.com/premium_photo-1772552491096-9c568e128b36?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const AnimatedWords = ({ text, className = "", once = false, reduceMotion, variants }) => {
  return (
    <motion.div
      className={className}
      variants={variants.wordStagger}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "show"}
      viewport={{ once, amount: 0.45 }}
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

const MetricCard = ({ item, isDarkMode, reduceMotion, variants }) => {
  const Icon = item.icon

  return (
    <motion.div
      variants={variants.softIn}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className={`rounded-[28px] border p-6 backdrop-blur-xl shadow-lg transition-all duration-300 ${
        isDarkMode
          ? "border-white/10 bg-white/[0.04]"
          : "border-gray-200 bg-white/90"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>{item.label}</p>
          <h3 className={`mt-2 text-3xl font-extrabold tracking-tight ${isDarkMode ? "text-white" : "text-gray-900"}`}>
            {item.value}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 text-white shadow-lg">
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <p className={`mt-4 text-sm leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
        {item.note}
      </p>
    </motion.div>
  )
}

const ValueCard = ({ item, isDarkMode, reduceMotion, variants, index }) => {
  const Icon = item.icon

  const gradients = [
    "from-blue-600 to-violet-600",
    "from-violet-600 to-indigo-600",
    "from-cyan-500 to-blue-600",
    "from-indigo-600 to-violet-600",
  ]

  return (
    <motion.div
      variants={variants.softIn}
      whileHover={reduceMotion ? undefined : { y: -7 }}
      className={`group rounded-[30px] border p-6 shadow-lg transition-all duration-300 ${
        isDarkMode
          ? "border-white/10 bg-[#0b1528]/80"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} text-white shadow-lg`}>
        <Icon className="h-6 w-6" />
      </div>

      <h3 className={`mt-5 text-xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
      <p className={`mt-3 text-sm leading-7 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>{item.text}</p>
    </motion.div>
  )
}

const TimelineItem = ({ item, index, isDarkMode, reduceMotion, variants }) => {
  return (
    <motion.div
      variants={variants.fadeUp}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="relative pl-10"
    >
      <div className="absolute left-0 top-1.5 flex flex-col items-center">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 text-[11px] font-bold text-white shadow-lg">
          {index + 1}
        </div>
        {index !== 3 && (
          <div className={`mt-2 h-24 w-px ${isDarkMode ? "bg-white/10" : "bg-gray-200"}`} />
        )}
      </div>

      <div className={`rounded-[24px] border p-5 shadow-md ${
        isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
      }`}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">{item.phase}</p>
        <h3 className={`mt-2 text-lg font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
        <p className={`mt-2 text-sm leading-7 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>{item.text}</p>
      </div>
    </motion.div>
  )
}

export default function AboutPage() {
  const navigate = useNavigate()
  const { isDarkMode } = useSelector((state) => state.theme)
  const reduceMotion = useReducedMotion()

  const [showContactModal, setShowContactModal] = useState(false)
  const [showFormModal, setShowFormModal] = useState(false)

  const handleContactModalOpen = () => setShowContactModal(true)
  const handleContactNow = () => {
    setShowContactModal(false)
    setShowFormModal(true)
  }
  const handleCloseFormModal = () => setShowFormModal(false)

  const metrics = useMemo(
    () => [
      {
        label: "Projects Delivered",
        value: "120+",
        note: "From accounting systems to CRM, POS, ERP, and custom operational workflows.",
        icon: Rocket,
      },
      {
        label: "Business Verticals",
        value: "15+",
        note: "Supporting retail, logistics, healthcare, services, distribution, and growing teams.",
        icon: Building2,
      },
      {
        label: "Client Satisfaction",
        value: "98%",
        note: "Built on practical implementation, responsive support, and user-friendly rollout.",
        icon: HeartHandshake,
      },
    ],
    []
  )

  const values = useMemo(
    () => [
      {
        title: "Practical First",
        text: "We build systems around real business operations, not just features. Every recommendation is made to reduce friction and improve clarity for daily teams.",
        icon: Target,
      },
      {
        title: "Built for Trust",
        text: "We care about clean processes, secure access, reliable data, and transparent communication through every stage of delivery and support.",
        icon: ShieldCheck,
      },
      {
        title: "Human-Centered",
        text: "The best digital transformation only works when people can actually use it. We design onboarding and workflows that feel simple and intuitive.",
        icon: Users,
      },
      {
        title: "Growth Mindset",
        text: "Our systems are designed to scale with your operations, making future expansion easier without constant rework or complexity.",
        icon: Globe2,
      },
    ],
    []
  )

  const timeline = useMemo(
    () => [
      {
        phase: "Step 01",
        title: "Understand the business deeply",
        text: "We start by learning your processes, pain points, reporting needs, and team workflow before recommending any solution path.",
      },
      {
        phase: "Step 02",
        title: "Design the right digital structure",
        text: "We map the system architecture, user flow, modules, permissions, integrations, and priorities for a cleaner implementation path.",
      },
      {
        phase: "Step 03",
        title: "Launch with confidence",
        text: "From setup and migration to testing and training, we help your team transition smoothly with fewer mistakes and better visibility.",
      },
      {
        phase: "Step 04",
        title: "Support long-term growth",
        text: "After launch, we keep improving the system with support, refinements, reporting logic, and scalable upgrades as the business grows.",
      },
    ],
    []
  )

  const partners = useMemo(
    () => [
      { name: "Ara Tech", logo: logo1 },
      { name: "BBCF", logo: logo2 },
      { name: "BCRC", logo: logo3 },
      { name: "ETL", logo: logo4 },
      { name: "Footmark", logo: logo5 },
      { name: "Gen Air", logo: logo6 },
    ],
    []
  )

  const testimonials = useMemo(
    () => [
      {
        name: "Operations Team",
        role: "Retail Management",
        text: "The new system made our daily reporting faster and much easier to track across multiple teams.",
      },
      {
        name: "Finance Lead",
        role: "Accounts & Reporting",
        text: "What stood out most was how practical the setup was. It solved actual workflow problems, not just software problems.",
      },
      {
        name: "Business Director",
        role: "Growing Enterprise",
        text: "Their rollout felt structured, premium, and clear from start to finish. Our team adopted it quickly.",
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
      show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
    }

    const softIn = {
      hidden: { opacity: 0, scale: 0.985 },
      show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
    }

    const wordStagger = {
      hidden: {},
      show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
    }

    const wordReveal = {
      hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.55, ease: "easeOut" },
      },
    }

    return { fadeUp, stagger, softIn, wordStagger, wordReveal }
  }, [])

  const shellBg = isDarkMode ? "bg-[#030712] text-white" : "bg-white text-gray-900"
  const heroBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#020617_0%,#030712_100%)]"
    : "bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]"
  const sectionSoft = isDarkMode ? "bg-[#071427]" : "bg-[#f8fafc]"
  const sectionClean = isDarkMode ? "bg-[#060d18]" : "bg-white"
  const ctaBg = isDarkMode ? "bg-[#071427]" : "bg-gray-50"
  const mutedText = isDarkMode ? "text-gray-300" : "text-gray-600"

  const inViewProps = reduceMotion
    ? { initial: false, whileInView: undefined }
    : { initial: "hidden", whileInView: "show" }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${shellBg}`}>
      <style>{`
        .animated-gradient-text,
        .glow-gradient-text {
          background-size: 200% 200%;
          animation: gradientShift 6s ease infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <section className={`relative ${heroBg} h-[82vh] min-h-[680px] flex items-center overflow-hidden`}>
        <div className="absolute inset-0">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Business Hub BD AI banner"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-4xl"
            variants={v.stagger}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
          >
            <motion.div
              variants={v.fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-white backdrop-blur-md"
            >
            
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">About Business Hub BD</span>
            </motion.div>

            <motion.h1
              variants={v.fadeUp}
              className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl"
            >
              Smart business systems,
              <span className="glow-gradient-text block bg-gradient-to-r from-orange-300 via-amber-300 to-red-400 bg-clip-text text-transparent">
                built to scale.
              </span>
            </motion.h1>

            <motion.p
              variants={v.fadeUp}
              className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"
            >
              We build clean, practical digital solutions for operations, finance, CRM, and growth.
            </motion.p>

            <motion.div variants={v.fadeUp} className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={handleContactModalOpen}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition hover:scale-[1.02]"
              >
                Let’s Talk
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => navigate("/services")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                Explore Services
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-3xl" variants={v.stagger} {...inViewProps} viewport={{ amount: 0.25 }}>
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <Lightbulb className="h-4 w-4 text-violet-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">Our story</span>
            </motion.div>

            <motion.h2 variants={v.fadeUp} className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              We help organizations move from
              <span className="animated-gradient-text ml-3 inline-block bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
                fragmented tools to focused systems.
              </span>
            </motion.h2>

            <AnimatedWords
              className={`mt-5 text-base sm:text-lg leading-8 ${mutedText}`}
              text="Our approach is simple: understand the business first, then create the right structure with practical technology. We believe digital transformation should feel clear, elegant, and genuinely useful for the people who rely on it every day."
              reduceMotion={reduceMotion}
              variants={v}
            />
          </motion.div>

          <motion.div
            className="mt-10 grid gap-5 md:grid-cols-3"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.15 }}
          >
            {metrics.map((item) => (
              <MetricCard
                key={item.label}
                item={item}
                isDarkMode={isDarkMode}
                reduceMotion={reduceMotion}
                variants={v}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${sectionClean}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid items-start gap-12 lg:grid-cols-12"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.2 }}
          >
            <motion.div variants={v.fadeUp} className="lg:col-span-5">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                  isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
                }`}
              >
                <Star className="h-4 w-4 text-violet-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">Core values</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                The principles behind every solution we deliver.
              </h2>

              <p className={`mt-5 text-base leading-8 ${mutedText}`}>
                We care about clarity, efficiency, usability, and sustainable growth. That means every project is shaped not only by technical capability, but by how well it works for real people and real operations.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Clear workflows over unnecessary complexity",
                  "Reliable implementation with long-term thinking",
                  "A polished user experience for every stakeholder",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-violet-500" />
                    <span className={`text-sm leading-7 ${mutedText}`}>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="lg:col-span-7 grid gap-5 sm:grid-cols-2" variants={v.stagger}>
              {values.map((item, index) => (
                <ValueCard
                  key={item.title}
                  item={item}
                  index={index}
                  isDarkMode={isDarkMode}
                  reduceMotion={reduceMotion}
                  variants={v}
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div className="max-w-3xl" variants={v.stagger} {...inViewProps} viewport={{ amount: 0.25 }}>
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <Target className="h-4 w-4 text-violet-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">How we work</span>
            </motion.div>

            <motion.h2 variants={v.fadeUp} className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              A cleaner process from discovery to long-term success.
            </motion.h2>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-8 lg:grid-cols-2"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.15 }}
          >
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <TimelineItem
                  key={item.phase}
                  item={item}
                  index={index}
                  isDarkMode={isDarkMode}
                  reduceMotion={reduceMotion}
                  variants={v}
                />
              ))}
            </div>

            <motion.div variants={v.fadeUp}>
              <div className={`sticky top-24 rounded-[32px] border p-7 shadow-xl ${
                isDarkMode ? "border-white/10 bg-[#0b1528]" : "border-gray-200 bg-white"
              }`}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">Mission</p>
                <h3 className={`mt-3 text-2xl font-extrabold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  Turn operational complexity into clarity.
                </h3>
                <p className={`mt-4 text-sm leading-8 ${mutedText}`}>
                  Our mission is to give businesses better visibility, smoother execution, and stronger confidence through systems that are well-designed, easy to use, and built around real outcomes.
                </p>

                <div className={`mt-6 rounded-[24px] border p-5 ${
                  isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-gray-50"
                }`}>
                  <p className={`text-sm font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>What clients usually gain</p>
                  <div className="mt-4 space-y-3">
                    {[
                      "Fewer manual errors",
                      "Clearer reporting and visibility",
                      "Stronger team adoption",
                      "A system that scales with growth",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-500" />
                        <span className={`text-sm ${mutedText}`}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${sectionClean}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mx-auto max-w-3xl"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
          >
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <Quote className="h-4 w-4 text-violet-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">Client voice</span>
            </motion.div>

            <motion.h2 variants={v.fadeUp} className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Results people can feel in the workflow.
            </motion.h2>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-5 lg:grid-cols-3"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.15 }}
          >
            {testimonials.map((item) => (
              <motion.div
                key={item.name + item.role}
                variants={v.softIn}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className={`rounded-[28px] border p-6 shadow-lg ${
                  isDarkMode ? "border-white/10 bg-[#0b1528]/80" : "border-gray-200 bg-white"
                }`}
              >
                <Quote className="h-8 w-8 text-violet-500" />
                <p className={`mt-4 text-sm leading-8 ${mutedText}`}>{item.text}</p>
                <div className={`mt-6 border-t pt-4 ${isDarkMode ? "border-white/10" : "border-gray-200"}`}>
                  <h3 className={`font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{item.name}</h3>
                  <p className={`mt-1 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>{item.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12 mx-auto max-w-3xl"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
          >
            <motion.div
              variants={v.fadeUp}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-gray-200 bg-white"
              }`}
            >
              <FaHandshake className="text-sm text-violet-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">Trusted by partners</span>
            </motion.div>

            <motion.h2 variants={v.fadeUp} className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Growing with organizations across industries.
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6"
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.15 }}
          >
            {partners.map((company) => (
              <motion.div
                key={company.name}
                variants={v.softIn}
                whileHover={reduceMotion ? undefined : { y: -5, scale: 1.02 }}
                className={`rounded-[26px] border p-6 text-center shadow-lg ${
                  isDarkMode
                    ? "border-white/10 bg-[#0b1528]"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex h-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-cyan-400/10">
                  <img src={company.logo} alt={company.name} className="max-h-12 w-auto object-contain" />
                </div>
                <h3 className={`mt-4 text-sm font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}>{company.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`py-16 lg:py-24 ${ctaBg}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={v.stagger}
            {...inViewProps}
            viewport={{ amount: 0.25 }}
            className={`overflow-hidden rounded-[32px] border shadow-[0_20px_60px_rgba(0,0,0,0.12)] ${
              isDarkMode ? "border-white/10 bg-[#0f172a]" : "border-gray-200 bg-white"
            }`}
          >
            <div className="grid gap-8 p-8 md:p-10 lg:grid-cols-12 lg:p-12">
              <motion.div variants={v.fadeUp} className="lg:col-span-8">
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${
                    isDarkMode
                      ? "border border-white/10 bg-white/5 text-white"
                      : "border border-gray-200 bg-gray-50 text-gray-900"
                  }`}
                >
             
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">Let’s build something better</span>
                </div>

                <h2 className={`mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}>
                  Ready to create a more polished and scalable business system?
                </h2>

                <p className={`mt-4 max-w-2xl text-base leading-8 ${isDarkMode ? "text-white/70" : "text-gray-600"}`}>
                  Whether you are improving accounting, CRM, operations, inventory, or reporting, we can help shape the right setup for your next stage of growth.
                </p>
              </motion.div>

              <motion.div variants={v.fadeUp} className="lg:col-span-4">
                <div className={`rounded-[28px] border p-6 ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-gray-200 bg-gray-50"
                }`}>
                  <div className="space-y-3">
                    <button
                      onClick={handleContactModalOpen}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
                    >
                      <Phone className="h-4 w-4" />
                      Book a Consultation
                    </button>

                    <button
                      onClick={() => navigate("/contact")}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition ${
                        isDarkMode
                          ? "border-white/20 bg-transparent text-white hover:bg-white/10"
                          : "border-gray-300 bg-white text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      Contact Our Team
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className={`mt-6 rounded-2xl border p-4 ${
                    isDarkMode ? "border-white/10 bg-transparent" : "border-gray-200 bg-white"
                  }`}>
                    <p className={`text-xs uppercase tracking-[0.18em] ${isDarkMode ? "text-white/45" : "text-gray-500"}`}>
                      Included in the first conversation
                    </p>
                    <div className="mt-3 space-y-2">
                      {["Workflow review", "System direction", "Clear next-step recommendation"].map((item) => (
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