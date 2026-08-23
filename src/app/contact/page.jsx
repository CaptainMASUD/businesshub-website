"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FaBoxes,
  FaBullhorn,
  FaCashRegister,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaDatabase,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLaptopCode,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaMinus,
  FaMobileAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaPlus,
  FaQuestionCircle,
  FaShoppingCart,
  FaUsersCog,
  FaWallet,
  FaWhatsapp,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const projectTypes = [
  { name: "ERP System", icon: FaDatabase },
  { name: "POS System", icon: FaCashRegister },
  { name: "Custom CRM", icon: FaUsersCog },
  { name: "HR & Payroll", icon: FaWallet },
  { name: "Inventory System", icon: FaBoxes },
  { name: "Web Development", icon: FaLaptopCode },
  { name: "Mobile App", icon: FaMobileAlt },
  { name: "eCommerce System", icon: FaShoppingCart },
  { name: "Social Media Marketing", icon: FaBullhorn },
];

const contactDetails = [
  {
    icon: FaPhoneAlt,
    label: "Phone Number",
    value: "+8801712-244886",
    href: "tel:+8801712244886",
  },
  {
    icon: FaEnvelope,
    label: "Email Address",
    value: "info@businesshubbd.com",
    href: "mailto:info@businesshubbd.com",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+8801712-244886",
    href: "https://wa.me/8801712244886",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Office Address",
    value: "Malibagh Chowdhurypara, Dhaka-1219",
    href: "#location",
  },
];

const socials = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/businesshubbd2018",
    label: "Facebook",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/109671639/admin/dashboard/",
    label: "LinkedIn",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/businesshubbd/",
    label: "Instagram",
  },
];

const faqs = [
  {
    q: "Can I request a software demo first?",
    a: "Yes. You can request a demo first. Our team will understand your business type and show the right software option for you.",
  },
  {
    q: "Do you provide ready software solutions?",
    a: "Yes. We provide ready software solutions like ERP, POS, CRM, HR & Payroll, Inventory, eCommerce, and other business systems.",
  },
  {
    q: "Can I choose only the software modules I need?",
    a: "Yes. You can start with selected software modules and add more modules later when your business grows.",
  },
  {
    q: "Do you provide support after setup?",
    a: "Yes. We provide setup guidance, usage support, technical help, and maintenance based on your selected package.",
  },
];

