"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  Globe2,
  Layers3,
  ShieldCheck,
  Smartphone,
  Wrench,
  Workflow,
} from "lucide-react";
import UserAvatar from "@/Components/Shared/UserAvatar";
import {
  FaArrowRight,
  FaBars,
  FaEnvelope,
  FaTimes,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", dropdown: true },
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
];

const serviceGroups = [
  {
    title: "Business & Product",
    items: [
      {
        name: "ERP Solutions",
        href: "/products",
        description: "Connected ERP systems for finance, operations, people and growth.",
        icon: Boxes,
      },
      {
        name: "Custom Software",
        href: "/services#custom-software",
        description: "Purpose-built software designed around your real business workflow.",
        icon: Code2,
      },
      {
        name: "Web Development",
        href: "/services#web-development",
        description: "Fast, modern and scalable websites for businesses and brands.",
        icon: Globe2,
      },
      {
        name: "App Development",
        href: "/services#app-development",
        description: "Reliable mobile and cross-platform apps built for practical use.",
        icon: Smartphone,
      },
    ],
  },
  {
    title: "Technology & Advisory",
    items: [
      {
        name: "IT Consultancy",
        href: "/services#it-consultancy",
        description: "Technical planning, architecture and digital transformation guidance.",
        icon: BriefcaseBusiness,
      },
      {
        name: "IT Maintenance",
        href: "/services#it-maintenance",
        description: "Ongoing support, optimization, monitoring and system maintenance.",
        icon: Wrench,
      },
      {
        name: "AI & ML",
        href: "/services#ai-ml",
        description: "AI automation, intelligent workflows, analytics and ML solutions.",
        icon: BrainCircuit,
      },
    ],
  },
];

const allServices = serviceGroups.flatMap((group) => group.items);

const suiteLogoUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1786955963/photo_2026-08-17_14-39-11_hhdmaf.jpg";

const suiteLiteLogoUrl =
  "https://res.cloudinary.com/dwj5oqpqz/image/upload/v1786956112/ChatGPT_Image_Aug_17_2026_02_26_50_PM_2_qo7cc5.png";

const erpProducts = [
  {
    name: "Business Hub SUITE",
    shortName: "SUITE",
    badge: "Complete ERP",
    href: "/products/suite",
    image: suiteLogoUrl,
    description: "Full ERP for growing and enterprise operations.",
  },
  {
    name: "Business Hub SUITE LITE",
    shortName: "SUITE LITE",
    badge: "SME ERP",
    href: "/products/suite-lite",
    image: suiteLiteLogoUrl,
    description: "Essential ERP built for small and medium businesses.",
  },
  {
    name: "Custom ERP",
    shortName: "Custom ERP",
    badge: "Built Around You",
    href: "/products",
    image: null,
    description: "A tailored ERP designed around your exact workflow.",
  },
];


