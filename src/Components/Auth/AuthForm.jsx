"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  FaArrowRight,
  FaBuilding,
  FaCheckCircle,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaShieldAlt,
  FaUser,
} from "react-icons/fa";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const isRegister = mode === "register";

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    identifier: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const payload = isRegister
      ? {
          fullName: formData.fullName,
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }
      : {
          identifier: formData.identifier,
          password: formData.password,
        };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data?.message || "Something went wrong. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push(data.user?.role === "admin" ? "/admin" : "/");
      router.refresh();
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-font relative min-h-screen overflow-hidden bg-[#F8FAFC] px-4 pb-14 pt-28 text-[#0F172A] sm:px-6 sm:pb-16 lg:px-8 lg:pt-32">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        .auth-font {
          font-family: "Manrope", sans-serif;
        }

        .brand-gradient {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
        }

        .auth-soft-card {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 28px 80px rgba(15, 23, 42, 0.1);
        }

        .auth-button-shine {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transform: translateZ(0);
        }

        .auth-button-shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 42%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.38),
            transparent
          );
          transform: translateX(-155%) skewX(-18deg);
          opacity: 0;
          transition:
            transform 0.62s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.22s ease;
          pointer-events: none;
        }

        .auth-button-shine:hover::after {
          transform: translateX(265%) skewX(-18deg);
          opacity: 1;
        }
      `}</style>

      <div className="pointer-events-none absolute left-[-120px] top-20 h-[280px] w-[280px] rounded-full bg-[#2563EB]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-120px] right-[-120px] h-[300px] w-[300px] rounded-full bg-[#4F46E5]/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#E2E8F0] bg-white auth-soft-card lg:grid-cols-[0.94fr_1.06fr]">
        <aside className="relative hidden min-h-[650px] overflow-hidden bg-[#0F172A] lg:block">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-65"
            style={{
              backgroundImage:
                "url(https://res.cloudinary.com/dwj5oqpqz/image/upload/f_auto,q_auto,w_1200/v1782927971/ChatGPT_Image_Jul_1_2026_11_44_44_PM_jxqeqr.png)",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(15,23,42,0.94),rgba(29,78,216,0.76),rgba(15,23,42,0.72))]" />
          <div className="absolute left-[-90px] top-[-90px] h-[230px] w-[230px] rounded-full bg-white/12 blur-3xl" />
          <div className="absolute bottom-[-90px] right-[-90px] h-[260px] w-[260px] rounded-full bg-[#93C5FD]/22 blur-3xl" />

          <div className="relative flex h-full flex-col justify-between p-10 text-white xl:p-12">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white shadow-[0_16px_34px_rgba(0,0,0,0.16)]">
                <Image
                  src="/assets/logo/logo.png"
                  alt="Business Hub Logo"
                  width={38}
                  height={38}
                  className="h-[38px] w-[38px] rounded-full object-contain"
                  priority
                />
              </span>

              <span className="leading-none">
                <span className="block text-lg font-extrabold tracking-[-0.04em]">
                  Business Hub
                </span>
                <span className="mt-1 block text-xs font-semibold text-white/68">
                  IT Solutions
                </span>
              </span>
            </Link>

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white/84 backdrop-blur-md">
                <FaShieldAlt className="text-[#BFDBFE]" />
                Secure Workspace
              </div>

              <h1 className="max-w-md text-5xl font-medium leading-[1.02] tracking-[-0.075em] xl:text-6xl">
                {isRegister ? "Start your digital workspace." : "Welcome back to Business Hub."}
              </h1>

              <p className="mt-6 max-w-sm text-base font-medium leading-7 text-white/72">
                {isRegister
                  ? "Create your account and manage your business tools with a secure, clean system."
                  : "Login to continue managing your dashboard, modules, and business workflow."}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { title: "ERP", desc: "Workflow" },
                { title: "CRM", desc: "Clients" },
                { title: "Payroll", desc: "Salary" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.25rem] border border-white/14 bg-white/[0.09] p-4 backdrop-blur-md"
                >
                  <p className="text-lg font-extrabold tracking-[-0.04em]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white/58">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex min-h-[650px] items-center justify-center p-5 sm:p-8 lg:p-12">
          <div className="w-full max-w-[460px]">
            <div className="mb-8 text-center lg:text-left">
              <Link
                href="/"
                className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#E2E8F0] bg-white shadow-[0_16px_36px_rgba(37,99,235,0.12)] transition hover:scale-[1.03] lg:mx-0"
              >
                <Image
                  src="/assets/logo/logo.png"
                  alt="Business Hub Logo"
                  width={50}
                  height={50}
                  className="h-[50px] w-[50px] rounded-full object-contain"
                  priority
                />
              </Link>

              <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8] lg:mx-0">
                <FaBuilding />
                {isRegister ? "Create Access" : "Member Access"}
              </div>

              <h2 className="text-3xl font-medium tracking-[-0.065em] text-[#0F172A] sm:text-4xl">
                {isRegister ? "Create your account" : "Login to your account"}
              </h2>

              <p className="mt-3 text-sm font-medium leading-6 text-[#64748B]">
                {isRegister
                  ? "Fill in your details to create a secure Business Hub account."
                  : "Enter your email or username and password to continue."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    icon={<FaUser />}
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full name"
                    autoComplete="name"
                  />

                  <Field
                    icon={<FaUser />}
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    autoComplete="username"
                  />
                </div>
              )}

              <Field
                icon={<FaEnvelope />}
                label={isRegister ? "Email" : "Email or Username"}
                name={isRegister ? "email" : "identifier"}
                type={isRegister ? "email" : "text"}
                value={isRegister ? formData.email : formData.identifier}
                onChange={handleChange}
                placeholder={isRegister ? "Email address" : "Email or username"}
                autoComplete={isRegister ? "email" : "username"}
              />

              <PasswordField
                isRegister={isRegister}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                value={formData.password}
                onChange={handleChange}
              />

              {message && (
                <p
                  role="alert"
                  className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="auth-button-shine brand-gradient group flex h-13 w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-extrabold text-white shadow-[0_16px_34px_rgba(37,99,235,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Create Account"
                    : "Login"}
                {!loading && (
                  <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                )}
              </button>
            </form>

            <div className="mt-6 rounded-[1.35rem] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center text-sm font-bold text-[#64748B]">
              {isRegister ? "Already have an account?" : "New to Business Hub?"} {" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="text-[#1D4ED8] transition hover:text-[#1E40AF]"
              >
                {isRegister ? "Login" : "Create account"}
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-[#64748B] lg:justify-start">
              {[
                "Secure login",
                "Clean dashboard",
                "Business modules",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <FaCheckCircle className="text-[#1D4ED8]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  icon,
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-[#0F172A]">
        {label}
      </label>
      <div className="flex h-13 items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#64748B] shadow-[0_10px_24px_rgba(15,23,42,0.035)] transition focus-within:border-[#1D4ED8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1D4ED8]/10">
        <span className="shrink-0 text-[#1D4ED8]">{icon}</span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
        />
      </div>
    </div>
  );
}

function PasswordField({
  isRegister,
  showPassword,
  setShowPassword,
  value,
  onChange,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-[#0F172A]">
        Password
      </label>
      <div className="flex h-13 items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#64748B] shadow-[0_10px_24px_rgba(15,23,42,0.035)] transition focus-within:border-[#1D4ED8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1D4ED8]/10">
        <FaLock className="shrink-0 text-[#1D4ED8]" />
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={value}
          onChange={onChange}
          placeholder="Password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          required
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
        />
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#64748B] transition hover:bg-[#DBEAFE] hover:text-[#1D4ED8]"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
}