export default function ContactPage() {
  const dropdownRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "ERP System",
    subject: "",
    message: "",
  });

  const [serviceOpen, setServiceOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const selectedService =
    projectTypes.find((item) => item.name === form.projectType) ||
    projectTypes[0];

  const SelectedIcon = selectedService.icon;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setServiceOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProjectType = (projectType) => {
    setForm((prev) => ({
      ...prev,
      projectType,
    }));

    setServiceOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data?.message || "Unable to send message.");
        return;
      }

      toast.success("Message sent successfully.");
      setForm({
        name: "",
        phone: "",
        email: "",
        projectType: "ERP System",
        subject: "",
        message: "",
      });
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="contact-font min-h-screen bg-[#F4F3FF] text-[#111827]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .contact-font {
          font-family: "Manrope", sans-serif;
        }

        .clean-card {
          box-shadow: 0 22px 55px rgba(15, 23, 42, 0.07);
        }

        .field-soft {
          box-shadow: 0 8px 20px rgba(79, 70, 229, 0.04);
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
            transparent 35%,
            rgba(255, 255, 255, 0.75) 47%,
            transparent 58%,
            transparent 100%
          );
          transform: translateX(-130%) skewX(-18deg);
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .shine-button:hover::before {
          transform: translateX(130%) skewX(-18deg);
        }
      `}</style>

      <section id="contact-form" className="px-5 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.55 }}
            className="mx-auto mb-14 max-w-4xl text-center"
          >
            <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#4F46E5] shadow-[0_12px_30px_rgba(79,70,229,0.08)]">
              <FaPaperPlane className="text-[#4F46E5]" />
              Project Inquiry
            </div>

            <h1 className="text-5xl font-medium leading-[0.98] tracking-[-0.085em] text-[#111827] sm:text-6xl lg:text-7xl">
              Tell us what you need.
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-8 text-[#64748B] sm:text-lg">
              Fill out the form and our team will contact you for demo, setup,
              pricing, or software package discussion.
            </p>
          </motion.div>

          <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <motion.form
              onSubmit={handleSubmit}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.08 }}
              className="clean-card rounded-[28px] border border-[#E3E7FF] bg-white p-5 sm:p-7 lg:p-8"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-lg text-[#4F46E5]">
                    <FaPaperPlane />
                  </div>

                  <div>
                    <h2 className="text-2xl font-medium leading-tight tracking-[-0.065em] text-[#111827]">
                      Send Requirement
                    </h2>
                   
                  </div>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-[#DDD6FE] bg-[#F8F7FF] px-4 py-2 text-xs font-extrabold text-[#4F46E5]">
                  <FaClock className="text-[11px]" />
                  Reply within 24h
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                    Your Name
                  </span>

                  <div className="field-soft rounded-[16px] border border-[#DDE5FF] bg-[#F8FAFF] px-4 py-1.5 transition focus-within:border-[#6D5DF7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D5DF7]/10">
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="h-8 w-full bg-transparent text-sm font-bold text-[#111827] outline-none placeholder:text-[#94A3B8]"
                      placeholder="Enter your name"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                    Phone Number
                  </span>

                  <div className="field-soft rounded-[16px] border border-[#DDE5FF] bg-[#F8FAFF] px-4 py-1.5 transition focus-within:border-[#6D5DF7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D5DF7]/10">
                    <input
                      required
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="h-8 w-full bg-transparent text-sm font-bold text-[#111827] outline-none placeholder:text-[#94A3B8]"
                      placeholder="+880..."
                    />
                  </div>
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                    Email Address
                  </span>

                  <div className="field-soft rounded-[16px] border border-[#DDE5FF] bg-[#F8FAFF] px-4 py-1.5 transition focus-within:border-[#6D5DF7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D5DF7]/10">
                    <input
                      required
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className="h-8 w-full bg-transparent text-sm font-bold text-[#111827] outline-none placeholder:text-[#94A3B8]"
                      placeholder="Enter your email"
                    />
                  </div>
                </label>
              </div>

              <div className="relative mt-5" ref={dropdownRef}>
                <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                  Select Service
                </span>

                <button
                  type="button"
                  onClick={() => setServiceOpen((prev) => !prev)}
                  className={`field-soft flex w-full items-center justify-between gap-4 rounded-[16px] border bg-[#F8FAFF] px-4 py-2 text-left transition ${
                    serviceOpen
                      ? "border-[#6D5DF7] bg-white ring-4 ring-[#6D5DF7]/10"
                      : "border-[#DDE5FF] hover:border-[#BDB7FF]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-xs text-[#4F46E5]">
                      <SelectedIcon />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-[#111827]">
                        {selectedService.name}
                      </span>
                      <span className="block text-xs font-medium text-[#94A3B8]">
                        Choose your required solution
                      </span>
                    </span>
                  </span>

                  <FaChevronDown
                    className={`shrink-0 text-sm text-[#4F46E5] transition ${
                      serviceOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {serviceOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[18px] border border-[#DDE5FF] bg-white p-2 shadow-[0_22px_50px_rgba(15,23,42,0.12)]"
                    >
                      <div className="max-h-[290px] overflow-y-auto pr-1">
                        {projectTypes.map((type) => {
                          const Icon = type.icon;
                          const active = form.projectType === type.name;

                          return (
                            <button
                              key={type.name}
                              type="button"
                              onClick={() => handleProjectType(type.name)}
                              className={`flex w-full items-center justify-between gap-3 rounded-[14px] px-3 py-2.5 text-left transition ${
                                active
                                  ? "bg-[#EEF2FF] text-[#4F46E5]"
                                  : "text-[#111827] hover:bg-[#F8FAFF]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs ${
                                    active
                                      ? "bg-[#4F46E5] text-white"
                                      : "bg-[#EEF2FF] text-[#4F46E5]"
                                  }`}
                                >
                                  <Icon />
                                </span>

                                <span className="text-sm font-bold">
                                  {type.name}
                                </span>
                              </span>

                              {active && (
                                <FaCheckCircle className="text-xs text-[#6D28D9]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                  Subject
                </span>

                <div className="field-soft rounded-[16px] border border-[#DDE5FF] bg-[#F8FAFF] px-4 py-1.5 transition focus-within:border-[#6D5DF7] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6D5DF7]/10">
                  <input
                    required
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="h-8 w-full bg-transparent text-sm font-bold text-[#111827] outline-none placeholder:text-[#94A3B8]"
                    placeholder="Short summary of your requirement"
                  />
                </div>
              </label>

              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-semibold leading-5 text-[#475569]">
                  Message
                </span>

                <textarea
                  required
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="field-soft w-full resize-none rounded-[16px] border border-[#DDE5FF] bg-[#F8FAFF] px-4 py-3 text-sm font-semibold leading-6 text-[#111827] outline-none transition placeholder:text-[#94A3B8] focus:border-[#6D5DF7] focus:bg-white focus:ring-4 focus:ring-[#6D5DF7]/10"
                  placeholder="Describe your business, software need, modules, demo request, or setup requirement..."
                />
              </label>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="shine-button inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#4F46E5] px-7 py-3 text-sm font-extrabold text-white shadow-[0_16px_30px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Sending..." : "Submit Message"}
                  <FaPaperPlane className="text-xs" />
                </motion.button>

                <p className="flex items-center justify-center gap-2 text-sm font-semibold text-[#64748B] sm:justify-start">
                  <FaCheckCircle className="text-[#6D28D9]" />
                  We will review your inquiry.
                </p>
              </div>
            </motion.form>

            <motion.aside
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.14 }}
              className="lg:sticky lg:top-24"
            >
              <div className="clean-card rounded-[28px] border border-[#E3E7FF] bg-white p-5 sm:p-7 lg:p-8">
                <div className="mb-7">
                  <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#4F46E5]">
                    Contact Information
                  </p>

                  <h3 className="mt-4 text-4xl font-medium leading-tight tracking-[-0.075em] text-[#111827]">
                    Reach Business Hub BD directly.
                  </h3>

                
                </div>

                <div className="space-y-3">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.href.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className="group flex items-center gap-4 rounded-[20px] border border-[#E7E9FF] bg-[#FBFCFF] p-4 transition hover:-translate-y-0.5 hover:border-[#BDB7FF] hover:bg-white hover:shadow-[0_14px_30px_rgba(79,70,229,0.08)]"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5] transition group-hover:bg-[#4F46E5] group-hover:text-white">
                          <Icon />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#94A3B8]">
                            {item.label}
                          </p>
                          <p className="mt-1 break-all text-sm font-bold text-[#111827]">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-[22px] border border-[#E7E9FF] bg-[#F8FAFF] p-5">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#4F46E5] ring-1 ring-[#E7E9FF]">
                      <FaClock />
                    </div>

                    <div>
                      <p className="font-bold text-[#111827]">
                        Quick Response
                      </p>
                      <p className="mt-1 text-sm font-medium leading-6 text-[#64748B]">
                        We usually reply within 24 hours after reviewing your
                        message.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {socials.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7E9FF] bg-[#FBFCFF] text-[#4F46E5] transition hover:-translate-y-1 hover:border-[#4F46E5] hover:bg-[#4F46E5] hover:text-white"
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#DDD6FE] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#4F46E5] shadow-[0_10px_26px_rgba(79,70,229,0.06)]">
              <FaQuestionCircle className="text-[#6D28D9]" />
              FAQ
            </div>

            <h2 className="text-4xl font-medium leading-tight tracking-[-0.065em] text-[#111827] sm:text-5xl">
              Common questions
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-7 text-[#64748B]">
              Everything you need to know before requesting a software demo or
              service discussion.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-10 overflow-hidden rounded-[28px] border border-[#E4E7FF] bg-white clean-card"
          >
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={item.q}
                  className="border-b border-[#EEF0FF] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-6 bg-white px-5 py-5 text-left transition hover:bg-[#F8FAFF] sm:px-7"
                  >
                    <span className="text-base font-bold tracking-[-0.025em] text-[#111827] sm:text-lg">
                      {item.q}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                        isOpen
                          ? "border-[#BDB7FF] bg-[#EEF2FF] text-[#4F46E5]"
                          : "border-[#E7E9FF] bg-[#FBFCFF] text-[#64748B]"
                      }`}
                    >
                      {isOpen ? (
                        <FaMinus className="text-[10px]" />
                      ) : (
                        <FaPlus className="text-[10px]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeInOut" }}
                        className="overflow-hidden bg-[#F8FAFF]"
                      >
                        <p className="px-5 pb-6 pr-12 text-sm font-medium leading-7 text-[#64748B] sm:px-7 sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