export default function Navbar() {
  const pathname = usePathname();
  const profileRef = useRef(null);
  const servicesRef = useRef(null);
  const servicesCloseTimer = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const loadUser = () => {
      try {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user") || "null");
        setAuthUser(token && user ? user : null);
      } catch {
        setAuthUser(null);
      }
    };

    loadUser();
    window.addEventListener("auth:change", loadUser);
    window.addEventListener("storage", loadUser);
    window.addEventListener("focus", loadUser);

    return () => {
      window.removeEventListener("auth:change", loadUser);
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("focus", loadUser);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        isProfileOpen &&
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }

      if (
        isServicesOpen &&
        servicesRef.current &&
        !servicesRef.current.contains(event.target)
      ) {
        setIsServicesOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        setIsServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, {
      passive: true,
    });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProfileOpen, isServicesOpen]);

  useEffect(() => {
    return () => {
      if (servicesCloseTimer.current) {
        window.clearTimeout(servicesCloseTimer.current);
      }
    };
  }, []);

  const isActiveRoute = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const userName = authUser?.fullName || authUser?.username || "User";
  const dashboardHref = authUser?.role === "admin" ? "/admin" : "/account";
  const isAboutRoute = pathname === "/about" || pathname.startsWith("/about/");
  const isServicesRoute =
    isActiveRoute("/services") || isActiveRoute("/products");

  const closeMenus = () => {
    setIsProfileOpen(false);
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
    setIsOpen(false);
  };

  const openServicesMenu = () => {
    if (servicesCloseTimer.current) {
      window.clearTimeout(servicesCloseTimer.current);
    }
    setIsServicesOpen(true);
    setIsProfileOpen(false);
  };

  const scheduleServicesClose = () => {
    if (servicesCloseTimer.current) {
      window.clearTimeout(servicesCloseTimer.current);
    }

    servicesCloseTimer.current = window.setTimeout(() => {
      setIsServicesOpen(false);
    }, 220);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Logout should still continue locally even if API logout fails.
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth:change"));
    setAuthUser(null);
    closeMenus();
    window.location.href = "/login";
  };

  return (
    <>
      <style jsx global>{`
        .nav-shine {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .nav-shine::before {
          content: "";
          position: absolute;
          inset: -2px;
          z-index: -1;
          background: linear-gradient(
            115deg,
            transparent 0%,
            transparent 34%,
            rgba(255, 255, 255, 0.8) 45%,
            transparent 57%,
            transparent 100%
          );
          transform: translateX(-135%) skewX(-18deg);
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-shine:hover::before {
          transform: translateX(135%) skewX(-18deg);
        }

        .nav-soft {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.96),
            0 12px 30px rgba(79, 70, 229, 0.08);
        }

        .drawer-card {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 20px 50px rgba(79, 70, 229, 0.1);
        }

        .profile-menu {
          transform-origin: top right;
          animation: profileDrop 0.18s ease-out forwards;
        }

        .services-mega-menu {
          transform-origin: top center;
          animation: servicesDrop 0.18s ease-out both;
        }

        .service-nav-trigger {
          background: transparent !important;
          box-shadow: none !important;
        }

        .service-menu-item:hover .service-menu-icon {
          transform: translateY(-1px);
          border-color: rgba(79, 70, 229, 0.24);
          background: #f5f6ff;
          color: #4f46e5;
        }

        .service-menu-item:hover .service-menu-arrow {
          transform: translate(2px, -2px);
          color: #4f46e5;
          opacity: 1;
        }

        .erp-menu-card:hover .erp-menu-image {
          opacity: 0.96;
        }

        .erp-menu-card:hover .erp-menu-arrow {
          transform: translate(2px, -2px);
        }

        .erp-menu-card:hover .erp-menu-custom-icon {
          transform: translateY(-2px) rotate(-2deg);
        }

        @keyframes profileDrop {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes servicesDrop {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        .mobile-slide-link {
          transform: translateX(14px);
          opacity: 0;
          animation: slideMenuItem 0.42s ease forwards;
        }

        @keyframes slideMenuItem {
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>

      <header
        className={`fixed left-0 right-0 top-0 z-50 w-full border-b transition-all duration-300 ${
          isScrolled
            ? "border-[#E3E7FF] bg-white/90 shadow-[0_14px_42px_rgba(79,70,229,0.08)] backdrop-blur-2xl"
            : isAboutRoute
              ? "border-[#E3E7FF] bg-white/92 shadow-[0_10px_30px_rgba(79,70,229,0.06)] backdrop-blur-2xl lg:border-transparent lg:bg-transparent lg:shadow-none lg:backdrop-blur-0"
              : "border-transparent bg-transparent shadow-none backdrop-blur-0"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeMenus}
            className="group flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 lg:flex-none"
            aria-label="Business Hub BD Home"
          >
            <div
              className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-[0_10px_24px_rgba(79,70,229,0.1)] transition duration-300 group-hover:scale-[1.03] sm:h-[52px] sm:w-[52px] ${
                isScrolled
                  ? "border-[#E3E7FF] bg-white"
                  : isAboutRoute
                    ? "border-[#E3E7FF] bg-white lg:border-white/70 lg:bg-white/60 lg:backdrop-blur-xl"
                    : "border-white/70 bg-white/60 backdrop-blur-xl"
              }`}
            >
              <img
                src="/assets/logo/logo.png"
                alt="Business Hub BD Logo"
                className="h-[36px] w-[36px] rounded-full object-contain sm:h-[41px] sm:w-[41px]"
              />
            </div>

            <div className="min-w-0 leading-none">
              <h1 className="truncate text-[15px] font-extrabold tracking-[-0.045em] text-[#111827] sm:text-lg">
                Business Hub BD
              </h1>
              <p className="mt-1 truncate text-[10px] font-semibold text-[#64748B] sm:text-[11px]">
                IT Solutions
              </p>
            </div>
          </Link>

          <div ref={servicesRef} className="relative hidden lg:block">
            <nav
              className={`nav-soft flex items-center rounded-full border p-1 transition-all duration-300 ${
                isScrolled
                  ? "border-[#E3E7FF] bg-white/75"
                  : "border-white/60 bg-white/40 backdrop-blur-xl"
              }`}
            >
              {navLinks.map((link) => {
                const isActive = isActiveRoute(link.href);

                if (link.dropdown) {
                  return (
                    <button
                      key={link.name}
                      type="button"
                      onMouseEnter={openServicesMenu}
                      onMouseLeave={scheduleServicesClose}
                      onFocus={openServicesMenu}
                      onClick={() => {
                        setIsServicesOpen((current) => !current);
                        setIsProfileOpen(false);
                      }}
                      className={`service-nav-trigger group relative inline-flex h-[42px] cursor-pointer items-center justify-center px-4 text-[14px] font-bold leading-none transition-colors duration-200 xl:px-[18px] ${
                        isServicesRoute || isServicesOpen
                          ? "text-[#4F46E5]"
                          : "text-[#64748B] hover:text-[#4F46E5]"
                      }`}
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                    >
                      <span className="inline-flex items-center justify-center gap-2">
                        Services
                        <ChevronDown
                          size={15}
                          strokeWidth={2.5}
                          className={`transition duration-200 ${
                            isServicesOpen ? "rotate-180 text-[#4F46E5]" : ""
                          }`}
                        />
                      </span>

                      <span
                        className={`absolute bottom-[5px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#4F46E5] transition-all duration-200 ${
                          isServicesRoute || isServicesOpen
                            ? "w-5 opacity-100"
                            : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsServicesOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex h-[42px] items-center justify-center rounded-full px-4 text-[14px] font-bold leading-none transition xl:px-[18px] ${
                      isActive
                        ? "bg-[#4F46E5] text-white shadow-[0_9px_20px_rgba(79,70,229,0.24)]"
                        : "text-[#64748B] hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                    }`}
                  >
                    <span className="inline-flex items-center justify-center gap-1.5">
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                      )}
                      {link.name}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {isServicesOpen && (
              <div
                onMouseEnter={openServicesMenu}
                onMouseLeave={scheduleServicesClose}
                className="services-mega-menu fixed inset-x-0 top-[82px] z-[70] px-[18px]"
              >
                <div
                  className="absolute -top-3 left-0 right-0 h-3"
                  aria-hidden="true"
                />

                <div className="mx-auto w-full max-w-[1180px] overflow-hidden rounded-[1.45rem] border border-[#E1E5EE] bg-white p-2.5 shadow-[0_24px_64px_rgba(15,23,42,0.13)]">
                  <div className="grid grid-cols-[320px_minmax(0,1fr)_245px] gap-2.5">
                    {/* Featured ERP products */}
                    <section className="rounded-[1.15rem] bg-[#F7F7FF] p-3">
                      <div className="mb-2.5 flex items-center justify-between gap-3 px-1">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-[15px] font-extrabold tracking-[-0.025em] text-[#111827]">
                              ERP Products
                            </p>
                            <span className="inline-flex items-center rounded-full bg-[#4F46E5] px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_5px_14px_rgba(79,70,229,0.18)]">
                              New
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] font-medium text-[#667085]">
                            Choose the system that fits your business.
                          </p>
                        </div>

                        <Link
                          href="/products"
                          onClick={closeMenus}
                          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#4F46E5] transition hover:text-[#4338CA]"
                        >
                          Explore
                          <FaArrowRight className="text-[8px]" />
                        </Link>
                      </div>

                      <div className="grid gap-2">
                        {erpProducts.map((product) => (
                          <Link
                            key={product.name}
                            href={product.href}
                            onClick={closeMenus}
                            className="erp-menu-card group flex min-h-[92px] items-center gap-3 overflow-hidden rounded-[1rem] border border-[#E4E6F1] bg-white p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9C5FF] hover:bg-[#FCFCFF] hover:shadow-[0_12px_28px_rgba(79,70,229,0.10)]"
                          >
                            <div className="relative flex h-[70px] w-[104px] shrink-0 items-center justify-center overflow-hidden rounded-[0.85rem] bg-white">
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={`${product.name} ERP`}
                                  loading="lazy"
                                  className="erp-menu-image h-[66px] w-[100px] object-contain transition-opacity duration-200"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center rounded-[0.8rem] bg-[linear-gradient(135deg,#EEF2FF_0%,#F8F7FF_48%,#E8E7FF_100%)]">
                                  <span className="erp-menu-custom-icon flex h-11 w-11 items-center justify-center rounded-[0.9rem] bg-white text-[#4F46E5] shadow-[0_8px_22px_rgba(79,70,229,0.12)] transition duration-300">
                                    <Workflow size={21} strokeWidth={2} />
                                  </span>
                                </div>
                              )}

                              <span className="absolute left-1.5 top-1.5 rounded-full border border-[#E7E9F2] bg-white/95 px-1.5 py-0.5 text-[8px] font-bold text-[#4F46E5] shadow-sm">
                                {product.badge}
                              </span>
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="text-[15px] font-extrabold tracking-[-0.025em] text-[#111827] transition-colors group-hover:text-[#4F46E5]">
                                {product.shortName}
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px] font-medium leading-4 text-[#667085]">
                                {product.description}
                              </p>
                            </div>

                            <ArrowUpRight
                              size={14}
                              className="erp-menu-arrow shrink-0 text-[#98A2B3] transition duration-200 group-hover:text-[#4F46E5]"
                            />
                          </Link>
                        ))}
                      </div>
                    </section>

                    {/* Services */}
                    <section className="min-w-0 px-1 py-1">
                      <div className="mb-2.5 flex items-center justify-between gap-3 px-1">
                        <div>
                          <p className="text-[16px] font-extrabold tracking-[-0.025em] text-[#111827]">
                            Services
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-[#667085]">
                            Technology services for building and growing your business.
                          </p>
                        </div>

                        <Link
                          href="/services"
                          onClick={closeMenus}
                          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#4F46E5] transition hover:text-[#4338CA]"
                        >
                          View all
                          <FaArrowRight className="text-[8px]" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        {allServices.map((service) => {
                          const Icon = service.icon;

                          return (
                            <Link
                              key={service.name}
                              href={service.href}
                              onClick={closeMenus}
                              className="service-menu-item group relative flex min-h-[72px] items-center gap-3.5 rounded-[0.95rem] px-3 py-2.5 transition-all duration-200 hover:bg-[#EEF2FF]"
                            >
                              <span className="service-menu-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.82rem] border border-[#E5E8F1] bg-white text-[#667085] shadow-[0_5px_14px_rgba(15,23,42,0.04)] transition duration-200">
                                <Icon size={20} strokeWidth={2} />
                              </span>

                              <span className="min-w-0 flex-1 pr-5">
                                <span className="block text-[16px] font-extrabold leading-5 tracking-[-0.025em] text-[#111827] transition-colors group-hover:text-[#4F46E5]">
                                  {service.name}
                                </span>
                                <span className="mt-1 block truncate whitespace-nowrap text-[11px] font-medium leading-4 text-[#667085] transition-colors group-hover:text-[#646D84]">
                                  {service.description}
                                </span>
                              </span>

                              <ArrowUpRight
                                size={13}
                                className="service-menu-arrow absolute right-2.5 top-2.5 text-[#98A2B3] opacity-80 transition duration-200"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </section>

                    {/* ERP CTA */}
                    <aside className="flex min-h-full flex-col rounded-[1.1rem] bg-[#F8F9FF] p-4">
                      <span className="inline-flex w-fit rounded-full border border-[#E7E9F2] bg-white px-2.5 py-1 text-[10px] font-bold text-[#4F46E5] shadow-sm">
                        Business Hub BD
                      </span>

                      <h3 className="mt-3 text-[1.25rem] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#111827]">
                        Not sure which ERP fits?
                      </h3>

                      <p className="mt-2.5 text-[11px] font-medium leading-[1.55] text-[#6F7890]">
                        We&apos;ll help you choose between SUITE, SUITE LITE, or a custom ERP based on your workflow.
                      </p>

                      <div className="mt-4 grid gap-1.5">
                        <Link
                          href="/products"
                          onClick={closeMenus}
                          className="group flex items-center justify-between rounded-[0.8rem] bg-white px-3 py-2.5 text-[11px] font-bold text-[#4B5568] transition hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                        >
                          Compare ERP options
                          <ArrowUpRight size={13} />
                        </Link>

                        <Link
                          href="/contact"
                          onClick={closeMenus}
                          className="group flex items-center justify-between rounded-[0.8rem] bg-white px-3 py-2.5 text-[11px] font-bold text-[#4B5568] transition hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                        >
                          Build a Custom ERP
                          <ArrowUpRight size={13} />
                        </Link>
                      </div>

                      <Link
                        href="/contact"
                        onClick={closeMenus}
                        className="nav-shine group mt-auto inline-flex w-full items-center justify-between rounded-full bg-[#4F46E5] px-4 py-2.5 text-[12px] font-bold text-white shadow-[0_12px_26px_rgba(79,70,229,0.18)] transition hover:bg-[#4338CA]"
                      >
                        Discuss your ERP
                        <FaArrowRight className="text-[9px] transition-transform group-hover:translate-x-1" />
                      </Link>
                    </aside>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            {authUser ? (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen((current) => !current);
                    setIsServicesOpen(false);
                  }}
                  className={`flex h-[42px] cursor-pointer items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-left shadow-[0_12px_26px_rgba(79,70,229,0.08)] transition hover:bg-[#F8FAFF] ${
                    isScrolled ? "bg-white" : "bg-white/60 backdrop-blur-xl"
                  } ${
                    isProfileOpen
                      ? "border-[#4F46E5] ring-4 ring-[#4F46E5]/10"
                      : isScrolled
                        ? "border-[#E3E7FF] hover:border-[#BDB7FF]"
                        : "border-white/60 hover:border-[#BDB7FF]"
                  }`}
                  aria-expanded={isProfileOpen}
                  aria-haspopup="menu"
                  aria-label="Open user menu"
                >
                  <UserAvatar
                    user={authUser}
                    className="h-9 w-9 shadow-[0_10px_22px_rgba(79,70,229,0.24)]"
                    textClassName="text-sm text-white bg-[#4F46E5]"
                  />

                  <span className="max-w-[130px] truncate text-sm font-extrabold text-[#111827]">
                    {userName}
                  </span>

                  <ChevronDown
                    size={16}
                    strokeWidth={2.5}
                    className={`text-[#64748B] transition duration-200 ${
                      isProfileOpen ? "rotate-180 text-[#4F46E5]" : ""
                    }`}
                  />
                </button>

                {isProfileOpen && (
                  <div
                    role="menu"
                    className="profile-menu absolute right-0 top-[52px] w-[282px] rounded-[1.35rem] border border-[#E3E7FF] bg-white p-2 shadow-[0_28px_70px_rgba(17,24,39,0.18)]"
                  >
                    <div className="rounded-[1.1rem] bg-[#F8FAFF] p-3.5">
                      <div className="flex items-start gap-3">
                        <UserAvatar
                          user={authUser}
                          className="h-11 w-11 shadow-[0_12px_26px_rgba(79,70,229,0.25)]"
                          textClassName="text-sm text-white bg-[#4F46E5]"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold text-[#111827]">
                            {userName}
                          </p>
                          <p className="mt-1 truncate text-xs font-semibold text-[#64748B]">
                            {authUser.email}
                          </p>

                          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-extrabold capitalize text-[#4F46E5]">
                            <ShieldCheck size={13} strokeWidth={2.7} />
                            {authUser.role || "user"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 grid gap-1">
                      <Link
                        href={dashboardHref}
                        onClick={() => setIsProfileOpen(false)}
                        role="menuitem"
                        className="rounded-[1rem] px-3 py-3 text-sm font-bold text-[#64748B] transition hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                      >
                        {authUser.role === "admin"
                          ? "Admin Dashboard"
                          : "My Account"}
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        role="menuitem"
                        className="w-full cursor-pointer rounded-[1rem] px-3 py-3 text-left text-sm font-bold text-red-500 transition hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/contact"
                onClick={() => setIsServicesOpen(false)}
                className="nav-shine group inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-[20px] text-[13px] font-extrabold tracking-[-0.01em] text-white shadow-[0_12px_26px_rgba(79,70,229,0.22)] transition hover:-translate-y-0.5 hover:bg-[#4338CA]"
              >
                Get Started
                <FaArrowRight className="text-[11px] transition group-hover:translate-x-1" />
              </Link>
            )}
          </div>

          <button
            onClick={() => {
              setIsOpen(true);
              setIsProfileOpen(false);
              setIsServicesOpen(false);
            }}
            className={`nav-shine flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[#4F46E5] shadow-[0_12px_28px_rgba(79,70,229,0.08)] transition hover:bg-[#4F46E5] hover:text-white lg:hidden ${
              isScrolled || isAboutRoute
                ? "border-[#E3E7FF] bg-white"
                : "border-white/60 bg-white/60 backdrop-blur-xl"
            }`}
            aria-label="Open mobile menu"
            aria-expanded={isOpen}
          >
            <FaBars />
          </button>
        </div>
      </header>

      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[55] bg-[#111827]/45 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-[60] h-full w-[92vw] max-w-[390px] overflow-x-hidden overflow-y-auto overscroll-contain bg-[#F4F3FF] shadow-[-30px_0_80px_rgba(17,24,39,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex min-h-full min-w-0 flex-col p-3 min-[360px]:p-4">
          <div className="drawer-card rounded-[1.45rem] border border-[#E3E7FF] bg-white p-3 min-[360px]:rounded-[1.65rem] min-[360px]:p-4">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                onClick={closeMenus}
                className="flex min-w-0 flex-1 items-center gap-3"
              >
                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E3E7FF] bg-white shadow-[0_12px_30px_rgba(79,70,229,0.1)]">
                  <img
                    src="/assets/logo/logo.png"
                    alt="Business Hub BD Logo"
                    className="h-[39px] w-[39px] rounded-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-[15px] font-extrabold tracking-[-0.045em] text-[#111827]">
                    Business Hub BD
                  </h2>
                  <p className="mt-1 truncate text-[10px] font-semibold text-[#64748B]">
                    IT Solutions
                  </p>
                </div>
              </Link>

              <button
                onClick={() => setIsOpen(false)}
                className="nav-shine flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E3E7FF] bg-white text-[#4F46E5] shadow-[0_10px_24px_rgba(79,70,229,0.08)] transition hover:bg-[#4F46E5] hover:text-white"
                aria-label="Close mobile menu"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          <nav className="mt-3 min-w-0 min-[360px]:mt-4">
            <div className="drawer-card min-w-0 overflow-hidden rounded-[1.45rem] border border-[#E3E7FF] bg-white p-2 min-[360px]:rounded-[1.65rem]">
              {navLinks.map((link, index) => {
                const isActive = isActiveRoute(link.href);

                if (link.dropdown) {
                  return (
                    <div
                      key={link.name}
                      className="mobile-slide-link"
                      style={{
                        animationDelay: isOpen ? `${index * 55}ms` : "0ms",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setIsMobileServicesOpen((current) => !current)
                        }
                        className={`group flex w-full min-w-0 cursor-pointer items-center justify-between rounded-[1rem] px-3 py-3 text-[14px] font-bold transition min-[360px]:rounded-[1.1rem] min-[360px]:px-4 min-[360px]:py-4 min-[360px]:text-[15px] ${
                          isServicesRoute || isMobileServicesOpen
                            ? "bg-[#EEF2FF] text-[#4F46E5]"
                            : "text-[#64748B] hover:bg-[#F8FAFF] hover:text-[#4F46E5]"
                        }`}
                        aria-expanded={isMobileServicesOpen}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`block h-1.5 w-1.5 shrink-0 rounded-full transition ${
                              isServicesRoute || isMobileServicesOpen
                                ? "bg-[#4F46E5] shadow-[0_0_0_4px_rgba(79,70,229,0.12)]"
                                : "bg-[#CBD5E1] group-hover:bg-[#4F46E5]"
                            }`}
                          />
                          Services
                        </span>

                        <ChevronDown
                          size={17}
                          strokeWidth={2.5}
                          className={`transition duration-200 ${
                            isMobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isMobileServicesOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="mx-1 mb-2 mt-1 min-w-0 rounded-[1rem] border border-[#E7E9FF] bg-[#FBFCFF] p-2 min-[360px]:mx-2">
                            <div className="px-1 pb-1">
                              <div className="mb-2 flex min-w-0 items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2">
                                  <p className="truncate text-[12px] font-extrabold text-[#111827] min-[360px]:text-[13px]">
                                    ERP Products
                                  </p>
                                  <span className="inline-flex items-center rounded-full bg-[#4F46E5] px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-[0.08em] text-white">
                                    New
                                  </span>
                                </div>
                                <Link
                                  href="/products"
                                  onClick={closeMenus}
                                  className="shrink-0 text-[10px] font-bold text-[#4F46E5] min-[360px]:text-[11px]"
                                >
                                  Explore
                                </Link>
                              </div>

                              <div className="grid gap-2">
                                {erpProducts.map((product) => (
                                  <Link
                                    key={product.name}
                                    href={product.href}
                                    onClick={closeMenus}
                                    className="group flex min-h-[56px] min-w-0 items-center gap-2 overflow-hidden rounded-[0.9rem] border border-[#E7E9F2] bg-white p-2 transition active:bg-[#EEF2FF] min-[360px]:min-h-[60px] min-[360px]:gap-2.5"
                                  >
                                    <div className="relative flex h-[44px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[0.7rem] border border-[#EEF0F6] bg-white p-1 min-[360px]:h-[48px] min-[360px]:w-[62px]">
                                      {product.image ? (
                                        <img
                                          src={product.image}
                                          alt={`${product.name} ERP`}
                                          loading="lazy"
                                          className="h-full w-full object-contain"
                                        />
                                      ) : (
                                        <div className="flex h-full w-full items-center justify-center rounded-[0.6rem] bg-[linear-gradient(135deg,#EEF2FF_0%,#F8F7FF_100%)] text-[#4F46E5]">
                                          <Workflow size={19} strokeWidth={2} />
                                        </div>
                                      )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-[13px] font-extrabold text-[#111827] group-active:text-[#4F46E5] min-[360px]:text-[14px]">
                                        {product.shortName}
                                      </p>
                                    </div>

                                    <ArrowUpRight
                                      size={14}
                                      className="shrink-0 text-[#98A2B3]"
                                    />
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div className="my-2.5 h-px bg-[#E6E8F1]" />
                            <div className="mb-1.5 flex items-center justify-between px-1">
                              <p className="text-[13px] font-extrabold text-[#111827] min-[360px]:text-[14px]">Services</p>
                              <Link href="/services" onClick={closeMenus} className="text-[10px] font-bold text-[#4F46E5] min-[360px]:text-[11px]">View all</Link>
                            </div>
                            <div className="grid gap-1">
                              {allServices.map((service) => {
                                const Icon = service.icon;

                                return (
                                  <Link
                                    key={service.name}
                                    href={service.href}
                                    onClick={closeMenus}
                                    className="group flex min-h-[50px] min-w-0 items-center gap-2.5 rounded-[0.85rem] px-2 py-2 transition-colors hover:bg-[#EEF2FF] active:bg-[#E0E7FF] min-[360px]:min-h-[54px] min-[360px]:gap-3 min-[360px]:px-3"
                                  >
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.72rem] border border-[#E5E7F3] bg-white text-[#6F7690] transition group-hover:border-[#C7C3FF] group-hover:text-[#4F46E5] min-[360px]:h-10 min-[360px]:w-10 min-[360px]:rounded-[0.78rem]">
                                      <Icon size={18} strokeWidth={2} />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                      <span className="block truncate text-[13px] font-extrabold tracking-[-0.02em] text-[#111827] transition-colors group-hover:text-[#4F46E5] min-[360px]:text-[14px]">
                                        {service.name}
                                      </span>
                                    </span>

                                    <ArrowUpRight
                                      size={14}
                                      className="shrink-0 text-[#98A2B3] transition group-hover:text-[#4F46E5]"
                                    />
                                  </Link>
                                );
                              })}

                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={closeMenus}
                    aria-current={isActive ? "page" : undefined}
                    className={`mobile-slide-link group flex min-w-0 items-center justify-between rounded-[1rem] px-3 py-3 text-[14px] font-bold transition min-[360px]:rounded-[1.1rem] min-[360px]:px-4 min-[360px]:py-4 min-[360px]:text-[15px] ${
                      isActive
                        ? "bg-[#EEF2FF] text-[#4F46E5] shadow-[0_10px_24px_rgba(79,70,229,0.08)]"
                        : "text-[#64748B] hover:bg-[#F8FAFF] hover:text-[#4F46E5]"
                    }`}
                    style={{
                      animationDelay: isOpen ? `${index * 55}ms` : "0ms",
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`block h-1.5 w-1.5 shrink-0 rounded-full transition ${
                          isActive
                            ? "bg-[#4F46E5] shadow-[0_0_0_4px_rgba(79,70,229,0.12)]"
                            : "bg-[#CBD5E1] group-hover:bg-[#4F46E5]"
                        }`}
                      />

                      {link.name}
                    </span>

                    <FaArrowRight
                      className={`text-xs transition group-hover:translate-x-1 ${
                        isActive ? "text-[#4F46E5]" : "text-[#CBD5E1]"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="mt-auto pt-4">
            <div className="drawer-card rounded-[1.65rem] border border-[#E3E7FF] bg-white p-4">
              {authUser ? (
                <>
                  <div className="flex items-center gap-3 rounded-[1.1rem] bg-[#F8FAFF] p-3">
                    <UserAvatar
                      user={authUser}
                      className="h-11 w-11"
                      textClassName="text-sm text-white bg-[#4F46E5]"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-[#111827]">
                        {userName}
                      </p>
                      <p className="truncate text-xs font-semibold text-[#64748B]">
                        {authUser.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={dashboardHref}
                    onClick={closeMenus}
                    className="mt-3 block rounded-[1.1rem] border border-[#E7E9FF] bg-[#FBFCFF] p-3 text-sm font-bold text-[#64748B] transition hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                  >
                    {authUser.role === "admin" ? "Admin Dashboard" : "My Account"}
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-3 block w-full cursor-pointer rounded-[1.1rem] border border-red-100 bg-red-50 p-3 text-left text-sm font-bold text-red-500 transition hover:bg-red-100"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <div className="rounded-[1.1rem] bg-[#F8FAFF] p-4">
                    <p className="text-sm font-extrabold text-[#111827]">
                      Have a project in mind?
                    </p>
                    <p className="mt-1.5 text-xs font-medium leading-5 text-[#667085]">
                      Tell us what you need and we&apos;ll help you choose the right solution.
                    </p>
                  </div>

                  <a
                    href="mailto:info@businesshubbd.com"
                    className="mt-3 flex items-center gap-3 rounded-[1.1rem] border border-[#E7E9FF] bg-[#FBFCFF] p-3 text-sm font-semibold text-[#64748B] shadow-[0_10px_24px_rgba(79,70,229,0.05)] transition hover:border-[#BDB7FF] hover:bg-white hover:text-[#111827]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                      <FaEnvelope />
                    </span>
                    <span className="break-all">info@businesshubbd.com</span>
                  </a>

                  <Link
                    href="/contact"
                    onClick={closeMenus}
                    className="nav-shine group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-4 py-3.5 text-sm font-extrabold tracking-[-0.01em] text-white shadow-[0_14px_30px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA]"
                  >
                    Get Started
                    <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
