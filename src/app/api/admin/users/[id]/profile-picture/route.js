import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import User from "@/models/user.model";
import {
  deleteFromCloudinary,
  uploadBufferToCloudinary,
} from "@/utils/cloudinary";

function cleanUser(user) {
  return {
    id: String(user._id),
    fullName: user.fullName || "",
    username: user.username || "",
    email: user.email || "",
    role: user.role || "user",
    profileImageUrl: user.profileImageUrl || "",
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function invalidIdResponse() {
  return NextResponse.json(
    { success: false, message: "Invalid user id." },
    { status: 400 }
  );
}

async function uploadImage(file) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const result = await uploadBufferToCloudinary(buffer, {
    folder: "business-hub/users",
    resource_type: "image",
  });

  if (!result.success) {
    throw new Error("Cloudinary profile image upload failed.");
  }

  return result;
}

export async function PATCH(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const formData = await req.formData();
    const image = formData.get("image");

    if (!image || image.size === 0) {
      return NextResponse.json(
        { success: false, message: "Profile image is required." },
        { status: 400 }
      );
    }

    if (!image.type?.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Only image files are allowed." },
        { status: 400 }
      );
    }

    const user = await User.findById(id).select(
      "fullName username email role profileImageUrl createdAt updatedAt +profileImagePublicId"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    const uploaded = await uploadImage(image);

    if (user.profileImagePublicId) {
      await deleteFromCloudinary(user.profileImagePublicId);
    }

    user.profileImageUrl = uploaded.url;
    user.profileImagePublicId = uploaded.publicId;
    await user.save();

    return NextResponse.json({
      success: true,
      message: "User profile picture updated.",
      user: cleanUser(user),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update user profile picture.",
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
    const user = await User.findById(id).select(
      "fullName username email role profileImageUrl createdAt updatedAt +profileImagePublicId"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    if (user.profileImagePublicId) {
      await deleteFromCloudinary(user.profileImagePublicId);
    }

    user.profileImageUrl = "";
    user.profileImagePublicId = "";
    await user.save();

    return NextResponse.json({
      success: true,
      message: "User profile picture removed.",
      user: cleanUser(user),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to remove user profile picture.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
