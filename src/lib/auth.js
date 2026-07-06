import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConfig";
import User from "@/models/user.model";

const JWT_SECRET = process.env.JWT_SECRET;

function jsonError(message, status = 500) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status }
  );
}

function getTokenFromRequest(req) {
  const authHeader = req.headers.get("authorization") || "";

  if (authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  const cookieToken = req.cookies?.get?.("token")?.value;

  if (cookieToken) {
    return cookieToken;
  }

  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/);

  if (match?.[1]) {
    return decodeURIComponent(match[1]);
  }

  return null;
}

export async function requireAuth(req) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return {
        ok: false,
        res: jsonError("Authentication required.", 401),
      };
    }

    if (!JWT_SECRET) {
      return {
        ok: false,
        res: jsonError("Server misconfigured: JWT_SECRET missing.", 500),
      };
    }

    let payload;

    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch {
      return {
        ok: false,
        res: jsonError("Invalid or expired token.", 401),
      };
    }

    if (!payload?.sub) {
      return {
        ok: false,
        res: jsonError("Invalid token payload.", 401),
      };
    }

    await connectDB();

    const user = await User.findById(payload.sub)
      .select("fullName username email role profileImageUrl createdAt updatedAt")
      .lean();

    if (!user) {
      return {
        ok: false,
        res: jsonError("User not found or unauthorized.", 401),
      };
    }

    if (!["admin", "user"].includes(user.role)) {
      return {
        ok: false,
        res: jsonError("Invalid user role.", 403),
      };
    }

    return {
      ok: true,
      user: {
        id: String(user._id),
        fullName: user.fullName || "",
        username: user.username || "",
        email: user.email || "",
        role: user.role || "user",
        profileImageUrl: user.profileImageUrl || "",
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token,
      payload,
    };
  } catch (error) {
    return {
      ok: false,
      res: NextResponse.json(
        {
          success: false,
          message: "Auth check failed.",
          error: error?.message || String(error),
        },
        { status: 500 }
      ),
    };
  }
}

export function requireAdmin(authResult) {
  if (!authResult?.ok) return authResult;

  if (authResult.user?.role !== "admin") {
    return {
      ok: false,
      res: jsonError("Admin access required.", 403),
    };
  }

  return authResult;
}

export function requireUser(authResult) {
  if (!authResult?.ok) return authResult;

  if (!["admin", "user"].includes(authResult.user?.role)) {
    return {
      ok: false,
      res: jsonError("User access required.", 403),
    };
  }

  return authResult;
}

export function requireRole(authResult, roles = []) {
  if (!authResult?.ok) return authResult;

  const allowedRoles = Array.isArray(roles) ? roles : [roles];

  if (!allowedRoles.includes(authResult.user?.role)) {
    return {
      ok: false,
      res: jsonError("Forbidden.", 403),
    };
  }

  return authResult;
}
