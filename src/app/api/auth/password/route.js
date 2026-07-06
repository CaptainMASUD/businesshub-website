import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import User from "@/models/user.model";

export async function PATCH(req) {
  const auth = await requireAuth(req);

  if (!auth.ok) return auth.res;

  try {
    const body = await req.json();
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, message: "Current and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const user = await User.findById(auth.user.id).select("+password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Current password is incorrect." },
        { status: 400 }
      );
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password updated.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update password.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
