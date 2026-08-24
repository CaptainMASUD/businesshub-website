import connectDB from "@/lib/dbConfig";
import Blog from "@/models/blog.model";
import BlogsClient from "@/Components/Blogs/BlogsClient";

export const metadata = {
  title: "Blog & Insights | Business Hub BD",
  description:
    "Explore the latest software development insights, tech announcements, enterprise ERP solutions, product updates, and business growth strategies from Business Hub BD.",
  keywords: [
    "Business Hub BD Blogs",
    "Tech News Bangladesh",
    "ERP Software Updates",
    "Business Growth Strategies",
    "Web Application Development",
    "Digital Business Tips",
  ],
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blog & Insights | Business Hub BD",
    description:
      "Explore the latest software development insights, tech announcements, and business growth strategies from Business Hub BD.",
    url: "https://businesshubbd.com/blogs",
    type: "website",
    siteName: "Business Hub BD",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Business Hub BD Blogs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Insights | Business Hub BD",
    description:
      "Explore the latest software development insights, product updates, and growth ideas from Business Hub BD.",
    images: ["/icon.png"],
  },
};

function serializeBlog(blog) {
  return {
    id: String(blog._id),
    title: blog.title || "",
    desc: blog.desc || "",
    category: blog.category || "Blog Posts",
    type: blog.type || blog.category || "Blog Post",
    date: blog.createdAt ? new Date(blog.createdAt).toISOString() : "",
    image: blog.imageUrl || "",
    authorName: blog.authorName || "Business Hub BD",
    status: blog.status || "published",
    createdAt: blog.createdAt ? new Date(blog.createdAt).toISOString() : "",
    updatedAt: blog.updatedAt ? new Date(blog.updatedAt).toISOString() : "",
  };
}

export default async function BlogsPage() {
  let initialPosts = [];

  try {
    await connectDB();
    const blogs = await Blog.find({ status: "published" })
      .sort({ createdAt: -1, _id: -1 })
      .lean();

    initialPosts = blogs.map(serializeBlog);
  } catch (error) {
    console.error("Error loading server blogs for SEO:", error);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Business Hub BD Blog & Insights",
    description:
      "Software insights, product updates, and business growth ideas from Business Hub BD.",
    url: "https://businesshubbd.com/blogs",
    publisher: {
      "@type": "Organization",
      name: "Business Hub BD",
      url: "https://businesshubbd.com",
      logo: {
        "@type": "ImageObject",
        url: "https://businesshubbd.com/icon.png",
      },
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: initialPosts.slice(0, 10).map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://businesshubbd.com/blogs/${post.id}`,
        name: post.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogsClient initialPosts={initialPosts} />
    </>
  );
}
