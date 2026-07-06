"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaClock,
  FaCode,
  FaDatabase,
  FaFacebookF,
  FaLayerGroup,
  FaNewspaper,
  FaLinkedinIn,
  FaShareAlt,
  FaTag,
  FaTwitter,
  FaUserCircle,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function getPostIcon(category = "") {
  const value = String(category).toLowerCase();

  if (value.includes("announcement")) return FaBullhorn;
  if (value.includes("product") || value.includes("update")) return FaCode;
  if (value.includes("erp") || value.includes("data")) return FaDatabase;
  if (value.includes("payroll") || value.includes("module")) return FaLayerGroup;

  return FaNewspaper;
}

function formatPostDate(date) {
  if (!date) return "Recent";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date);
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function normalizeBlog(blog = {}) {
  const category = blog.category || blog.type || "Blog Posts";
  const content =
    blog.content ||
    blog.body ||
    blog.details ||
    blog.description ||
    blog.desc ||
    "";

  return {
    id: blog._id || blog.id || blog.slug || "",
    title: blog.title || "Untitled Blog",
    desc:
      blog.desc ||
      blog.excerpt ||
      blog.summary ||
      blog.shortDescription ||
      blog.description ||
      "",
    content,
    category,
    type: blog.type || category,
    date: formatPostDate(blog.date || blog.createdAt || blog.updatedAt),
    image:
      blog.image ||
      blog.imageUrl ||
      blog.thumbnail ||
      blog.coverImage ||
      "",
    authorImage:
      blog.authorImage ||
      blog.author?.avatar ||
      blog.author?.image ||
      blog.author?.profileImage ||
      "",
    authorName: blog.authorName || blog.author?.name || "Business Hub BD",
    tags: Array.isArray(blog.tags) ? blog.tags : [],
    slug: blog.slug || blog._id || blog.id || "",
    icon: getPostIcon(category),
  };
}

function getReadingTime(text = "") {
  const plainText = String(text).replace(/<[^>]*>/g, " ");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 210));

  return `${minutes} min read`;
}


function cleanBlogContent(content = "") {
  return String(content || "")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/https?:\/\/www\.google\.com\/url\?q=[^\s]+/gi, "")
    .replace(/https?:\/\/[^\s]+\?[^ \n]+/gi, "")
    .replace(/#{2,}\s*/g, "")
    .replace(/\s{3,}/g, " ")
    .trim();
}

function isHtmlContent(content = "") {
  return /<\/?[a-z][\s\S]*>/i.test(String(content));
}

function ContentRenderer({ content }) {
  const cleanContent = cleanBlogContent(content);

  if (!cleanContent) {
    return (
      <p>
        Blog details are not available yet. Please update this blog content from
        your admin panel.
      </p>
    );
  }

  if (isHtmlContent(cleanContent)) {
    return (
      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: cleanContent }}
      />
    );
  }

  return (
    <div className="blog-content">
      {cleanContent
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
    </div>
  );
}

