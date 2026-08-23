"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaArrowRight,
  FaCamera,
  FaCheckCircle,
  FaEnvelope,
  FaLock,
  FaSignOutAlt,
  FaTrash,
  FaUser,
} from "react-icons/fa";
import UserAvatar from "@/Components/Shared/UserAvatar";

const emptyPasswordForm = {
  currentPassword: "",
  newPassword: "",
};

export default function AccountPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState(emptyPasswordForm);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("token") || "";
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");

      if (!storedToken || !storedUser) {
        router.replace("/login");
        return;
      }

      if (storedUser.role === "admin") {
        router.replace("/admin");
        return;
      }

      queueMicrotask(() => {
        setToken(storedToken);
        setUser(storedUser);
      });
    } catch {
      router.replace("/login");
    }
  }, [router]);

  const syncUser = (nextUser) => {
    localStorage.setItem("user", JSON.stringify(nextUser));
    setUser(nextUser);
    window.dispatchEvent(new Event("auth:change"));
  };

  const resetMessages = () => {
    setNotice("");
    setError("");
  };

  const handleImageChange = async (event) => {
    const image = event.target.files?.[0];
    event.target.value = "";

    if (!image) return;

    resetMessages();
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", image);

      const response = await fetch("/api/auth/profile-picture", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data?.message || "Unable to update profile picture.");
        return;
      }

      syncUser(data.user);
      setNotice("Profile picture updated.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    resetMessages();
    setIsUploading(true);

    try {
      const response = await fetch("/api/auth/profile-picture", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data?.message || "Unable to remove profile picture.");
        return;
      }

      syncUser(data.user);
      setNotice("Profile picture removed.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((current) => ({ ...current, [name]: value }));
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    resetMessages();
    setIsSavingPassword(true);

    try {
      const response = await fetch("/api/auth/password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(passwordForm),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data?.message || "Unable to update password.");
        return;
      }

      setPasswordForm(emptyPasswordForm);
      setNotice("Password updated.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Local logout should still complete if the API call fails.
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth:change"));
    router.push("/login");
    router.refresh();
  };

  if (!user) {
    return (
      <section className="min-h-screen bg-[#F8FAFC] px-4 pb-14 pt-28 text-[#0F172A]">
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#E2E8F0] bg-white p-6 text-sm font-bold text-[#64748B] shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
          Loading account...
        </div>
      </section>
    );
  }

  const userName = user.fullName || user.username || "Member";

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-4 pb-14 pt-28 text-[#0F172A] sm:px-6 lg:px-8 lg:pt-32">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="rounded-[1.5rem] border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#4F46E5]">
                Member Account
              </p>
              <h1 className="mt-3 text-3xl font-medium tracking-[-0.055em] text-[#0F172A]">
                {userName}
              </h1>
              <p className="mt-2 text-sm font-semibold text-[#64748B]">
                Business Hub BD workspace access
              </p>
            </div>

            <UserAvatar
              user={user}
              className="h-16 w-16 shadow-[0_16px_34px_rgba(79,70,229,0.18)]"
              textClassName="text-xl text-white bg-[#4F46E5]"
            />
          </div>

          <div className="mt-6 grid gap-3">
            <InfoRow icon={<FaUser />} label="Username" value={user.username} />
            <InfoRow icon={<FaEnvelope />} label="Email" value={user.email} />
            <InfoRow icon={<FaCheckCircle />} label="Role" value={user.role} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-5 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(79,70,229,0.2)] transition hover:bg-[#4338CA]"
            >
              View Services
              <FaArrowRight className="text-xs" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-red-100 bg-red-50 px-5 py-3 text-sm font-extrabold text-red-600 transition hover:bg-red-100"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </aside>

        <div className="grid gap-6">
          {(notice || error) && (
            <div
              role="status"
              className={`rounded-2xl border px-5 py-4 text-sm font-bold ${
                error
                  ? "border-red-100 bg-red-50 text-red-600"
                  : "border-emerald-100 bg-emerald-50 text-emerald-700"
              }`}
            >
              {error || notice}
            </div>
          )}

          <section className="rounded-[1.5rem] border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-extrabold tracking-[-0.035em]">
                  Profile Photo
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#64748B]">
                  Keep your member identity recognizable across Business Hub BD.
                </p>
              </div>

              <UserAvatar
                user={user}
                className="h-20 w-20 shadow-[0_16px_34px_rgba(79,70,229,0.18)]"
                textClassName="text-2xl text-white bg-[#4F46E5]"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FaCamera />
                {isUploading ? "Uploading..." : "Upload Photo"}
              </button>

              {user.profileImageUrl && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={isUploading}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-extrabold text-[#64748B] transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <FaTrash />
                  Remove
                </button>
              )}
            </div>
          </section>

          <section className="rounded-[1.5rem] border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-6">
            <h2 className="text-xl font-extrabold tracking-[-0.035em]">
              Change Password
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#64748B]">
              Use a new password with at least 6 characters.
            </p>

            <form onSubmit={handlePasswordSubmit} className="mt-6 grid gap-4">
              <PasswordInput
                label="Current Password"
                name="currentPassword"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                autoComplete="current-password"
              />

              <PasswordInput
                label="New Password"
                name="newPassword"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                autoComplete="new-password"
              />

              <button
                type="submit"
                disabled={isSavingPassword}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(79,70,229,0.2)] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-70 sm:w-fit"
              >
                <FaLock />
                {isSavingPassword ? "Saving..." : "Update Password"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#94A3B8]">
          {label}
        </span>
        <span className="mt-1 block truncate text-sm font-extrabold capitalize text-[#0F172A]">
          {value || "Not set"}
        </span>
      </span>
    </div>
  );
}

function PasswordInput({ label, name, value, onChange, autoComplete }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-[#0F172A]">
        {label}
      </span>
      <span className="flex h-13 items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#64748B] shadow-[0_10px_24px_rgba(15,23,42,0.035)] transition focus-within:border-[#4F46E5] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#4F46E5]/10">
        <FaLock className="shrink-0 text-[#4F46E5]" />
        <input
          type="password"
          name={name}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
        />
      </span>
    </label>
  );
}
