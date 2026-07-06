import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConfig";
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
  };
}

export async function GET() {
  await connectDB();

  const plans = await Plan.find({ status: "active" })
    .sort({ sortOrder: 1, createdAt: -1, _id: -1 })
    .lean();

  return NextResponse.json({
    success: true,
    plans: plans.map(serializePlan),
  });
}
