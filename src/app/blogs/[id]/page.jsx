import mongoose from "mongoose";
import connectDB from "@/lib/dbConfig";
import Blog from "@/models/blog.model";
import BlogDetailClient from "@/Components/Blogs/BlogDetailClient";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://businesshubbd.com";

async function getBlogById(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  try {
    await connectDB();
    const blog = await Blog.findById(id).lean();
    return blog || null;
  } catch (error) {
    console.error("Error fetching blog by ID for SSR/Metadata:", error);
    return null;
  }
}

async function getRelatedBlogs(category, currentId) {
  try {
    await connectDB();
    const query = {
      status: "published",
      _id: { $ne: currentId },
    };

    if (category) {
      query.category = category;
    }

    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();

    return blogs;
  } catch (error) {
    console.error("Error fetching related blogs:", error);
    return [];
  }
}

function serializeBlog(blog) {
  if (!blog) return null;

  return {
    id: String(blog._id),
    title: blog.title || "",
    desc: blog.desc || "",
    content: blog.content || "",
    category: blog.category || "Blog Posts",
    type: blog.type || blog.category || "Blog Post",
    imageUrl: blog.imageUrl || "",
    authorName: blog.authorName || "Business Hub BD",
    status: blog.status || "published",
    tags: Array.isArray(blog.tags) ? blog.tags : [],
    createdAt: blog.createdAt ? new Date(blog.createdAt).toISOString() : "",
    updatedAt: blog.updatedAt ? new Date(blog.updatedAt).toISOString() : "",
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) {
    return {
      title: "Blog Not Found | Business Hub BD",
      description: "The requested blog article was not found on Business Hub BD.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${blog.title} | Business Hub BD`;
  const description =
    blog.desc ||
    blog.content?.slice(0, 160) ||
    "Read this insightful blog post on Business Hub BD.";
  const canonicalUrl = `${BASE_URL}/blogs/${id}`;
  const ogImage = blog.imageUrl || `${BASE_URL}/icon.png`;
  const publishedTime = blog.createdAt
    ? new Date(blog.createdAt).toISOString()
    : undefined;
  const modifiedTime = blog.updatedAt
    ? new Date(blog.updatedAt).toISOString()
    : undefined;

  return {
    title,
    description,
    keywords: [
      blog.category || "Technology",
      "Business Hub BD",
      ...(Array.isArray(blog.tags) ? blog.tags : []),
    ],
    authors: [{ name: blog.authorName || "Business Hub BD" }],
    creator: blog.authorName || "Business Hub BD",
    publisher: "Business Hub BD",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Business Hub BD",
      locale: "en_US",
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [blog.authorName || "Business Hub BD"],
      section: blog.category || "Technology",
      tags: Array.isArray(blog.tags) ? blog.tags : [blog.category],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@businesshubbd",
    },
  };
}

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);
  const related = blog ? await getRelatedBlogs(blog.category, blog._id) : [];

  const serializedBlog = serializeBlog(blog);
  const serializedRelated = related.map(serializeBlog).filter(Boolean);

  let jsonLdArticle = null;
  let jsonLdBreadcrumb = null;

  if (blog) {
    jsonLdArticle = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${BASE_URL}/blogs/${id}`,
      },
      headline: blog.title,
      description: blog.desc || blog.content?.slice(0, 160),
      image: blog.imageUrl ? [blog.imageUrl] : [`${BASE_URL}/icon.png`],
      datePublished: blog.createdAt
        ? new Date(blog.createdAt).toISOString()
        : undefined,
      dateModified: blog.updatedAt
        ? new Date(blog.updatedAt).toISOString()
        : blog.createdAt
          ? new Date(blog.createdAt).toISOString()
          : undefined,
      author: {
        "@type": "Organization",
        name: blog.authorName || "Business Hub BD",
        url: BASE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "Business Hub BD",
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/icon.png`,
        },
      },
      articleSection: blog.category || "General",
      keywords: Array.isArray(blog.tags) ? blog.tags.join(", ") : blog.category,
    };

    jsonLdBreadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: BASE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: `${BASE_URL}/blogs`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: blog.title,
          item: `${BASE_URL}/blogs/${id}`,
        },
      ],
    };
  }

  return (
    <>
      {jsonLdArticle && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
        />
      )}
      {jsonLdBreadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
        />
      )}
      <BlogDetailClient
        initialBlog={serializedBlog}
        initialRelatedBlogs={serializedRelated}
      />
    </>
  );
}
