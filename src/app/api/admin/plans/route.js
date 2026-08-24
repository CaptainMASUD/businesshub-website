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

export async function GET(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  const plans = await Plan.find({})
    .sort({ sortOrder: 1, createdAt: -1, _id: -1 })
    .lean();

  return NextResponse.json({
    success: true,
    plans: plans.map(serializePlan),
  });
}

export async function POST(req) {
  const auth = requireAdmin(await requireAuth(req));

  if (!auth.ok) return auth.res;

  try {
    const payload = getPayload(await req.json());
    const error = validatePlan(payload);

    if (error) {
      return NextResponse.json(
        { success: false, message: error },
        { status: 400 }
      );
    }

    const plan = await Plan.create(payload);

    return NextResponse.json(
      {
        success: true,
        message: "Plan created.",
        plan: serializePlan(plan),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin create plan error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create plan.",
      },
      { status: 500 }
    );
  }
}