export default function BlogDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const blogId = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!blogId) return undefined;

    let ignore = false;

    async function loadBlogDetails() {
      setLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch(`/api/blogs/${blogId}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "Blog not found.");
        }

        const loadedBlog = normalizeBlog(data?.blog || data);

        if (!ignore) {
          setBlog(loadedBlog);
        }

        try {
          const listResponse = await fetch("/api/blogs", {
            cache: "no-store",
          });
          const listData = await listResponse.json();

          const blogs = Array.isArray(listData?.blogs)
            ? listData.blogs
            : Array.isArray(listData)
              ? listData
              : [];

          const related = blogs
            .map(normalizeBlog)
            .filter((item) => item.id !== loadedBlog.id)
            .filter((item) => item.category === loadedBlog.category)
            .slice(0, 3);

          if (!ignore) {
            setRelatedBlogs(related);
          }
        } catch {
          if (!ignore) {
            setRelatedBlogs([]);
          }
        }
      } catch (error) {
        if (!ignore) {
          setBlog(null);
          setRelatedBlogs([]);
          setErrorMessage(error?.message || "Unable to load blog details.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadBlogDetails();

    return () => {
      ignore = true;
    };
  }, [blogId]);

  const readingTime = useMemo(
    () => getReadingTime(blog?.content || blog?.desc || ""),
    [blog]
  );

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : `/blogs/${blogId}`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: blog?.title,
          text: blog?.desc,
          url: shareUrl,
        });
        return;
      }

      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Sharing is optional. No blocking UI needed.
    }
  };

  const BlogIcon = blog?.icon || FaNewspaper;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F0F0EF] text-[#111111]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .blog-details-font {
          font-family: "Manrope", sans-serif;
        }

        .soft-card {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.96),
            inset 0 -1px 0 rgba(0, 0, 0, 0.05),
            0 22px 54px rgba(17, 17, 17, 0.08);
        }

        .premium-border {
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.85),
            inset 0 0 0 4px rgba(255, 255, 255, 0.4),
            0 14px 34px rgba(17, 17, 17, 0.07);
        }

        .brand-gradient {
          background: linear-gradient(
            135deg,
            #2563eb 0%,
            #4f46e5 52%,
            #7c3aed 100%
          );
        }

        .shine-button {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .shine-button::before {
          content: "";
          position: absolute;
          inset: -2px;
          z-index: -1;
          background: linear-gradient(
            115deg,
            transparent 0%,
            transparent 34%,
            rgba(255, 255, 255, 0.9) 45%,
            transparent 57%,
            transparent 100%
          );
          transform: translateX(-130%) skewX(-18deg);
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .shine-button:hover::before {
          transform: translateX(130%) skewX(-18deg);
        }

        .blog-content {
          max-width: 100%;
          overflow: hidden;
          color: #3f3f46;
          font-size: 17px;
          font-weight: 500;
          line-height: 1.95;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .blog-content * {
          max-width: 100%;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .blog-content p {
          margin: 0 0 1.45rem;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .blog-content h1,
        .blog-content h2,
        .blog-content h3,
        .blog-content h4 {
          color: #111111;
          font-weight: 800;
          letter-spacing: -0.045em;
          line-height: 1.16;
          margin: 2rem 0 1rem;
        }

        .blog-content h2 {
          font-size: clamp(1.55rem, 3vw, 2.25rem);
        }

        .blog-content h3 {
          font-size: clamp(1.25rem, 2.4vw, 1.65rem);
        }

        .blog-content ul,
        .blog-content ol {
          margin: 0 0 1.5rem 1.2rem;
          padding-left: 1rem;
        }

        .blog-content li {
          margin-bottom: 0.65rem;
        }

        .blog-content blockquote {
          margin: 2rem 0;
          border-left: 4px solid #4f46e5;
          border-radius: 1.1rem;
          background: #f8f8f6;
          padding: 1.25rem 1.35rem;
          color: #27272a;
          font-weight: 700;
        }

        .blog-content img {
          width: 100%;
          border-radius: 1.35rem;
          margin: 1.8rem 0;
        }

        .blog-content a {
          color: #4f46e5;
          font-weight: 800;
          text-decoration: none;
        }

        .blog-content pre {
          margin: 1.8rem 0;
          overflow-x: auto;
          border-radius: 1.25rem;
          background: #111827;
          padding: 1.25rem;
          color: #ffffff;
        }

        .blog-content code {
          border-radius: 0.5rem;
          background: #eef2ff;
          padding: 0.15rem 0.35rem;
          color: #4f46e5;
          font-weight: 800;
        }

        .blog-content pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }

        @media (max-width: 640px) {
          .blog-content {
            font-size: 15px;
            line-height: 1.82;
          }
        }
      `}</style>

      <section className="blog-details-font px-5 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="shine-button inline-flex items-center gap-3 rounded-full border border-[#DEDEDC] bg-white px-5 py-3 text-sm font-extrabold text-zinc-700 shadow-[0_10px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:text-black"
            >
              <FaArrowLeft className="text-xs" />
              Back
            </button>

            <Link
              href="/blogs"
              className="shine-button hidden items-center gap-3 rounded-full border border-[#DEDEDC] bg-white px-5 py-3 text-sm font-extrabold text-zinc-700 shadow-[0_10px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:text-black sm:inline-flex"
            >
              All Blogs
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-6">
              <div className="premium-border animate-pulse rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2">
                <div className="h-[290px] rounded-[1.55rem] bg-[#E7E7E5] sm:h-[460px] lg:h-[560px]" />
              </div>

              <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                <div className="premium-border animate-pulse rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-6">
                  <div className="h-10 w-4/5 rounded-full bg-white" />
                  <div className="mt-4 h-5 w-2/3 rounded-full bg-white" />
                  <div className="mt-8 h-4 w-full rounded-full bg-white" />
                  <div className="mt-3 h-4 w-full rounded-full bg-white" />
                  <div className="mt-3 h-4 w-3/4 rounded-full bg-white" />
                </div>

                <div className="premium-border hidden h-[320px] animate-pulse rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-6 lg:block">
                  <div className="h-14 w-14 rounded-full bg-white" />
                  <div className="mt-6 h-5 w-3/4 rounded-full bg-white" />
                  <div className="mt-3 h-5 w-1/2 rounded-full bg-white" />
                </div>
              </div>
            </div>
          ) : errorMessage ? (
            <div className="premium-border rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-10 text-center">
              <FaUserCircle className="mx-auto text-5xl text-zinc-400" />

              <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.055em] text-black">
                Blog could not be loaded
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-6 text-zinc-500">
                {errorMessage}
              </p>

              <Link
                href="/blogs"
                className="shine-button mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#111918] px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5"
              >
                Go to Blogs
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          ) : (
            <>
              {/* Image first */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.58 }}
                className="premium-border overflow-hidden rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2"
              >
                <div className="relative h-[290px] overflow-hidden rounded-[1.55rem] bg-[#E7E7E5] sm:h-[460px] lg:h-[560px]">
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover"
                      loading="eager"
                      fetchPriority="high"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#FFFFFF_0%,#EEF2FF_48%,#E0E7FF_100%)]">
                      <BlogIcon className="text-7xl text-[#4F46E5]/70" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/36 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-700 shadow-[0_12px_28px_rgba(0,0,0,0.14)] sm:left-6 sm:top-6">
                    <FaTag className="text-[#4F46E5]" />
                    {blog.category}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-6 sm:left-6 sm:right-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-xs font-bold text-zinc-700 shadow-[0_10px_24px_rgba(0,0,0,0.12)] backdrop-blur-md">
                      <FaCalendarAlt className="text-[#4F46E5]" />
                      {blog.date}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-xs font-bold text-zinc-700 shadow-[0_10px_24px_rgba(0,0,0,0.12)] backdrop-blur-md">
                      <FaClock className="text-[#4F46E5]" />
                      {readingTime}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Title after image */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.08, duration: 0.58 }}
                className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start"
              >
                <div className="premium-border rounded-[2rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2">
                  <div className="overflow-hidden rounded-[1.55rem] border border-white/80 bg-white p-6 sm:p-8 lg:p-10">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F8F6] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#4F46E5]">
                        <BlogIcon />
                        {blog.type}
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F8F6] px-4 py-2 text-xs font-bold text-zinc-600">
                        <FaUserCircle className="text-[#4F46E5]" />
                        Posted by {blog.authorName}
                      </span>
                    </div>

                    <h1 className="max-w-4xl text-3xl font-medium leading-[1.06] tracking-[-0.07em] text-black sm:text-5xl lg:text-6xl">
                      {blog.title}
                    </h1>

                    {blog.desc && (
                      <p className="mt-6 max-w-3xl text-base font-medium leading-8 text-zinc-600 sm:text-lg">
                        {blog.desc}
                      </p>
                    )}
                  </div>
                </div>

                <aside className="space-y-5 lg:sticky lg:top-28">
                  <div className="premium-border rounded-[1.7rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2">
                    <div className="rounded-[1.3rem] border border-white/80 bg-white p-5">
                      <div className="mb-5 flex items-center gap-3">
                        {blog.authorImage ? (
                          <img
                            src={blog.authorImage}
                            alt={blog.authorName}
                            className="h-14 w-14 rounded-full object-cover"
                          />
                        ) : (
                          <span className="brand-gradient flex h-14 w-14 items-center justify-center rounded-full text-xl text-white">
                            <FaUserCircle />
                          </span>
                        )}

                        <div>
                          <p className="text-sm font-extrabold text-black">
                            {blog.authorName}
                          </p>
                          <p className="mt-1 text-xs font-bold text-zinc-500">
                            Official Publisher
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-3">
                        <div className="flex items-center justify-between rounded-2xl bg-[#F8F8F6] px-4 py-3">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                            Category
                          </span>
                          <span className="text-sm font-extrabold text-black">
                            {blog.category}
                          </span>
                        </div>

                        <div className="flex items-center justify-between rounded-2xl bg-[#F8F8F6] px-4 py-3">
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                            Read Time
                          </span>
                          <span className="text-sm font-extrabold text-black">
                            {readingTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="premium-border rounded-[1.7rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2">
                    <div className="rounded-[1.3rem] border border-white/80 bg-white p-5">
                      <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#4F46E5]">
                        Share this blog
                      </p>

                      <div className="grid grid-cols-4 gap-2">
                        <button
                          type="button"
                          onClick={handleShare}
                          className="shine-button flex h-11 items-center justify-center rounded-full bg-[#F8F8F6] text-zinc-600 transition hover:bg-[#111918] hover:text-white"
                          aria-label="Share blog"
                        >
                          <FaShareAlt />
                        </button>

                        <a
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                            shareUrl
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine-button flex h-11 items-center justify-center rounded-full bg-[#F8F8F6] text-zinc-600 transition hover:bg-[#111918] hover:text-white"
                          aria-label="Share on Facebook"
                        >
                          <FaFacebookF />
                        </a>

                        <a
                          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                            shareUrl
                          )}&text=${encodeURIComponent(blog.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine-button flex h-11 items-center justify-center rounded-full bg-[#F8F8F6] text-zinc-600 transition hover:bg-[#111918] hover:text-white"
                          aria-label="Share on X"
                        >
                          <FaTwitter />
                        </a>

                        <a
                          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                            shareUrl
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine-button flex h-11 items-center justify-center rounded-full bg-[#F8F8F6] text-zinc-600 transition hover:bg-[#111918] hover:text-white"
                          aria-label="Share on LinkedIn"
                        >
                          <FaLinkedinIn />
                        </a>
                      </div>
                    </div>
                  </div>

                  {blog.tags.length > 0 && (
                    <div className="premium-border rounded-[1.7rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2">
                      <div className="rounded-[1.3rem] border border-white/80 bg-white p-5">
                        <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.22em] text-[#4F46E5]">
                          Tags
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {blog.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-2 rounded-full bg-[#F8F8F6] px-3 py-2 text-xs font-extrabold text-zinc-600"
                            >
                              <FaTag className="text-[#4F46E5]" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </aside>
              </motion.div>

              {/* Content after title */}
              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mx-auto mt-10 max-w-4xl border-y border-zinc-300/70 px-1 py-10 sm:px-2 sm:py-12 lg:px-0"
              >
                <ContentRenderer content={blog.content || blog.desc} />
              </motion.article>

              {relatedBlogs.length > 0 && (
                <section className="mt-16">
                  <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.24em] text-[#4F46E5]">
                        Related Blogs
                      </p>
                      <h2 className="text-3xl font-medium tracking-[-0.065em] text-black sm:text-4xl">
                        More from {blog.category}
                      </h2>
                    </div>

                    <Link
                      href="/blogs"
                      className="shine-button inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-zinc-700 shadow-[0_10px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:text-black"
                    >
                      View All
                      <FaArrowRight className="text-xs" />
                    </Link>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-3">
                    {relatedBlogs.map((item, index) => {
                      const RelatedIcon = item.icon || FaNewspaper;

                      return (
                        <motion.article
                          key={item.id || item.title}
                          variants={fadeUp}
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.06, duration: 0.5 }}
                          className="premium-border group rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 transition hover:-translate-y-1"
                        >
                          <div className="overflow-hidden rounded-[1.2rem] border border-white/80 bg-white">
                            <div className="relative h-52 overflow-hidden bg-[#E7E7E5]">
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center bg-[#EEF2FF]">
                                  <RelatedIcon className="text-5xl text-[#4F46E5]/70" />
                                </div>
                              )}

                              <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#4F46E5] shadow-[0_12px_26px_rgba(0,0,0,0.14)]">
                                <RelatedIcon />
                              </span>
                            </div>

                            <div className="p-5">
                              <p className="mb-3 flex items-center gap-2 text-xs font-bold text-zinc-500">
                                <FaCalendarAlt className="text-[#4F46E5]" />
                                {item.date}
                              </p>

                              <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-[-0.04em] text-black">
                                {item.title}
                              </h3>

                              <Link
                                href={`/blogs/${item.slug || item.id}`}
                                className="shine-button mt-5 inline-flex items-center gap-2 rounded-full bg-[#111918] px-4 py-2.5 text-xs font-extrabold text-white transition hover:-translate-y-0.5"
                              >
                                Read More
                                <FaArrowRight className="text-[10px]" />
                              </Link>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
