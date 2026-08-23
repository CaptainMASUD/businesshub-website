"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import UserAvatar from "@/Components/Shared/UserAvatar";
import {
  FaArrowLeftLong,
  FaBlog,
  FaCamera,
  FaEnvelopeOpenText,
  FaGrip,
  FaLayerGroup,
  FaMoneyCheckDollar,
  FaRightFromBracket,
  FaTableColumns,
  FaTrash,
  FaUserGear,
  FaXmark,
  FaUsers,
} from "react-icons/fa6";

const menuItems = [
  { id: "overview", label: "Overview", icon: FaGrip },
  { id: "users", label: "Users", icon: FaUsers },
  { id: "blogs", label: "Blogs", icon: FaBlog },
  { id: "plans", label: "Plans", icon: FaMoneyCheckDollar },
  { id: "contacts", label: "Contacts", icon: FaEnvelopeOpenText },
  { id: "profile", label: "Profile", icon: FaUserGear },
];

export default function AdminSidebar({
  activeView,
  adminUser,
  isCollapsed,
  isMobileOpen,
  onLogout,
  onMobileClose,
  onProfileRemove,
  onProfileUpload,
  onToggleCollapse,
  onViewChange,
}) {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleViewChange = (viewId) => {
    onViewChange(viewId);
    onMobileClose?.();
  };

  const handleProfileFile = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setIsUploading(true);
    await onProfileUpload?.(file);
    setIsUploading(false);
    event.target.value = "";
  };

  const handleRemovePhoto = async () => {
    setIsUploading(true);
    await onProfileRemove?.();
    setIsUploading(false);
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-[90] flex h-dvh max-h-dvh min-h-dvh w-[82vw] max-w-[320px] flex-col overflow-hidden bg-[#0B1120] p-4 text-white shadow-[24px_0_70px_rgba(15,23,42,0.28)] transition-all duration-300 lg:sticky lg:top-0 lg:z-auto lg:w-auto lg:max-w-none lg:shadow-none ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      } ${isCollapsed ? "lg:px-3" : ""}`}
    >
      <div
        className={`flex items-center justify-between gap-3 px-2 py-2 ${
          isCollapsed ? "lg:justify-center lg:px-0" : ""
        }`}
      >
        <div
          className={`flex min-w-0 items-center gap-3 ${
            isCollapsed ? "lg:hidden" : ""
          }`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#4F46E5] shadow-[0_14px_28px_rgba(79,70,229,0.35)]">
            <FaLayerGroup />
          </span>
          <div className={`min-w-0 ${isCollapsed ? "lg:hidden" : ""}`}>
            <h1 className="text-lg font-extrabold">Business Hub BD</h1>
            <p className="text-xs font-semibold text-white/45">Admin Panel</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden h-9 w-9 cursor-pointer place-items-center rounded-xl text-white/62 transition hover:bg-white/10 hover:text-white lg:grid"
          aria-label={isCollapsed ? "Open sidebar" : "Close sidebar"}
          title={isCollapsed ? "Open sidebar" : "Close sidebar"}
        >
          <FaTableColumns />
        </button>

        <button
          type="button"
          onClick={onMobileClose}
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white/8 text-white/70 transition hover:bg-white/12 hover:text-white lg:hidden"
          aria-label="Close admin sidebar"
        >
          <FaXmark />
        </button>
      </div>

      <nav className="mt-5 flex-1 space-y-1.5 overflow-y-auto pr-1">
        <Link
          href="/"
          className={`mb-4 flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-bold text-white/55 transition hover:bg-white/8 hover:text-white ${
            isCollapsed ? "lg:justify-center lg:px-0" : ""
          }`}
          title={isCollapsed ? "Back to Website" : undefined}
        >
          <FaArrowLeftLong className="text-base" />
          <span className={isCollapsed ? "lg:hidden" : ""}>
            Back to Website
          </span>
        </Link>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleViewChange(item.id)}
              className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-bold transition ${
                isActive
                  ? "bg-[#4F46E5] text-white shadow-[0_14px_28px_rgba(79,70,229,0.3)]"
                  : "text-white/55 hover:bg-white/8 hover:text-white"
              } ${isCollapsed ? "lg:justify-center lg:px-0" : ""}`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className="text-base" />
              <span className={isCollapsed ? "lg:hidden" : ""}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="shrink-0 pt-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleProfileFile}
          className="hidden"
        />
        <div
          className={`mb-3 flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 p-3 ${
            isCollapsed ? "lg:justify-center lg:p-2.5" : ""
          }`}
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="group relative cursor-pointer rounded-full disabled:cursor-not-allowed disabled:opacity-60"
            title="Update profile photo"
            aria-label="Update profile photo"
          >
            <UserAvatar user={adminUser} className="h-10 w-10" />
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-[#4F46E5] text-[10px] text-white ring-2 ring-[#0B1120] transition group-hover:bg-[#7C3AED]">
              <FaCamera />
            </span>
          </button>
          <div className={`min-w-0 ${isCollapsed ? "lg:hidden" : ""}`}>
            <p className="truncate text-sm font-extrabold">
              {adminUser?.fullName || adminUser?.username || "Admin"}
            </p>
            <p className="truncate text-xs font-semibold text-white/45">
              {adminUser?.email || "info@businesshubbd.com"}
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="cursor-pointer rounded-full bg-white/8 px-2.5 py-1 text-[11px] font-extrabold text-white/70 transition hover:bg-white/12 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUploading ? "Uploading" : "Photo"}
              </button>
              {adminUser?.profileImageUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  disabled={isUploading}
                  className="grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-red-500/10 text-[11px] text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  aria-label="Remove profile photo"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className={`flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-bold text-white/60 transition hover:bg-red-500/12 hover:text-red-100 ${
            isCollapsed ? "lg:justify-center lg:px-0" : ""
          }`}
          title={isCollapsed ? "Logout" : undefined}
        >
          <FaRightFromBracket />
          <span className={isCollapsed ? "lg:hidden" : ""}>Logout</span>
        </button>
      </div>
    </aside>
  );
}
