"use client"

import { useMemo, useState } from "react"
import { useSelector } from "react-redux"
import { motion, useReducedMotion } from "framer-motion"
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  MessageSquare,
  Briefcase,
  Headphones,
  CheckCircle2,
} from "lucide-react"

const BANNER_IMAGE =
  "https://plus.unsplash.com/premium_photo-1773130444126-7fcebbe82255?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const BlurSlideText = ({ text, className = "", reduceMotion, delayStep = 0.04 }) => {
  const words = text.split(" ")

  return (
    <div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(10px)" }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.45, delay: index * delayStep, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.75 }}
          className="mr-[0.35em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

const ContactInfoCard = ({ item, isDarkMode, reduceMotion }) => {
  const Icon = item.icon

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: false, amount: 0.35 }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      className={`rounded-[24px] border p-5 shadow-[0_16px_40px_rgba(0,0,0,0.08)] ${
        isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className={`mt-4 text-lg font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>{item.title}</h3>
      <p className={`mt-2 text-sm leading-6 ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>{item.text}</p>
      <p className={`mt-3 text-sm font-semibold leading-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
        {item.value}
      </p>
    </motion.div>
  )
}

export default function ContactPage() {
  const { isDarkMode } = useSelector((state) => state.theme)
  const reduceMotion = useReducedMotion()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  })

  const infoCards = useMemo(
    () => [
      {
        title: "Office Address",
        text: "Visit our office for direct discussion and project planning.",
        value: "House# 72/B, Malibagh Chowdhurypara, Dhaka-1219, Bangladesh",
        icon: MapPin,
      },
      {
        title: "Call Us",
        text: "Talk with us for service inquiries and business discussion.",
        value: "+8801712-244886",
        icon: Phone,
      },
      {
        title: "WhatsApp & Email",
        text: "Reach out quickly for project communication and support.",
        value: "WhatsApp available • info@businesshubbd.com",
        icon: Mail,
      },
      {
        title: "Working Hours",
        text: "We are available during regular business hours.",
        value: "Sat – Thu: 9:00 AM – 6:00 PM | Friday: Closed",
        icon: Clock3,
      },
    ],
    []
  )

  const serviceTags = useMemo(
    () => [
      "ERP Solutions",
      "CRM Solutions",
      "POS Solutions",
      "Inventory Management",
      "Payroll Management",
      "Custom Software",
      "QuickBooks Services",
      "Web Development",
      "App Development",
      "Digital Marketing",
    ],
    []
  )

  const shellBg = isDarkMode ? "bg-[#030712] text-white" : "bg-white text-slate-900"
  const heroBaseBg = isDarkMode
    ? "bg-[linear-gradient(180deg,#020617_0%,#030712_100%)]"
    : "bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]"
  const sectionSoft = isDarkMode ? "bg-[#060d18]" : "bg-[#f8fafc]"
  const sectionAlt = isDarkMode ? "bg-[#071427]" : "bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]"
  const mutedText = isDarkMode ? "text-slate-300" : "text-slate-600"

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${shellBg}`}>
      <section className={`relative ${heroBaseBg} h-[82vh] min-h-[680px] flex items-center overflow-hidden`}>
        <div className="absolute inset-0">
          <img src={BANNER_IMAGE} alt="Contact banner" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/15" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 26 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl lg:col-span-7"
            >
              <div className="inline-flex rounded-full border border-purple-400/30 bg-gradient-to-r from-purple-600/25 to-violet-500/20 px-4 py-2 backdrop-blur-md">
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-purple-50">
                  Contact Us
                </span>
              </div>

              <h1 className="mt-6 text-[2rem] sm:text-[2.7rem] lg:text-[3.6rem] font-extrabold leading-[1.04] text-white">
                Let’s Build the Right
                <br />
                <span className="bg-gradient-to-r from-fuchsia-300 via-purple-400 to-violet-500 bg-clip-text text-transparent">
                  Digital Solution
                </span>
              </h1>

              <BlurSlideText
                text="Talk with us about ERP, CRM, software, websites, apps, accounting solutions, or marketing support."
                reduceMotion={reduceMotion}
                className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-[1.02rem]"
              />

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { icon: MessageSquare, label: "Project Discussion" },
                  { icon: Briefcase, label: "Business Consultation" },
                  { icon: Headphones, label: "Support & Inquiry" },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md"
                    >
                      <Icon className="h-4 w-4 text-white" />
                      <span className="text-sm font-medium text-white">{item.label}</span>
                    </div>
                  )
                })}
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 26 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="rounded-[28px] border border-white/10 bg-white/10 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-md">
                <div className="rounded-[22px] border border-white/10 bg-black/20 p-5">
                  <p className="text-sm font-semibold text-white">Quick contact details</p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-violet-300 shrink-0" />
                      <span className="text-sm text-white/90 leading-6">
                        House# 72/B, Malibagh Chowdhurypara
                        <br />
                        Dhaka-1219, Bangladesh
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-violet-300 shrink-0" />
                      <span className="text-sm text-white/90">+8801712-244886</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-4 w-4 text-violet-300 shrink-0" />
                      <span className="text-sm text-white/90">WhatsApp</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-violet-300 shrink-0" />
                      <span className="text-sm text-white/90">info@businesshubbd.com</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      "Sat – Thu: 9:00 AM – 6:00 PM",
                      "Friday: Closed",
                    ].map((point) => (
                      <div key={point} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-violet-300" />
                        <span className="text-sm text-white/85">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`relative py-16 lg:py-24 ${sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-white"
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">Get in touch</span>
            </div>

            <BlurSlideText
              text="Choose the best way to reach us for your next business, software, or digital growth project."
              reduceMotion={reduceMotion}
              className={`mt-5 text-2xl sm:text-3xl lg:text-[2.7rem] font-extrabold leading-[1.08] ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            />
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {infoCards.map((item) => (
              <ContactInfoCard
                key={item.title}
                item={item}
                isDarkMode={isDarkMode}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={`relative py-14 lg:py-20 ${sectionAlt}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: false, amount: 0.2 }}
              className="lg:col-span-7"
            >
              <div
                className={`rounded-[30px] border p-6 sm:p-8 ${
                  isDarkMode ? "border-white/10 bg-[#081224]" : "border-slate-200 bg-white"
                } shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
              >
                <h2 className={`text-2xl font-extrabold sm:text-3xl ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  Send us a message
                </h2>
                <p className={`mt-3 text-sm sm:text-base ${mutedText}`}>
                  Share your project details and we’ll get back to you with the right direction.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={`mb-2 block text-sm font-medium ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                      Full Name
                    </label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      placeholder="Your name"
                      className={`w-full rounded-2xl border px-4 py-3 outline-none transition ${
                        isDarkMode
                          ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/35"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                      Email Address
                    </label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="Enter your email"
                      className={`w-full rounded-2xl border px-4 py-3 outline-none transition ${
                        isDarkMode
                          ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/35"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                      Company Name
                    </label>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      type="text"
                      placeholder="Your company"
                      className={`w-full rounded-2xl border px-4 py-3 outline-none transition ${
                        isDarkMode
                          ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/35"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                      Service Type
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 outline-none transition ${
                        isDarkMode
                          ? "border-white/10 bg-white/[0.04] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    >
                      <option value="">Select a service</option>
                      {serviceTags.map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label className={`mb-2 block text-sm font-medium ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                    Project Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us about your project, goals, or support need..."
                    className={`w-full rounded-[24px] border px-4 py-3 outline-none transition ${
                      isDarkMode
                        ? "border-white/10 bg-white/[0.04] text-white placeholder:text-white/35"
                        : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
                    }`}
                  />
                </div>

                <button className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(79,70,229,0.28)] transition hover:-translate-y-0.5">
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              viewport={{ once: false, amount: 0.2 }}
              className="lg:col-span-5"
            >
              <div
                className={`rounded-[30px] border p-6 sm:p-8 ${
                  isDarkMode ? "border-white/10 bg-[#081224]" : "border-slate-200 bg-white"
                } shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
              >
                <h3 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  Why contact us?
                </h3>

                <div className="mt-6 space-y-4">
                  {[
                    "Discuss ERP, CRM, POS, payroll, and inventory systems",
                    "Plan custom software, website, or mobile app development",
                    "Get guidance for accounting and QuickBooks solutions",
                    "Explore digital marketing and growth strategy support",
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />
                      <span className={`${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>{point}</span>
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-8 rounded-[24px] border p-5 ${
                    isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className={`text-xs uppercase tracking-[0.18em] ${isDarkMode ? "text-white/45" : "text-slate-500"}`}>
                    Working Hours
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <span className={`${mutedText}`}>Sat – Thu</span>
                      <span className={`font-semibold text-right ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                        9:00 AM – 6:00 PM
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className={`${mutedText}`}>Friday</span>
                      <span className={`font-semibold text-right ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                        Closed
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-5 rounded-[24px] border p-5 ${
                    isDarkMode ? "border-white/10 bg-white/[0.04]" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className={`text-xs uppercase tracking-[0.18em] ${isDarkMode ? "text-white/45" : "text-slate-500"}`}>
                    Direct Contact
                  </p>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-4 w-4 text-violet-500 shrink-0" />
                      <span className={`${isDarkMode ? "text-white/90" : "text-slate-800"} leading-6`}>
                        House# 72/B, Malibagh Chowdhurypara
                        <br />
                        Dhaka-1219, Bangladesh
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-violet-500" />
                      <span className={`${isDarkMode ? "text-white/90" : "text-slate-800"}`}>+8801712-244886</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-4 w-4 text-violet-500" />
                      <span className={`${isDarkMode ? "text-white/90" : "text-slate-800"}`}>WhatsApp</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-violet-500" />
                      <span className={`${isDarkMode ? "text-white/90" : "text-slate-800"}`}>info@businesshubbd.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`pb-16 lg:pb-24 ${sectionSoft}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: false, amount: 0.2 }}
            className={`overflow-hidden rounded-[30px] border ${
              isDarkMode ? "border-white/10 bg-[#081224]" : "border-slate-200 bg-white"
            } shadow-[0_20px_60px_rgba(0,0,0,0.08)]`}
          >
            <div className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2">
                <MapPin className="h-4 w-4 text-violet-500" />
                <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDarkMode ? "text-violet-300" : "text-violet-700"}`}>
                  Our Location
                </span>
              </div>

              <h2 className={`mt-5 text-2xl sm:text-3xl font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Find us on the map
              </h2>
              <p className={`mt-3 ${mutedText}`}>
                House# 72/B, Malibagh Chowdhurypara, Dhaka-1219, Bangladesh
              </p>
            </div>

            <div className="h-[420px] w-full">
              <iframe
                title="Business Hub BD Location Map"
                src="https://maps.google.com/maps?q=House%2072%2FB%2C%20Malibagh%20Chowdhurypara%2C%20Dhaka-1219%2C%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
