"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import UserAvatar from "@/Components/Shared/UserAvatar";
import { FaCamera, FaKey, FaTrash, FaUserGear } from "react-icons/fa6";

const emptyPassword = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function AdminProfile({
  adminUser,
  onProfileRemove,
  onProfileUpload,
  token,
}) {
  const fileInputRef = useRef(null);
  const [passwordForm, setPasswordForm] = useState(emptyPassword);
  const [savingPassword, setSavingPassword] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);
    await onProfileUpload?.(file);
    setUploading(false);
    event.target.value = "";
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((current) => ({ ...current, [name]: value }));
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setSavingPassword(true);

    try {
      const response = await fetch("/api/auth/password", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data?.message || "Unable to update password.");
        return;
      }

      setPasswordForm(emptyPassword);
      toast.success("Password updated.");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSavingPassword(false);
    }
  };

  const handleRemove = async () => {
    setUploading(true);
    await onProfileRemove?.();
    setUploading(false);
  };

  return (
    <section className="space-y-5">
      <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
        <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
              <FaUserGear />
            </span>
            <div>
              <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                Profile
              </h3>
              <p className="mt-1 text-sm font-semibold text-zinc-500">
                Update your admin account photo and password
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <div className="flex flex-col items-center text-center">
              <UserAvatar
                user={adminUser}
                className="h-28 w-28 shadow-[0_16px_34px_rgba(79,70,229,0.18)]"
                textClassName="text-4xl bg-[#4F46E5] text-white"
              />
              <h4 className="mt-4 text-xl font-extrabold tracking-[-0.04em] text-black">
                {adminUser?.fullName || adminUser?.username || "Admin"}
              </h4>
              <p className="mt-1 text-sm font-bold text-zinc-500">
                {adminUser?.email}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 text-sm font-extrabold text-white transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FaCamera />
                  {uploading ? "Uploading..." : "Change Photo"}
                </button>
                {adminUser?.profileImageUrl && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    disabled={uploading}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 text-sm font-extrabold text-red-500 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FaTrash />
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handlePasswordSubmit}
          className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]"
        >
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                <FaKey />
              </span>
              <div>
                <h4 className="text-lg font-extrabold tracking-[-0.04em] text-black">
                  Change Password
                </h4>
                <p className="text-sm font-semibold text-zinc-500">
                  Keep your account access secure
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              <Field
                label="Current Password"
                name="currentPassword"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
              />
              <Field
                label="New Password"
                name="newPassword"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
              />
              <Field
                label="Confirm New Password"
                name="confirmPassword"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
              />
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="mt-5 h-11 cursor-pointer rounded-xl bg-[#4F46E5] px-5 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingPassword ? "Saving..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-black">{label}</label>
      <input
        type="password"
        name={name}
        value={value}
        onChange={onChange}
        required
        className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-semibold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
      />
    </div>
  );
}
