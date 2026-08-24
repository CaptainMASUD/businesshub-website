"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCode,
  FaDatabase,
  FaLayerGroup,
  FaNewspaper,
  FaRobot,
  FaSearch,
  FaTag,
  FaUserCircle,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function getPostIcon(category = "") {
  const value = String(category).toLowerCase();

  if (value.includes("announcement")) return FaBullhorn;
  if (value.includes("product") || value.includes("update")) return FaCode;
  if (value.includes("erp") || value.includes("data")) return FaDatabase;
  if (value.includes("payroll") || value.includes("module")) return FaLayerGroup;

  return FaRobot;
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

function normalizePost(post = {}) {
  const category = post.category || post.type || "Blog Posts";
  const id = post._id || post.id || post.slug || "";

  return {
    id,
    title: post.title || "Untitled Blog",
    desc:
      post.desc ||
      post.excerpt ||
      post.summary ||
      post.shortDescription ||
      post.description ||
      "",
    category,
    type: post.type || category,
    date: formatPostDate(post.date || post.createdAt || post.updatedAt),
    image:
      post.image ||
      post.imageUrl ||
      post.thumbnail ||
      post.coverImage ||
      "",
    authorImage:
      post.authorImage ||
      post.author?.avatar ||
      post.author?.image ||
      post.author?.profileImage ||
      "",
    authorName: post.authorName || "Business Hub BD",
    icon: getPostIcon(category),
  };
}

export default function BlogsClient({ initialPosts = [] }) {
  const [activeTab, setActiveTab] = useState("All Posts");
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState(() =>
    initialPosts.map(normalizePost).filter((p) => p.id)
  );
  const [loading, setLoading] = useState(initialPosts.length === 0);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadPosts() {
      if (initialPosts.length > 0) {
        setLoading(false);
      }

      try {
        const response = await fetch("/api/blogs", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "Failed to load blogs.");
        }

        const blogs = Array.isArray(data?.blogs)
          ? data.blogs
          : Array.isArray(data)
            ? data
            : [];

        if (!ignore) {
          setPosts(blogs.map(normalizePost).filter((post) => post.id));
        }
      } catch (error) {
        if (!ignore && initialPosts.length === 0) {
          setPosts([]);
          setErrorMessage(error?.message || "Unable to load blogs.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      ignore = true;
    };
  }, [initialPosts.length]);

  const tabs = useMemo(() => {
    const categories = posts
      .map((post) => post.category)
      .filter(Boolean)
      .filter((category, index, array) => array.indexOf(category) === index);

    return ["All Posts", ...categories];
  }, [posts]);

  useEffect(() => {
    if (!tabs.includes(activeTab)) {
      setActiveTab("All Posts");
    }
  }, [activeTab, tabs]);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesTab = activeTab === "All Posts" || post.category === activeTab;

      const searchableText = [
        post.title,
        post.desc,
        post.category,
        post.type,
        post.authorName,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, posts, search]);

  const getTabCount = (tab) => {
    if (tab === "All Posts") return posts.length;

    return posts.filter((post) => post.category === tab).length;
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F0F0EF] text-[#111111]">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap");

        html {
          scroll-behavior: smooth;
        }

        .blog-font {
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

        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .hide-scrollbar::-webkit-scrollbar {
          display: none;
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
      `}</style>

      <section className="blog-font px-5 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#F8F8F6] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-600 shadow-[0_10px_28px_rgba(0,0,0,0.05)]">
              <FaNewspaper className="text-zinc-500" />
              Our Sayings
            </div>

            <h1 className="text-5xl font-medium leading-[1.02] tracking-[-0.075em] text-black sm:text-6xl lg:text-7xl">
              Fresh Takes & Updates
            </h1>

            <p className="mt-5 max-w-xl text-base font-medium leading-7 text-zinc-600">
              Software insights, product updates, and growth ideas from
              Business Hub BD.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.08, duration: 0.6 }}
              className="premium-border w-full rounded-[18px] border border-[#DEDEDC] bg-[#F6F6F4] p-1.5 lg:max-w-[760px]"
            >
              <div className="hide-scrollbar grid auto-cols-[minmax(148px,1fr)] grid-flow-col gap-1.5 overflow-x-auto rounded-[14px] border border-white/80 bg-[#F3F3F1] p-1 lg:flex lg:overflow-visible">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;
                  const count = getTabCount(tab);

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`h-11 min-w-[148px] shrink-0 rounded-[12px] px-4 text-[13px] font-bold leading-none transition lg:flex-1 ${
                        isActive
                          ? "bg-white text-black shadow-[0_8px_18px_rgba(0,0,0,0.07)]"
                          : "text-zinc-500 hover:bg-white/70 hover:text-black"
                      }`}
                    >
                      <span className="flex w-full items-center justify-center gap-2 whitespace-nowrap">
                        <span className="truncate">{tab}</span>
                        <span
                          className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] ${
                            isActive
                              ? "bg-[#F3F3F1] text-zinc-600"
                              : "bg-white text-zinc-500 shadow-[0_6px_14px_rgba(0,0,0,0.06)]"
                          }`}
                        >
                          {count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.12, duration: 0.6 }}
              className="premium-border flex w-full items-center gap-2 rounded-[18px] border border-[#DEDEDC] bg-[#F6F6F4] p-1.5 sm:max-w-[360px] lg:max-w-[340px]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-sm text-zinc-500 shadow-[0_8px_18px_rgba(0,0,0,0.055)]">
                <FaSearch />
              </div>

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search blogs..."
                className="h-10 w-full bg-transparent text-sm font-medium text-black outline-none placeholder:font-medium placeholder:text-zinc-400"
              />
            </motion.div>
          </div>

          <div className="my-12 border-t border-dashed border-zinc-300" />

          {loading ? (
            <div className="grid gap-7 lg:grid-cols-2">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="premium-border animate-pulse rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2"
                >
                  <div className="grid overflow-hidden rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] sm:grid-cols-[0.9fr_1.1fr]">
                    <div className="min-h-[260px] bg-[#E7E7E5]" />
                    <div className="min-h-[260px] p-6">
                      <div className="h-12 w-40 rounded-full bg-white" />
                      <div className="mt-7 h-6 w-4/5 rounded-full bg-white" />
                      <div className="mt-4 h-4 w-full rounded-full bg-white" />
                      <div className="mt-3 h-4 w-2/3 rounded-full bg-white" />
                      <div className="mt-10 h-10 w-32 rounded-full bg-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid gap-7 lg:grid-cols-2">
              {filteredPosts.map((post, index) => {
                const Icon = post.icon;
                const readHref = `/blogs/${post.id}`;

                return (
                  <motion.article
                    key={post.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06, duration: 0.5 }}
                    className="premium-border group rounded-[1.55rem] border border-[#DEDEDC] bg-[#F6F6F4] p-2 transition duration-300 hover:-translate-y-1"
                  >
                    <div className="grid gap-0 overflow-hidden rounded-[1.2rem] border border-white/80 bg-[#F3F3F1] sm:grid-cols-[0.9fr_1.1fr]">
                      <Link
                        href={readHref}
                        className="relative block min-h-[260px] overflow-hidden bg-[#E7E7E5]"
                        aria-label={`Read ${post.title}`}
                      >
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full min-h-[260px] w-full items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#FFFFFF_0%,#EEF2FF_48%,#E0E7FF_100%)]">
                            <Icon className="text-6xl text-[#4F46E5]/70" />
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent" />

                        <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4F46E5] shadow-[0_12px_26px_rgba(0,0,0,0.14)]">
                          <Icon />
                        </div>
                      </Link>

                      <div className="flex min-h-[260px] flex-col justify-between p-6">
                        <div>
                          <div className="mb-5 inline-flex items-center gap-3 rounded-full bg-white px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.06)]">
                            {post.authorImage ? (
                              <img
                                src={post.authorImage}
                                alt={post.authorName}
                                className="h-10 w-10 rounded-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                                <FaUserCircle />
                              </span>
                            )}

                            <div>
                              <p className="text-sm font-bold text-zinc-600">
                                {post.type}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                                <FaCalendarAlt className="text-[10px]" />
                                {post.date}
                              </p>
                            </div>
                          </div>

                          <Link href={readHref}>
                            <h2 className="text-xl font-extrabold leading-snug tracking-[-0.045em] text-black transition hover:text-[#4F46E5]">
                              {post.title}
                            </h2>
                          </Link>

                          {post.desc && (
                            <p className="mt-4 line-clamp-3 text-sm font-medium leading-7 text-zinc-600">
                              {post.desc}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 flex items-center justify-between gap-4">
                          <span className="inline-flex min-w-0 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-500 shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
                            <FaTag className="shrink-0 text-[#4F46E5]" />
                            <span className="truncate">{post.category}</span>
                          </span>

                          <Link
                            href={readHref}
                            className="shine-button flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white bg-white text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_12px_28px_rgba(0,0,0,0.1)] transition hover:bg-[#111918] hover:text-white"
                            aria-label={`Read ${post.title}`}
                          >
                            <FaArrowRight className="-rotate-45 text-sm transition group-hover:rotate-0" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="premium-border rounded-[1.5rem] border border-[#DEDEDC] bg-[#F6F6F4] p-10 text-center">
              <FaUserCircle className="mx-auto text-4xl text-zinc-400" />

              <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.04em] text-black">
                {errorMessage ? "Blogs could not be loaded" : "No blogs found"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm font-medium leading-6 text-zinc-500">
                {errorMessage ||
                  "There are no published blogs for this filter yet. Try another category or search keyword."}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
