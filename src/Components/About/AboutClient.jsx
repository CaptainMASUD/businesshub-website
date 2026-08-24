"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaLaptopCode,
  FaUsersCog,
  FaHandshake,
  FaRocket,
  FaDatabase,
  FaLightbulb,
  FaChartLine,
  FaBuilding,
  FaQuoteLeft,
  FaStar,
  FaBullseye,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const storyPoints = [
  "Real business problem solving",
  "Client expectation management",
  "Team workflow understanding",
  "Digital transformation planning",
];

const journeyCards = [
  {
    number: "01",
    title: "Industry Experience",
    desc: "Years of hands-on software industry work created a deep understanding of how real businesses operate.",
    icon: FaLaptopCode,
  },
  {
    number: "02",
    title: "Problem Understanding",
    desc: "From team pressure to client needs, every challenge helped shape a practical business-first mindset.",
    icon: FaLightbulb,
  },
  {
    number: "03",
    title: "Business Hub BD Vision",
    desc: "Business Hub BD (known as Business Hub) was created to connect business knowledge, technical skill, and long-term partnership.",
    icon: FaBuilding,
  },
  {
    number: "04",
    title: "Growth Partnership",
    desc: "We build systems that support companies today and stay scalable for the future.",
    icon: FaRocket,
  },
];

const values = [
  {
    title: "Business Understanding",
    desc: "We study how your company works before designing any solution.",
    icon: FaChartLine,
  },
  {
    title: "Technical Knowledge",
    desc: "We build secure, scalable, and practical systems for real operations.",
    icon: FaDatabase,
  },
  {
    title: "Teamwork Culture",
    desc: "We work closely with your people so the software fits the team.",
    icon: FaUsersCog,
  },
  {
    title: "Long-Term Relationship",
    desc: "We believe software is not only delivery, it is ongoing support.",
    icon: FaHandshake,
  },
];

const missionVision = [
  {
    label: "Our Mission",
    title: "Build practical software that makes business work easier.",
    desc: "Our mission at Business Hub BD is to help companies reduce manual pressure, connect teams, and manage daily operations through clean, secure, and scalable digital systems.",
    icon: FaBullseye,
    points: [
      "Simplify daily operations",
      "Reduce manual work",
      "Create tools teams can use",
    ],
  },
  {
    label: "Our Vision",
    title: "Become a trusted digital partner for growing businesses.",
    desc: "Our vision is to support companies with long-term technology, better automation, and reliable systems that grow with their future goals.",
    icon: FaRocket,
    points: [
      "Support long-term growth",
      "Improve business decisions",
      "Build lasting partnerships",
    ],
  },
];

