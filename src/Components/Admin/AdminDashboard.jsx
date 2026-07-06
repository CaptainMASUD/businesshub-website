"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import AdminBlogs from "@/Components/Admin/AdminBlogs";
import AdminContacts from "@/Components/Admin/AdminContacts";
import AdminOverview from "@/Components/Admin/AdminOverview";
import AdminPlans from "@/Components/Admin/AdminPlans";
import AdminProfile from "@/Components/Admin/AdminProfile";
import AdminSidebar from "@/Components/Admin/AdminSidebar";
import AdminUsers from "@/Components/Admin/AdminUsers";
import { FaBars } from "react-icons/fa6";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeView, setActiveView] = useState("overview");
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState("");
  const [users, setUsers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [plans, setPlans] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    adminUsers: 0,
    regularUsers: 0,
    newThisMonth: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const recentUsers = useMemo(() => users.slice(0, 5), [users]);

  async function loadUsers(authToken) {
    setError("");

    const response = await fetch("/api/admin/users", {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Unable to load admin data.");
    }

    setUsers(data.users || []);
    setStats(data.stats || {});
  }

  async function loadBlogs(authToken) {
    const response = await fetch("/api/admin/blogs", {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Unable to load blogs.");
    }

    setBlogs(data.blogs || []);
  }

  async function loadPlans(authToken) {
    const response = await fetch("/api/admin/plans", {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Unable to load plans.");
    }

    setPlans(data.plans || []);
  }

  async function loadContacts(authToken) {
    const response = await fetch("/api/admin/contacts", {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Unable to load contact messages.");
    }

    setContacts(data.contacts || []);
  }

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!storedToken || storedUser?.role !== "admin") {
      router.replace("/login");
      return;
    }

    async function bootstrap() {
      try {
        await loadUsers(storedToken);
        await loadBlogs(storedToken);
        await loadPlans(storedToken);
        await loadContacts(storedToken);
        setToken(storedToken);
        setAdminUser(storedUser);
      } catch (loadError) {
        setError(loadError?.message || "Unable to load admin data.");
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, [router]);

  const refreshUsers = async () => {
    if (!token) return;
    await loadUsers(token);
  };

  const refreshBlogs = async () => {
    if (!token) return;
    await loadBlogs(token);
  };

  const refreshPlans = async () => {
    if (!token) return;
    await loadPlans(token);
  };

  const refreshContacts = async () => {
    if (!token) return;
    await loadContacts(token);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.replace("/login");
    router.refresh();
  };

  const updateStoredAdmin = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    setAdminUser(user);
  };

  const handleProfileUpload = async (file) => {
    if (!file || !token) return;

    const payload = new FormData();
    payload.append("image", file);

    try {
      const response = await fetch("/api/auth/profile-picture", {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
        body: payload,
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data?.message || "Unable to update profile picture.");
        return;
      }

      updateStoredAdmin(data.user);
      await refreshUsers();
      toast.success("Profile picture updated.");
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  const handleProfileRemove = async () => {
    if (!token || !adminUser?.profileImageUrl) return;

    try {
      const response = await fetch("/api/auth/profile-picture", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data?.message || "Unable to remove profile picture.");
        return;
      }

      updateStoredAdmin(data.user);
      await refreshUsers();
      toast.success("Profile picture removed.");
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <div className="admin-font min-h-screen bg-[#EEF2FF] text-[#111827]">
      <Toaster position="bottom-center" />
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        .admin-font {
          font-family: "Manrope", sans-serif;
        }
      `}</style>

      <button
        type="button"
        onClick={() => setIsMobileSidebarOpen(true)}
        className="fixed left-4 top-4 z-[70] grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[#111918] text-white shadow-[0_14px_34px_rgba(17,24,39,0.22)] transition hover:bg-[#4F46E5] lg:hidden"
        aria-label="Open admin sidebar"
      >
        <FaBars />
      </button>

      {isMobileSidebarOpen && (
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-[80] cursor-pointer bg-[#0B1120]/55 backdrop-blur-sm lg:hidden"
          aria-label="Close admin sidebar overlay"
        />
      )}

      <div
        className={`grid min-h-screen w-full bg-white transition-[grid-template-columns] duration-300 ${
          isSidebarCollapsed
            ? "lg:grid-cols-[88px_1fr]"
            : "lg:grid-cols-[280px_1fr]"
        }`}
      >
        <AdminSidebar
          activeView={activeView}
          adminUser={adminUser}
          isCollapsed={isSidebarCollapsed}
          isMobileOpen={isMobileSidebarOpen}
          onLogout={handleLogout}
          onMobileClose={() => setIsMobileSidebarOpen(false)}
          onProfileRemove={handleProfileRemove}
          onProfileUpload={handleProfileUpload}
          onToggleCollapse={() =>
            setIsSidebarCollapsed((current) => !current)
          }
          onViewChange={setActiveView}
        />

        <main className="min-w-0 bg-[#F0F0EF]">
          <div className="p-4 pt-20 sm:p-5 sm:pt-20 lg:p-7">
            {loading ? (
              <div className="grid min-h-[520px] place-items-center rounded-2xl border border-[#E3E7FF] bg-white text-sm font-extrabold text-[#4F46E5]">
                Loading dashboard...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-bold text-red-600">
                {error}
              </div>
            ) : activeView === "overview" ? (
              <AdminOverview
                blogs={blogs}
                contacts={contacts}
                plans={plans}
                stats={stats}
                users={recentUsers}
                onViewChange={setActiveView}
              />
            ) : activeView === "profile" ? (
              <AdminProfile
                adminUser={adminUser}
                token={token}
                onProfileRemove={handleProfileRemove}
                onProfileUpload={handleProfileUpload}
              />
            ) : activeView === "users" ? (
              <AdminUsers
                currentUserId={adminUser?.id}
                token={token}
                users={users}
                onUsersChange={refreshUsers}
              />
            ) : activeView === "blogs" ? (
              <AdminBlogs
                blogs={blogs}
                token={token}
                onBlogsChange={refreshBlogs}
              />
            ) : activeView === "plans" ? (
              <AdminPlans
                plans={plans}
                token={token}
                onPlansChange={refreshPlans}
              />
            ) : (
              <AdminContacts
                contacts={contacts}
                token={token}
                onContactsChange={refreshContacts}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
