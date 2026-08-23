"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaShieldAlt,
  FaUser,
} from "react-icons/fa";


const SUBMIT_COOLDOWN_MS = 3000;
const REQUEST_TIMEOUT_MS = 12000;

const INPUT_LIMITS = {
  fullName: 80,
  username: 32,
  identifier: 254,
  email: 254,
  password: 128,
};

const USERNAME_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{2,31}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;
const FULL_NAME_REGEX = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;

function stripUnsafeControlCharacters(value = "") {
  return String(value).replace(/[\u0000-\u001F\u007F]/g, "");
}

function sanitizeFieldValue(name, value) {
  const raw = String(value ?? "");
  const maxLength = INPUT_LIMITS[name] || 254;

  if (name === "password") {
    // Do not remove normal password symbols. Only cap the payload size.
    return raw.slice(0, maxLength);
  }

  let safeValue = stripUnsafeControlCharacters(raw).slice(0, maxLength);

  if (name === "username") {
    safeValue = safeValue.replace(/\s+/g, "").replace(/[^A-Za-z0-9._-]/g, "");
  }

  if (name === "email") {
    safeValue = safeValue.replace(/\s+/g, "");
  }

  // These characters are not needed by the supported text fields and are
  // removed client-side as an extra UX guard. The API must still validate.
  if (name === "fullName" || name === "identifier") {
    safeValue = safeValue.replace(/[<>]/g, "");
  }

  return safeValue;
}

function normalizePayload(formData, isRegister) {
  if (isRegister) {
    return {
      fullName: sanitizeFieldValue("fullName", formData.fullName).trim(),
      username: sanitizeFieldValue("username", formData.username).trim(),
      email: sanitizeFieldValue("email", formData.email).trim().toLowerCase(),
      password: sanitizeFieldValue("password", formData.password),
    };
  }

  return {
    identifier: sanitizeFieldValue("identifier", formData.identifier)
      .trim()
      .toLowerCase(),
    password: sanitizeFieldValue("password", formData.password),
  };
}

function getValidationMessage(payload, isRegister) {
  if (isRegister) {
    if (
      payload.fullName.length < 2 ||
      payload.fullName.length > INPUT_LIMITS.fullName ||
      !FULL_NAME_REGEX.test(payload.fullName)
    ) {
      return "Enter a valid full name using letters, spaces, apostrophes, periods, or hyphens.";
    }

    if (!USERNAME_REGEX.test(payload.username)) {
      return "Username must be 3–32 characters and can use letters, numbers, dots, underscores, or hyphens.";
    }

    if (
      payload.email.length > INPUT_LIMITS.email ||
      !EMAIL_REGEX.test(payload.email)
    ) {
      return "Enter a valid email address.";
    }

    if (payload.password.length < 8 || payload.password.length > INPUT_LIMITS.password) {
      return "Password must be between 8 and 128 characters.";
    }

    return "";
  }

  if (!payload.identifier || payload.identifier.length > INPUT_LIMITS.identifier) {
    return "Enter your email address or username.";
  }

  if (payload.identifier.includes("@")) {
    if (!EMAIL_REGEX.test(payload.identifier)) {
      return "Enter a valid email address.";
    }
  } else if (!USERNAME_REGEX.test(payload.identifier)) {
    return "Enter a valid username.";
  }

  if (!payload.password || payload.password.length > INPUT_LIMITS.password) {
    return "Enter a valid password.";
  }

  return "";
}

function getSafeServerMessage(data, fallback) {
  if (typeof data?.message !== "string") return fallback;

  return stripUnsafeControlCharacters(data.message)
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 240) || fallback;
}