export default function AboutClient() {
  const heroBannerUrl =
    "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1783248582/ChatGPT_Image_Jul_5_2026_04_49_34_PM_dhsgyk.png";

  const ceoImageUrl =
    "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1783248443/WhatsApp_Image_2026-07-04_at_10.38.44_PM_ubhxr2.jpg";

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

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .site-font .premium-button,
          .site-font .soft-card,
          .site-font img {
            transition: none !important;
          }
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

        .hero-word-frame {
          position: relative;
          display: inline-flex;
          width: min(86vw, 760px);
          height: clamp(3.35rem, 5.4vw, 5.55rem);
          align-items: center;
          justify-content: center;
          vertical-align: middle;
        }

        .hero-auto-word {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(2.6rem, 5.35vw, 5.4rem);
          line-height: 0.95;
          letter-spacing: -0.075em;
          white-space: nowrap;
          filter: drop-shadow(0 2px 0 rgba(255, 255, 255, 0.75))
            drop-shadow(0 14px 30px rgba(37, 99, 235, 0.24));
        }

        @media (max-width: 639px) {
          .hero-word-frame {
            width: min(92vw, 440px);
            height: 3.8rem;
          }

          .hero-auto-word {
            font-size: clamp(2.1rem, 10.5vw, 3.2rem);
            white-space: normal;
            text-align: center;
            letter-spacing: -0.065em;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="bg-[#F8FAFC] pt-[78px] sm:pt-[84px] lg:pt-[86px] xl:pt-[90px]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden bg-[#F8FAFC]"
        >
          <img
            src={heroBannerUrl}
            alt="Business Hub BD (Business Hub) about banner"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full object-contain lg:h-[520px] lg:object-cover lg:object-center xl:h-[540px] 2xl:h-[560px]"
          />
        </motion.div>
      </section>

      {/* Our Story */}
      <section
        id="our-story"
        className="relative overflow-hidden bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="absolute left-[-130px] top-20 h-[260px] w-[260px] rounded-full bg-[#1D4ED8]/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-140px] h-[280px] w-[280px] rounded-full bg-[#0F172A]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="soft-card overflow-hidden rounded-[2rem] border border-white bg-white"
          >
            <div className="relative h-[360px] overflow-hidden sm:h-[470px]">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Business Hub BD software planning and development"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/78 via-[#0F172A]/18 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-[1.4rem] border border-white/16 bg-white/14 p-5 text-white backdrop-blur-md">
                <FaQuoteLeft className="mb-4 text-2xl text-[#93C5FD]" />
                <p className="text-lg font-extrabold leading-7 tracking-[-0.04em] sm:text-2xl sm:leading-8">
                  Experience became the foundation. Business Hub BD became the
                  vision.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <FaStar className="text-[#1D4ED8]" />
              Our Story
            </div>

            <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl md:text-5xl">
              Created from real problems, real projects, and real business
              pressure.
            </h2>

            <div className="mt-6 space-y-5 text-sm font-medium leading-8 text-[#64748B] sm:text-base">
              <p>
                Mahmudur Rahman, CEO and Founder of Business Hub BD (popularly
                known in the market as Business Hub), has spent 15 years in the
                software industry. Through this journey, he worked closely with
                real business problems, team challenges, client expectations,
                digital transformation needs, and the pressure of building
                systems that actually work.
              </p>

              <p>
                Business Hub BD was created from that experience. It became a
                place where business understanding, technical knowledge,
                teamwork, and long-term relationships come together under one
                company vision. Whether known as Business Hub BD or Business
                Hub, our commitment remains the same: delivering excellence and
                practical reliability.
              </p>

              <p>
                Our goal is simple: help companies reduce manual work, connect
                their operations, and build digital systems that their teams can
                use with confidence every day.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {storyPoints.map((item) => (
                <div
                  key={item}
                  className="soft-card flex items-start gap-3 rounded-2xl border border-white bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#BFDBFE]"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                  <p className="text-sm font-bold leading-6 text-[#334155]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founder Quote */}
      <section className="bg-[#F1F5F9] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] bg-[#0F172A] p-5 text-white shadow-[0_24px_90px_rgba(15,23,42,0.18)] sm:p-7 lg:p-10"
          >
            <div className="absolute right-[-80px] top-[-80px] h-[220px] w-[220px] rounded-full bg-[#2563EB]/20 blur-3xl" />
            <div className="absolute bottom-[-100px] left-[-90px] h-[240px] w-[240px] rounded-full bg-white/8 blur-3xl" />

            <div className="relative grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
              <div className="overflow-hidden rounded-[1.65rem] border border-white/10 bg-white/[0.06] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.20)]">
                <div className="relative h-[360px] overflow-hidden rounded-[1.35rem] sm:h-[460px] lg:h-[520px]">
                  <img
                    src={ceoImageUrl}
                    alt="Mahmudur Rahman, CEO and Founder of Business Hub BD (Business Hub)"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#020617]/88 via-[#020617]/42 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#93C5FD]">
                      CEO & Founder
                    </p>

                    <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.05em] text-white sm:text-3xl">
                      Mahmudur Rahman
                    </h3>
                  </div>
                </div>
              </div>

              <div>
                <div className="brand-gradient blue-glow flex h-16 w-16 items-center justify-center rounded-full text-3xl text-white">
                  <FaQuoteLeft />
                </div>

                <h2 className="mt-6 text-3xl font-medium tracking-[-0.055em] sm:text-4xl lg:text-5xl">
                  Founder Message
                </h2>

                <p className="mt-3 text-sm font-bold uppercase tracking-[0.22em] text-[#93C5FD]">
                  Mahmudur Rahman
                </p>

                <p className="mt-7 text-xl font-semibold leading-9 tracking-[-0.03em] text-white/88 sm:text-2xl sm:leading-10">
                  “Business Hub BD was built from experience — not theory. We know
                  the pressure of business operations, client expectations, team
                  coordination, and software delivery. That is why Business Hub
                  builds solutions that are practical, clean, secure, and ready
                  for long-term business growth.”
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {[
                    "Practical Systems",
                    "Clean Workflow",
                    "Secure Build",
                    "Long-Term Support",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-bold text-white/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8] sm:text-sm">
              Our Journey
            </p>

            <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-5xl">
              From experience to a complete business software company
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              Business Hub BD is not only about software development. It is
              about understanding business pain points and building the right
              digital solution around them.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeyCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="soft-card group relative overflow-hidden rounded-[1.65rem] border border-white bg-white p-6 transition duration-300 hover:-translate-y-1"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#EFF6FF] transition group-hover:bg-[#DBEAFE]" />

                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="brand-gradient flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-[0_12px_28px_rgba(37,99,235,0.16)] transition group-hover:scale-105">
                        <Icon />
                      </div>

                      <span className="text-3xl font-extrabold tracking-[-0.08em] text-[#CBD5E1]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm font-medium leading-7 text-[#64748B]">
                      {item.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F1F5F9] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 grid gap-5 md:grid-cols-[0.95fr_1.05fr] md:items-end"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                <FaBullseye className="text-[#1D4ED8]" />
                What We Believe
              </div>

              <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] md:text-5xl">
                The values behind every Business Hub BD solution
              </h2>
            </div>

            <p className="max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base">
              Every project at Business Hub BD is handled with business-first
              thinking, strong technical planning, teamwork, and a support
              mindset.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="soft-card group rounded-[1.65rem] border border-white bg-white p-6 transition duration-300 hover:-translate-y-1"
                >
                  <div className="brand-gradient mb-6 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-[0_14px_34px_rgba(37,99,235,0.18)] transition group-hover:scale-105">
                    <Icon />
                  </div>

                  <h3 className="text-xl font-extrabold tracking-[-0.045em] text-[#0F172A]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm font-medium leading-7 text-[#64748B]">
                    {item.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F8FAFC] px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#475569] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                <FaBullseye className="text-[#1D4ED8]" />
                Mission & Vision
              </div>

              <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl md:text-5xl">
                Clear purpose, stronger business future.
              </h2>
            </div>

            <p className="max-w-2xl text-sm font-medium leading-7 text-[#64748B] sm:text-base lg:ml-auto">
              Business Hub BD is built around one simple flow: understand real
              business problems, create useful digital systems, and support
              companies as they grow.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {missionVision.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.55 }}
                  className="soft-card group relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#BFDBFE] sm:p-8"
                >
                  <div className="absolute right-[-60px] top-[-60px] h-[190px] w-[190px] rounded-full bg-[#1D4ED8]/8 blur-3xl transition group-hover:bg-[#1D4ED8]/12" />
                  <div className="absolute bottom-[-80px] left-[-70px] h-[170px] w-[170px] rounded-full bg-[#7C3AED]/7 blur-3xl" />

                  <div className="relative">
                    <div className="mb-8 flex items-start justify-between gap-5">
                      <div className="brand-gradient flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-2xl text-white shadow-[0_14px_34px_rgba(37,99,235,0.18)] transition group-hover:scale-105">
                        <Icon />
                      </div>

                      <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#1D4ED8]">
                        {item.label}
                      </span>
                    </div>

                    <h3 className="max-w-xl text-2xl font-medium leading-tight tracking-[-0.055em] text-[#0F172A] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-sm font-medium leading-7 text-[#64748B] sm:text-base">
                      {item.desc}
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                      {item.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]"
                        >
                          <FaCheckCircle className="mt-1 shrink-0 text-[#1D4ED8]" />
                          <span className="text-sm font-bold leading-6 text-[#334155]">
                            {point}
                          </span>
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
            className="soft-card relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 text-center sm:rounded-[2.5rem] sm:p-10 md:p-12"
          >
            <div className="absolute left-[-80px] top-[-80px] h-[200px] w-[200px] rounded-full bg-[#1D4ED8]/10 blur-3xl" />
            <div className="absolute bottom-[-90px] right-[-90px] h-[220px] w-[220px] rounded-full bg-[#7C3AED]/8 blur-3xl" />

            <div className="relative">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#1D4ED8]">
                Work With Business Hub BD
              </p>

              <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl md:text-6xl">
                Ready to build software from real business experience?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:mt-6 sm:text-lg">
                Let Business Hub BD create the right ERP, CRM, POS, payroll,
                accounting, website, or custom software solution for your
                company.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
                <a
                  href="mailto:info@businesshubbd.com"
                  className="premium-button brand-gradient blue-glow inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
                >
                  Email Us
                </a>

                <a
                  href="tel:+8801712244886"
                  className="premium-button inline-flex w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-extrabold text-[#0F172A] shadow-[0_12px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
                >
                  +8801712-244886
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
