"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import UserAvatar from "@/Components/Shared/UserAvatar";
import {
  FaCamera,
  FaCircle,
  FaPen,
  FaPlus,
  FaTrash,
  FaUsers,
  FaXmark,
} from "react-icons/fa6";

const emptyForm = {
  fullName: "",
  username: "",
  email: "",
  password: "",
  role: "user",
};

export default function AdminUsers({ currentUserId, onUsersChange, token, users }) {
  const [modalMode, setModalMode] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [imageUploading, setImageUploading] = useState(false);

  const isEditing = modalMode === "edit";
  const sortedUsers = useMemo(() => users || [], [users]);
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return sortedUsers;

    return sortedUsers.filter((user) =>
      [user.fullName, user.username, user.email, user.role]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [search, sortedUsers]);

  const openCreate = () => {
    setModalMode("create");
    setSelectedUser(null);
    setFormData(emptyForm);
    setMessage("");
  };

  const openEdit = (user) => {
    setModalMode("edit");
    setSelectedUser(user);
    setFormData({
      fullName: user.fullName || "",
      username: user.username || "",
      email: user.email || "",
      password: "",
      role: user.role || "user",
    });
    setMessage("");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedUser(null);
    setFormData(emptyForm);
    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];

    if (!file || !selectedUser?.id) return;

    const payload = new FormData();
    payload.append("image", file);
    setImageUploading(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/users/${selectedUser.id}/profile-picture`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
          body: payload,
        }
      );
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to update profile image.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      setSelectedUser(data.user);
      await onUsersChange();
      toast.success("User profile image updated.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setImageUploading(false);
      event.target.value = "";
    }
  };

  const handleImageRemove = async () => {
    if (!selectedUser?.id) return;

    setImageUploading(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/users/${selectedUser.id}/profile-picture`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to remove profile image.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      setSelectedUser(data.user);
      await onUsersChange();
      toast.success("User profile image removed.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const endpoint = isEditing
      ? `/api/admin/users/${selectedUser.id}`
      : "/api/admin/users";
    const method = isEditing ? "PATCH" : "POST";
    const payload = {
      fullName: formData.fullName,
      username: formData.username,
      email: formData.email,
      role: formData.role,
    };

    if (formData.password) {
      payload.password = formData.password;
    }

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to save user.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onUsersChange();
      toast.success(isEditing ? "User updated." : "User created.");
      closeModal();
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(`Delete ${user.fullName || user.username}?`);

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to delete user.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onUsersChange();
      toast.success("User deleted.");
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <>
      <section className="space-y-5">
        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
                  <FaUsers />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                    All Users
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-zinc-500">
                    Create, update, and remove registered accounts
                  </p>
                </div>
              </div>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#111918] px-4 text-sm font-extrabold text-white transition hover:bg-[#4F46E5]"
            >
              <FaPlus />
              Add User
            </button>
          </div>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search users by name, email, or role"
              className="mt-5 h-12 w-full rounded-[14px] border border-[#DEDEDC] bg-white px-4 text-sm font-bold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="overflow-hidden rounded-[1.2rem] border border-white/80 bg-[#F3F3F1]">

          {message && (
            <div className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm font-bold text-red-600">
              {message}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="bg-[#F6F6F4] text-xs font-extrabold uppercase tracking-[0.08em] text-zinc-500">
              <tr>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Created</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
              <tbody className="divide-y divide-[#DEDEDC] bg-[#F3F3F1]">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-white/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <UserAvatar user={user} className="h-10 w-10" />
                      <div>
                        <p className="font-extrabold text-black">
                          {user.fullName || user.username}
                        </p>
                        <p className="text-xs font-semibold text-zinc-500">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-zinc-600">
                    {user.email}
                  </td>
                  <td className="px-5 py-4">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-zinc-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#16A34A]">
                      <FaCircle className="text-[8px]" />
                      Active
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(user)}
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#4F46E5] shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-[#EEF2FF]"
                        aria-label={`Edit ${user.username}`}
                      >
                        <FaPen />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(user)}
                        disabled={user.id === currentUserId}
                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-red-500 shadow-[0_8px_18px_rgba(0,0,0,0.05)] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label={`Delete ${user.username}`}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredUsers.length && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm font-bold text-zinc-500"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
            </table>
          </div>
        </div>
        </div>
      </section>

      {modalMode && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0B1120]/55 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-[1.35rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
            <div className="rounded-[1.1rem] border border-white/80 bg-[#F3F3F1]">
            <div className="flex items-center justify-between border-b border-[#DEDEDC] p-5">
              <div>
                <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                  {isEditing ? "Edit User" : "Add User"}
                </h3>
                <p className="text-sm font-semibold text-zinc-500">
                  {isEditing ? "Update account details" : "Create a new account"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white text-zinc-500 transition hover:text-[#4F46E5]"
                aria-label="Close"
              >
                <FaXmark />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              {isEditing && (
                <div className="flex flex-col gap-4 rounded-2xl border border-[#DEDEDC] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <UserAvatar
                      user={selectedUser}
                      className="h-14 w-14"
                      textClassName="text-lg"
                    />
                    <div>
                      <p className="text-sm font-extrabold text-black">
                        Profile Image
                      </p>
                      <p className="text-xs font-semibold text-zinc-500">
                        Upload or replace this user photo
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-3 text-xs font-extrabold text-white transition hover:bg-[#4338CA]">
                      <FaCamera />
                      {imageUploading ? "Uploading..." : "Upload"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={imageUploading}
                        className="hidden"
                      />
                    </label>
                    {selectedUser?.profileImageUrl && (
                      <button
                        type="button"
                        onClick={handleImageRemove}
                        disabled={imageUploading}
                        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 text-xs font-extrabold text-red-500 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <FaTrash />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                <Field
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              <Field
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={isEditing ? "New Password" : "Password"}
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required={!isEditing}
                />
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#111827]">
                    Role
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-bold text-black outline-none transition focus:border-[#4F46E5]"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              {message && (
                <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
                  {message}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-11 cursor-pointer rounded-xl border border-[#DEDEDC] bg-white px-4 text-sm font-extrabold text-zinc-600 transition hover:bg-[#F8F8F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-11 cursor-pointer rounded-xl bg-[#4F46E5] px-5 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(79,70,229,0.22)] transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving..." : isEditing ? "Save Changes" : "Create User"}
                </button>
              </div>
            </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-black">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-bold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
      />
    </div>
  );
}

function RoleBadge({ role }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
        role === "admin"
          ? "bg-[#F5F3FF] text-[#7C3AED]"
          : "bg-[#EEF2FF] text-[#4F46E5]"
      }`}
    >
      {role}
    </span>
  );
}
