import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import Plan from "@/models/plan.model";

function serializePlan(plan) {
  return {
    id: String(plan._id),
    name: plan.name || "",
    price: plan.price || "",
    yearlyPrice: plan.yearlyPrice || "",
    period: plan.period || "",
    yearlyPeriod: plan.yearlyPeriod || "/year",
    desc: plan.desc || "",
    button: plan.button || "Get Started",
    features: plan.features || [],
    popular: Boolean(plan.popular),
    status: plan.status || "active",
    sortOrder: plan.sortOrder || 0,
    createdAt: plan.createdAt,
    updatedAt: plan.updatedAt,
  };
}

function normalizeFeatures(features) {
  if (Array.isArray(features)) {
    return features.map((feature) => String(feature).trim()).filter(Boolean);
  }

  return String(features || "")
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean);
}

function getPayload(body) {
  return {
    name: String(body.name || "").trim(),
    price: String(body.price || "").trim(),
    yearlyPrice: String(body.yearlyPrice || "").trim(),
    period: String(body.period || "").trim(),
    yearlyPeriod: String(body.yearlyPeriod || "/year").trim(),
    desc: String(body.desc || "").trim(),
    button: String(body.button || "Get Started").trim(),
    features: normalizeFeatures(body.features),
    popular: Boolean(body.popular),
    status: ["active", "draft"].includes(body.status) ? body.status : "active",
    sortOrder: Number(body.sortOrder || 0),
  };
}

function validatePlan(payload) {
  if (!payload.name || !payload.price || !payload.desc) {
    return "Name, price, and description are required.";
  }

  if (!payload.features.length) {
    return "At least one feature is required.";
  }

  return "";
}

function invalidIdResponse() {
  return NextResponse.json(
    { success: false, message: "Invalid plan id." },
    { status: 400 }
  );
}

export async function PATCH(req, context) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const { id } = await context.params;

  if (!mongoose.Types.ObjectId.isValid(id)) return invalidIdResponse();

  try {
    const payload = getPayload(await req.json());
    const error = validatePlan(payload);

    if (error) {
      return NextResponse.json(
        { success: false, message: error },
        { status: 400 }
      );
    }

    const plan = await Plan.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!plan) {
      return NextResponse.json(
        { success: false, message: "Plan not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Plan updated.",
      plan: serializePlan(plan),
    });
  } catch (error) {
    console.error("Admin update plan error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update plan.",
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
    const plan = await Plan.findByIdAndDelete(id);

    if (!plan) {
      return NextResponse.json(
        { success: false, message: "Plan not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Plan deleted.",
      plan: serializePlan(plan),
    });
  } catch (error) {
    console.error("Admin delete plan error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete plan.",
      },
      { status: 500 }
    );
  }
}
