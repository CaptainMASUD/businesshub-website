import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import User from "@/models/user.model";

function serializeUser(user) {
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

export async function PATCH(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) {
    return auth.res;
  }

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return invalidIdResponse();
  }

  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const username = String(body.username || "").trim().toLowerCase();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role = ["admin", "user"].includes(body.role) ? body.role : "user";

    if (!fullName || !username || !email) {
      return NextResponse.json(
        { success: false, message: "Full name, username, and email required." },
        { status: 400 }
      );
    }

    if (username.length < 3) {
      return NextResponse.json(
        { success: false, message: "Username must be at least 3 characters." },
        { status: 400 }
      );
    }

    if (password) {
      if (password.length < 8) {
        return NextResponse.json(
          { success: false, message: "Password must be at least 8 characters." },
          { status: 400 }
        );
      }

      if (password.length > 128) {
        return NextResponse.json(
          { success: false, message: "Password is too long (maximum 128 characters)." },
          { status: 400 }
        );
      }
    }

    const duplicateUser = await User.findOne({
      _id: { $ne: id },
      $or: [{ email }, { username }],
    }).lean();

    if (duplicateUser) {
      return NextResponse.json(
        { success: false, message: "Email or username already exists." },
        { status: 409 }
      );
    }

    const update = {
      fullName,
      username,
      email,
      role,
    };

    if (password) {
      update.password = await bcrypt.hash(password, 12);
    }

    const user = await User.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).select("fullName username email role profileImageUrl createdAt updatedAt");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User updated.",
      user: serializeUser(user),
    });
  } catch (error) {
    console.error("Admin update user error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update user.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) {
    return auth.res;
  }

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return invalidIdResponse();
  }

  if (auth.user?.id === id) {
    return NextResponse.json(
      { success: false, message: "You cannot delete your own admin account." },
      { status: 400 }
    );
  }

  try {
    const user = await User.findByIdAndDelete(id).select(
      "fullName username email role profileImageUrl createdAt updatedAt"
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User deleted.",
      user: serializeUser(user),
    });
  } catch (error) {
    console.error("Admin delete user error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete user.",
      },
      { status: 500 }
    );
  }
}
