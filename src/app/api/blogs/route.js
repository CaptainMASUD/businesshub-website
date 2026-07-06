import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConfig";
import Blog from "@/models/blog.model";

function serializeBlog(blog) {
  return {
    id: String(blog._id),
    title: blog.title || "",
    desc: blog.desc || "",
    content: blog.content || "",
    category: blog.category || "Blog Posts",
    type: blog.type || "Blog Post",
    image: blog.imageUrl || "",
    authorName: "Business Hub BD",
    date: blog.createdAt,
  };
}

export async function GET() {
  await connectDB();

  const blogs = await Blog.find({ status: "published" })
    .select("title desc content category type imageUrl authorName createdAt")
    .sort({ createdAt: -1, _id: -1 })
    .lean();

  return NextResponse.json({
    success: true,
    blogs: blogs.map(serializeBlog),
  });
}
