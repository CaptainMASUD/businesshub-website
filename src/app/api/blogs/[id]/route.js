import mongoose from "mongoose";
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
    createdAt: blog.createdAt,
    updatedAt: blog.updatedAt,
  };
}

export async function GET(_request, context) {
  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid blog id." },
      { status: 400 }
    );
  }

  await connectDB();

  const blog = await Blog.findOne({ _id: id, status: "published" }).lean();

  if (!blog) {
    return NextResponse.json(
      { success: false, message: "Blog not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    blog: serializeBlog(blog),
  });
}
