import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import Blog from "@/models/blog.model";
import {
  deleteFromCloudinary,
  uploadBufferToCloudinary,
} from "@/utils/cloudinary";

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

function invalidIdResponse() {
  return NextResponse.json(
    { success: false, message: "Invalid blog id." },
    { status: 400 }
  );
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

export async function PATCH(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found." },
        { status: 404 }
      );
    }

    const formData = await req.formData();
    const image = formData.get("image");
    const uploaded = await uploadImage(image);

    blog.title = String(formData.get("title") || "").trim();
    blog.desc = String(formData.get("desc") || "").trim();
    blog.content = String(formData.get("content") || "").trim();
    blog.category = String(formData.get("category") || "Blog Posts");
    blog.type = String(formData.get("type") || "Blog Post").trim();
    blog.authorName = String(formData.get("authorName") || "Business Hub BD").trim();
    blog.status = String(formData.get("status") || "published");

    if (!blog.title || !blog.desc) {
      return NextResponse.json(
        { success: false, message: "Title and description are required." },
        { status: 400 }
      );
    }

    if (uploaded) {
      await deleteFromCloudinary(blog.imagePublicId);
      blog.imageUrl = uploaded.url;
      blog.imagePublicId = uploaded.publicId;
    }

    await blog.save();

    return NextResponse.json({
      success: true,
      message: "Blog updated.",
      blog: serializeBlog(blog),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update blog.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found." },
        { status: 404 }
      );
    }

    await deleteFromCloudinary(blog.imagePublicId);

    return NextResponse.json({
      success: true,
      message: "Blog deleted.",
      blog: serializeBlog(blog),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete blog.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