function getRetryAfterMilliseconds(response) {
  const retryAfter = response.headers.get("retry-after");
  if (!retryAfter) return 0;

  const numericSeconds = Number(retryAfter);

  if (Number.isFinite(numericSeconds)) {
    return Math.max(0, numericSeconds * 1000);
  }

  const retryDate = Date.parse(retryAfter);
  return Number.isNaN(retryDate) ? 0 : Math.max(0, retryDate - Date.now());
}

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
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  const cooldownUntilRef = useRef(0);
  const requestControllerRef = useRef(null);

  const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";

  const startCooldown = (milliseconds = SUBMIT_COOLDOWN_MS) => {
    const duration = Math.max(SUBMIT_COOLDOWN_MS, Number(milliseconds) || 0);
    cooldownUntilRef.current = Date.now() + duration;
    setCooldownRemaining(Math.ceil(duration / 1000));
  };

  useEffect(() => {
    if (cooldownRemaining <= 0) return undefined;

    const timer = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((cooldownUntilRef.current - Date.now()) / 1000)
      );

      setCooldownRemaining(remaining);

      if (remaining <= 0) {
        window.clearInterval(timer);
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [cooldownRemaining]);

  useEffect(() => {
    return () => {
      requestControllerRef.current?.abort();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const safeValue = sanitizeFieldValue(name, value);

    setFormData((current) => ({
      ...current,
      [name]: safeValue,
    }));

    if (message) {
      setMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const now = Date.now();

    if (cooldownUntilRef.current > now) {
      const seconds = Math.ceil((cooldownUntilRef.current - now) / 1000);
      setCooldownRemaining(seconds);
      setMessage(`Please wait ${seconds}s before trying again.`);
      return;
    }

    const payload = normalizePayload(formData, isRegister);
    const validationMessage = getValidationMessage(payload, isRegister);

    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    setLoading(true);
    setMessage("");
    startCooldown();

    requestControllerRef.current?.abort();

    const controller = new AbortController();
    requestControllerRef.current = controller;

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 429) {
        const retryAfterMs = getRetryAfterMilliseconds(response);
        startCooldown(retryAfterMs || 15000);

        setMessage(
          getSafeServerMessage(
            data,
            "Too many attempts. Please wait before trying again."
          )
        );
        return;
      }

      if (!response.ok) {
        setMessage(
          getSafeServerMessage(
            data,
            "Something went wrong. Please try again."
          )
        );
        return;
      }

      /*
       * Keep this only if your current API still returns a bearer token.
       * For stronger XSS protection, the API should instead set an
       * HttpOnly + Secure + SameSite cookie and the client should not store
       * auth tokens in localStorage.
       */
      if (typeof data?.token === "string" && data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data?.user && typeof data.user === "object") {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      window.dispatchEvent(new Event("auth:change"));
      router.push(data.user?.role === "admin" ? "/admin" : "/account");
      router.refresh();
    } catch (error) {
      if (error?.name === "AbortError") {
        setMessage("The request took too long. Please wait and try again.");
      } else {
        setMessage("Network error. Please try again.");
      }
    } finally {
      window.clearTimeout(timeout);

      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;
      }

      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F8FAFC] px-4 pb-14 pt-28 text-[#0F172A] sm:px-6 sm:pb-16 lg:px-8 lg:pt-32">
      <style jsx global>{`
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
                  alt="Business Hub BD Logo"
                  width={38}
                  height={38}
                  className="h-[38px] w-[38px] rounded-full object-contain"
                  priority
                />
              </span>

              <span className="leading-none">
                <span className="block text-lg font-extrabold tracking-[-0.04em]">
                  Business Hub BD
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
                {isRegister ? "Start your digital workspace." : "Welcome back to Business Hub BD."}
              </h1>

              <p className="mt-6 max-w-sm text-base font-medium leading-7 text-white/72">
                {isRegister
                  ? "Create your account and manage your business tools with a secure, clean system."
                  : "Login to continue managing your dashboard, modules, and business workflow."}
              </p>
            </div>

            <div aria-hidden="true" className="h-10" />
          </div>
        </aside>

        <div className="flex min-h-[650px] items-center justify-center p-5 sm:p-8 lg:p-12">
          <div className="w-full max-w-[440px]">
            <div className="mb-7 text-center">
              <Link
                href="/"
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#E2E8F0] bg-white shadow-[0_12px_28px_rgba(37,99,235,0.10)] transition hover:scale-[1.03]"
              >
                <Image
                  src="/assets/logo/logo.png"
                  alt="Business Hub BD Logo"
                  width={50}
                  height={50}
                  className="h-[50px] w-[50px] rounded-full object-contain"
                  priority
                />
              </Link>

              <h2 className="text-[2rem] font-medium leading-tight tracking-[-0.055em] text-[#0F172A] sm:text-[2.25rem]">
                {isRegister ? "Create your account" : "Login to your account"}
              </h2>

              <p className="mt-2.5 text-sm font-medium leading-6 text-[#64748B]">
                {isRegister
                  ? "Fill in your details to create a secure Business Hub BD account."
                  : "Enter your email or username and password to continue."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3" autoComplete="on">
              {isRegister && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    icon={<FaUser />}
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full name"
                    autoComplete="name"
                    maxLength={INPUT_LIMITS.fullName}
                    minLength={2}
                  />

                  <Field
                    icon={<FaUser />}
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Username"
                    autoComplete="username"
                    maxLength={INPUT_LIMITS.username}
                    minLength={3}
                    pattern="[A-Za-z0-9][A-Za-z0-9._-]{2,31}"
                    autoCapitalize="none"
                    spellCheck={false}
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
                maxLength={INPUT_LIMITS.identifier}
                autoCapitalize="none"
                spellCheck={false}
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
                  className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-[13px] font-bold leading-5 text-red-600"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || cooldownRemaining > 0}
                className="auth-button-shine brand-gradient group flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[13px] font-extrabold text-white shadow-[0_12px_28px_rgba(37,99,235,0.20)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading
                  ? "Please wait..."
                  : cooldownRemaining > 0
                    ? `Try again in ${cooldownRemaining}s`
                    : isRegister
                      ? "Create Account"
                      : "Login"}
                {!loading && cooldownRemaining <= 0 && (
                  <FaArrowRight className="text-xs transition group-hover:translate-x-1" />
                )}
              </button>
            </form>

            <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-center text-[13px] font-bold text-[#64748B]">
              {isRegister ? "Already have an account?" : "New to Business Hub BD?"} {" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="text-[#1D4ED8] transition hover:text-[#1E40AF]"
              >
                {isRegister ? "Login" : "Create account"}
              </Link>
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
  maxLength,
  minLength,
  pattern,
  autoCapitalize,
  spellCheck,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-bold text-[#0F172A]">
        {label}
      </label>
      <div className="flex h-11 items-center rounded-xl border border-[#DCE4EE] bg-[#F8FAFC] px-3.5 text-[#64748B] shadow-[0_7px_18px_rgba(15,23,42,0.03)] transition focus-within:border-[#1D4ED8] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#1D4ED8]/10">
        <span className="shrink-0 text-[#1D4ED8]">{icon}</span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
          autoCapitalize={autoCapitalize}
          spellCheck={spellCheck}
          required
          className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[13px] font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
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
      <label className="mb-1.5 block text-[13px] font-bold text-[#0F172A]">
        Password
      </label>
      <div className="flex h-11 items-center rounded-xl border border-[#DCE4EE] bg-[#F8FAFC] px-3.5 text-[#64748B] shadow-[0_7px_18px_rgba(15,23,42,0.03)] transition focus-within:border-[#1D4ED8] focus-within:bg-white focus-within:ring-3 focus-within:ring-[#1D4ED8]/10">
        <FaLock className="shrink-0 text-[#1D4ED8]" />
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={value}
          onChange={onChange}
          placeholder="Password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={isRegister ? 8 : undefined}
          maxLength={INPUT_LIMITS.password}
          autoCapitalize="none"
          spellCheck={false}
          required
          className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[13px] font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
        />
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-[#64748B] transition hover:bg-[#DBEAFE] hover:text-[#1D4ED8]"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
}
