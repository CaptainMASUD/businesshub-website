import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConfig";
import User from "@/models/user.model";

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_AGE = 60 * 60 * 24 * 7;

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

function issueToken(user) {
  return jwt.sign(
    {
      sub: String(user._id),
      role: user.role || "user",
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function setTokenCookie(response, token) {
  response.cookies.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TOKEN_AGE,
  });
}

export async function POST(req) {
  try {
    if (!JWT_SECRET) {
      return NextResponse.json(
        { success: false, message: "Server misconfigured." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const identifier = String(body.identifier || body.email || "")
      .trim()
      .toLowerCase();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, message: "Email or username and password required." },
        { status: 400 }
      );
    }

    if (password.length > 128) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials." },
        { status: 401 }
      );
    }

    await connectDB();

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    }).select("+password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials." },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials." },
        { status: 401 }
      );
    }

    const token = issueToken(user);
    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
      user: cleanUser(user),
    });

    setTokenCookie(response, token);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Login failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
