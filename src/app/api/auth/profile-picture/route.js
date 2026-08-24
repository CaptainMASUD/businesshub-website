import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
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
  };
}

async function getImageResult(file) {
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

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export async function PATCH(req) {
  const auth = await requireAuth(req);

  if (!auth.ok) return auth.res;

  try {
    const formData = await req.formData();
    const image = formData.get("image");

    if (!image || image.size === 0) {
      return NextResponse.json(
        { success: false, message: "Profile image is required." },
        { status: 400 }
      );
    }

    if (image.size > MAX_IMAGE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Image size must be less than 5MB." },
        { status: 400 }
      );
    }

    if (!ALLOWED_IMAGE_TYPES.includes(image.type)) {
      return NextResponse.json(
        { success: false, message: "Only image files (JPEG, PNG, WebP, GIF, AVIF) are allowed." },
        { status: 400 }
      );
    }

    const existingUser = await User.findById(auth.user.id).select(
      "fullName username email role profileImageUrl +profileImagePublicId"
    );

    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    const uploaded = await getImageResult(image);

    if (existingUser.profileImagePublicId) {
      await deleteFromCloudinary(existingUser.profileImagePublicId);
    }

    existingUser.profileImageUrl = uploaded.url;
    existingUser.profileImagePublicId = uploaded.publicId;
    await existingUser.save();

    return NextResponse.json({
      success: true,
      message: "Profile picture updated.",
      user: cleanUser(existingUser),
    });
  } catch (error) {
    console.error("Profile picture update error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update profile picture.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  const auth = await requireAuth(req);

  if (!auth.ok) return auth.res;

  try {
    const user = await User.findById(auth.user.id).select(
      "fullName username email role profileImageUrl +profileImagePublicId"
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
      message: "Profile picture removed.",
      user: cleanUser(user),
    });
  } catch (error) {
    console.error("Profile picture delete error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to remove profile picture.",
      },
      { status: 500 }
    );
  }
}
