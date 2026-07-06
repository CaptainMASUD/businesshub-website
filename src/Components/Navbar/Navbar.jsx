"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ShieldCheck } from "lucide-react";
import UserAvatar from "@/Components/Shared/UserAvatar";
import {
  FaArrowRight,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const profileRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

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
    window.addEventListener("storage", loadUser);
    window.addEventListener("focus", loadUser);

    return () => {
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
    if (!isProfileOpen) return;

    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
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
  }, [isProfileOpen]);

  const isActiveRoute = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const userName = authUser?.fullName || authUser?.username || "User";
  const dashboardHref = authUser?.role === "admin" ? "/admin" : "/";
  const isAboutRoute = pathname === "/about" || pathname.startsWith("/about/");

  const closeMenus = () => {
    setIsProfileOpen(false);
    setIsOpen(false);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Logout should still continue locally even if API logout fails.
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthUser(null);
    closeMenus();
    window.location.href = "/login";
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Bitcount+Prop+Single:wght@100..900&family=Manrope:wght@400;500;600;700;800&display=swap");

        .nav-font {
          font-family: "Manrope", sans-serif;
        }

        .bitcount-font {
          font-family: "Bitcount Prop Single", system-ui;
          letter-spacing: 0.01em;
        }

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
        className={`nav-font fixed left-0 right-0 top-0 z-50 w-full border-b transition-all duration-300 ${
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
            aria-label="Business Hub Home"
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
                alt="Business Hub Logo"
                className="h-[36px] w-[36px] rounded-full object-contain sm:h-[41px] sm:w-[41px]"
              />
            </div>

            <div className="min-w-0 leading-none">
              <h1 className="truncate text-[15px] font-extrabold tracking-[-0.045em] text-[#111827] sm:text-lg">
                Business Hub
              </h1>
              <p className="mt-1 truncate text-[10px] font-semibold text-[#64748B] sm:text-[11px]">
                IT Solutions
              </p>
            </div>
          </Link>

          <nav
            className={`nav-soft hidden items-center rounded-full border p-1 transition-all duration-300 lg:flex ${
              isScrolled
                ? "border-[#E3E7FF] bg-white/75"
                : "border-white/60 bg-white/40 backdrop-blur-xl"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = isActiveRoute(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsProfileOpen(false)}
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

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href="tel:+8801712244886"
              onClick={() => setIsProfileOpen(false)}
              className={`nav-shine flex h-[42px] w-[42px] items-center justify-center rounded-full border text-[13px] text-[#4F46E5] shadow-[0_10px_24px_rgba(79,70,229,0.08)] transition hover:bg-[#4F46E5] hover:text-white ${
                isScrolled
                  ? "border-[#E3E7FF] bg-white"
                  : "border-white/60 bg-white/50 backdrop-blur-xl"
              }`}
              aria-label="Call Business Hub"
            >
              <FaPhoneAlt />
            </a>

            {authUser ? (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((current) => !current)}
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
                          : "Dashboard"}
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
                className="nav-shine bitcount-font group inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-[20px] text-[13px] font-bold text-white shadow-[0_12px_26px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA]"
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
        className={`nav-font fixed right-0 top-0 z-[60] h-full w-[80vw] max-w-[380px] overflow-y-auto bg-[#F4F3FF] shadow-[-30px_0_80px_rgba(17,24,39,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex min-h-full flex-col p-4">
          <div className="drawer-card rounded-[1.65rem] border border-[#E3E7FF] bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                onClick={closeMenus}
                className="flex min-w-0 flex-1 items-center gap-3"
              >
                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E3E7FF] bg-white shadow-[0_12px_30px_rgba(79,70,229,0.1)]">
                  <img
                    src="/assets/logo/logo.png"
                    alt="Business Hub Logo"
                    className="h-[39px] w-[39px] rounded-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-[15px] font-extrabold tracking-[-0.045em] text-[#111827]">
                    Business Hub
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

          <nav className="mt-4">
            <div className="drawer-card overflow-hidden rounded-[1.65rem] border border-[#E3E7FF] bg-white p-2">
              {navLinks.map((link, index) => {
                const isActive = isActiveRoute(link.href);

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={closeMenus}
                    aria-current={isActive ? "page" : undefined}
                    className={`mobile-slide-link group flex items-center justify-between rounded-[1.1rem] px-4 py-4 text-[15px] font-bold transition ${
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
                    {authUser.role === "admin" ? "Admin Dashboard" : "Dashboard"}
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
                  <p className="px-1 text-sm font-bold text-[#4F46E5]">
                    Quick Contact
                  </p>

                  <div className="mt-4 grid gap-3">
                    <a
                      href="mailto:info@businesshubbd.com"
                      className="flex items-center gap-3 rounded-[1.1rem] border border-[#E7E9FF] bg-[#FBFCFF] p-3 text-sm font-semibold text-[#64748B] shadow-[0_10px_24px_rgba(79,70,229,0.05)] transition hover:border-[#BDB7FF] hover:bg-white hover:text-[#111827]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                        <FaEnvelope />
                      </span>
                      <span className="break-all">info@businesshubbd.com</span>
                    </a>

                    <a
                      href="tel:+8801712244886"
                      className="flex items-center gap-3 rounded-[1.1rem] border border-[#E7E9FF] bg-[#FBFCFF] p-3 text-sm font-semibold text-[#64748B] shadow-[0_10px_24px_rgba(79,70,229,0.05)] transition hover:border-[#BDB7FF] hover:bg-white hover:text-[#111827]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                        <FaPhoneAlt />
                      </span>
                      +8801712-244886
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    onClick={closeMenus}
                    className="nav-shine bitcount-font group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-4 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA]"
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
