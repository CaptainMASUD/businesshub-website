import bcrypt from "bcryptjs";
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

export async function GET(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) {
    return auth.res;
  }

  const users = await User.find({})
    .select("fullName username email role profileImageUrl createdAt updatedAt")
    .sort({ createdAt: -1, _id: -1 })
    .lean();

  const totalUsers = users.length;
  const adminUsers = users.filter((user) => user.role === "admin").length;
  const regularUsers = users.filter((user) => user.role === "user").length;
  const thisMonth = new Date();
  thisMonth.setDate(1);
  thisMonth.setHours(0, 0, 0, 0);

  const newThisMonth = users.filter(
    (user) => new Date(user.createdAt) >= thisMonth
  ).length;

  return NextResponse.json({
    success: true,
    stats: {
      totalUsers,
      adminUsers,
      regularUsers,
      newThisMonth,
    },
    users: users.map(serializeUser),
  });
}

export async function POST(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) {
    return auth.res;
  }

  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const username = String(body.username || "").trim().toLowerCase();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role = ["admin", "user"].includes(body.role) ? body.role : "user";

    if (!fullName || !username || !email || !password) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    if (username.length < 3) {
      return NextResponse.json(
        { success: false, message: "Username must be at least 3 characters." },
        { status: 400 }
      );
    }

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

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    }).lean();

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "Email or username already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword,
      role,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created.",
        user: serializeUser(user),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin create user error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create user.",
      },
      { status: 500 }
    );
  }
}
