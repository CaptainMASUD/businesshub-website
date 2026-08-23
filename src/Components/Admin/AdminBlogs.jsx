"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaBlog,
  FaCalendarAlt,
  FaPen,
  FaPlus,
  FaTag,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

const emptyForm = {
  title: "",
  desc: "",
  content: "",
  category: "Blog Posts",
  type: "Blog Post",
  authorName: "Business Hub BD",
  status: "published",
  image: null,
};

const categories = ["Blog Posts", "Announcements", "Product Updates"];

export default function AdminBlogs({ blogs, onBlogsChange, token }) {
  const [modalMode, setModalMode] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const isEditing = modalMode === "edit";
  const filteredBlogs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return blogs;

    return blogs.filter((blog) =>
      [blog.title, blog.desc, blog.category, blog.status, blog.authorName]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [blogs, search]);

  const openCreate = () => {
    setModalMode("create");
    setSelectedBlog(null);
    setFormData(emptyForm);
    setPreview("");
    setMessage("");
  };

  const openEdit = (blog) => {
    setModalMode("edit");
    setSelectedBlog(blog);
    setFormData({
      title: blog.title || "",
      desc: blog.desc || "",
      content: blog.content || "",
      category: blog.category || "Blog Posts",
      type: blog.type || "Blog Post",
      authorName: blog.authorName || "Business Hub BD",
      status: blog.status || "published",
      image: null,
    });
    setPreview(blog.imageUrl || "");
    setMessage("");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedBlog(null);
    setFormData(emptyForm);
    setPreview("");
    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    if (name === "image") {
      const file = files?.[0] || null;
      setFormData((current) => ({ ...current, image: file }));
      setPreview(file ? URL.createObjectURL(file) : selectedBlog?.imageUrl || "");
      return;
    }

    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "image") {
        if (value) payload.append(key, value);
        return;
      }

      payload.append(key, value);
    });

    try {
      const response = await fetch(
        isEditing ? `/api/admin/blogs/${selectedBlog.id}` : "/api/admin/blogs",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: payload,
        }
      );
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to save blog.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onBlogsChange();
      toast.success(isEditing ? "Blog updated." : "Blog posted.");
      closeModal();
    } catch {
      setMessage("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blog) => {
    const confirmed = window.confirm(`Delete "${blog.title}"?`);

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || "Unable to delete blog.";
        setMessage(errorMessage);
        toast.error(errorMessage);
        return;
      }

      await onBlogsChange();
      toast.success("Blog deleted.");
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
                  <FaBlog />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                    Blog Posts
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-zinc-500">
                    Create and manage website blog content
                  </p>
                </div>
              </div>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#111918] px-4 text-sm font-extrabold text-white transition hover:bg-[#4F46E5]"
            >
              <FaPlus />
              New Blog
            </button>
          </div>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search blogs by title, category, status, or author"
              className="mt-5 h-12 w-full rounded-[14px] border border-[#DEDEDC] bg-white px-4 text-sm font-bold text-black outline-none transition placeholder:text-zinc-400 focus:border-[#4F46E5]"
            />
          </div>
        </div>

        <div className="rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.85),0_18px_42px_rgba(17,17,17,0.07)]">
          <div className="rounded-[1.2rem] border border-white/80 bg-[#F3F3F1]">

          {message && (
            <div className="border-b border-red-100 bg-red-50 px-5 py-3 text-sm font-bold text-red-600">
              {message}
            </div>
          )}

          <div className="grid gap-5 p-5 xl:grid-cols-2">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group overflow-hidden rounded-[1.2rem] border border-white/80 bg-[#F6F6F4] p-2 shadow-[0_14px_34px_rgba(17,17,17,0.07)]"
              >
                <div className="grid overflow-hidden rounded-[1rem] border border-white bg-[#F3F3F1] sm:grid-cols-[0.85fr_1.15fr]">
                  <div className="relative min-h-[210px] overflow-hidden bg-[#E7E7E5]">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex min-h-[210px] flex-col justify-between p-5">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500 shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
                          <FaTag className="text-[#4F46E5]" />
                          {blog.category}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500">
                          {blog.status}
                        </span>
                      </div>
                      <h4 className="text-lg font-extrabold leading-snug tracking-[-0.04em] text-black">
                        {blog.title}
                      </h4>
                      <p className="mt-3 line-clamp-2 text-sm font-medium leading-6 text-zinc-600">
                        {blog.desc}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500">
                        <FaCalendarAlt />
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(blog)}
                          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#4F46E5] transition hover:bg-[#EEF2FF]"
                          aria-label={`Edit ${blog.title}`}
                        >
                          <FaPen />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(blog)}
                          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-red-500 transition hover:bg-red-50"
                          aria-label={`Delete ${blog.title}`}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {!filteredBlogs.length && (
              <div className="rounded-[1.2rem] border border-dashed border-[#CFCFCD] bg-white p-8 text-center text-sm font-bold text-zinc-500 xl:col-span-2">
                No blogs found.
              </div>
            )}
          </div>
        </div>
        </div>
      </section>

      {modalMode && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0B1120]/55 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[1.35rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
            <div className="rounded-[1.1rem] border border-white/80 bg-[#F3F3F1]">
              <div className="flex items-center justify-between border-b border-[#DEDEDC] p-5">
                <div>
                  <h3 className="text-xl font-extrabold tracking-[-0.04em] text-black">
                    {isEditing ? "Edit Blog" : "New Blog"}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-500">
                    Upload image to Cloudinary
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl bg-white text-zinc-500 transition hover:text-[#4F46E5]"
                  aria-label="Close"
                >
                  <FaTimes />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <Field
                  label="Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
                <Field
                  label="Short Description"
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                />

                <div>
                  <label className="mb-2 block text-sm font-bold text-black">
                    Content
                  </label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows={5}
                    className="w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 py-3 text-sm font-semibold text-black outline-none transition focus:border-[#4F46E5]"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Select
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={categories}
                  />
                  <Select
                    label="Status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={["published", "draft"]}
                  />
                  <Field
                    label="Type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  />
                </div>

                <Field
                  label="Author Name"
                  name="authorName"
                  value={formData.authorName}
                  onChange={handleChange}
                />

                <div>
                  <label className="mb-2 block text-sm font-bold text-black">
                    Blog Image
                  </label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    required={!isEditing}
                    className="w-full cursor-pointer rounded-[12px] border border-[#DEDEDC] bg-white px-3 py-3 text-sm font-bold text-zinc-600 file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#111918] file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
                  />
                  {preview && (
                    <img
                      src={preview}
                      alt="Blog preview"
                      className="mt-3 h-44 w-full rounded-[1rem] object-cover grayscale"
                    />
                  )}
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
                    {saving ? "Saving..." : isEditing ? "Save Blog" : "Post Blog"}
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

function Field({ label, name, type = "text", value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-black">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-semibold text-black outline-none transition focus:border-[#4F46E5]"
      />
    </div>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-black">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="h-12 w-full rounded-[12px] border border-[#DEDEDC] bg-white px-3 text-sm font-semibold text-black outline-none transition focus:border-[#4F46E5]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
