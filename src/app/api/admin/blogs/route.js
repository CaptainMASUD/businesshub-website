import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import Blog from "@/models/blog.model";
import { uploadBufferToCloudinary } from "@/utils/cloudinary";

function serializeBlog(blog) {
  return {
    id: String(blog._id),
    title: blog.title || "",
    desc: blog.desc || "",
    content: blog.content || "",
    category: blog.category || "Blog Posts",
    type: blog.type || "Blog Post",
    imageUrl: blog.imageUrl || "",
    imagePublicId: blog.imagePublicId || "",
    authorName: blog.authorName || "Business Hub BD",
    status: blog.status || "published",
    createdAt: blog.createdAt,
    updatedAt: blog.updatedAt,
  };
}

async function uploadImage(file) {
  if (!file || file.size === 0) return null;

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const result = await uploadBufferToCloudinary(buffer, {
    folder: "business-hub/blogs",
    resource_type: "image",
  });

  if (!result.success) {
    throw new Error("Cloudinary image upload failed.");
  }

  return result;
}

export async function GET(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const blogs = await Blog.find({})
    .sort({ createdAt: -1, _id: -1 })
    .lean();

  return NextResponse.json({
    success: true,
    blogs: blogs.map(serializeBlog),
  });
}

export async function POST(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  try {
    const formData = await req.formData();
    const title = String(formData.get("title") || "").trim();
    const desc = String(formData.get("desc") || "").trim();
    const content = String(formData.get("content") || "").trim();
    const category = String(formData.get("category") || "Blog Posts");
    const type = String(formData.get("type") || "Blog Post").trim();
    const authorName = String(formData.get("authorName") || "Business Hub BD").trim();
    const status = String(formData.get("status") || "published");
    const image = formData.get("image");

    if (!title || !desc || !image || image.size === 0) {
      return NextResponse.json(
        { success: false, message: "Title, description, and image are required." },
        { status: 400 }
      );
    }

    const uploaded = await uploadImage(image);
    const blog = await Blog.create({
      title,
      desc,
      content,
      category,
      type,
      authorName,
      status,
      imageUrl: uploaded.url,
      imagePublicId: uploaded.publicId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blog created.",
        blog: serializeBlog(blog),
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create blog.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
