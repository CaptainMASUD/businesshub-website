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
    const fullName = String(body.fullName || "").trim();
    const username = String(body.username || "").trim().toLowerCase();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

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

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    await connectDB();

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
    });

    const token = issueToken(user);
    const response = NextResponse.json(
      {
        success: true,
        message: "Registration successful.",
        token,
        user: cleanUser(user),
      },
      { status: 201 }
    );

    setTokenCookie(response, token);
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Registration failed.",
        error: error?.message || String(error),
      },
      { status: 500 }
    );
  }
}
