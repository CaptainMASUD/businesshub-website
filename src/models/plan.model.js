import mongoose from "mongoose";

const { Schema } = mongoose;

const planSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    price: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    yearlyPrice: {
      type: String,
      trim: true,
      default: "",
      maxlength: 40,
    },
    period: {
      type: String,
      trim: true,
      default: "/month",
      maxlength: 30,
    },
    yearlyPeriod: {
      type: String,
      trim: true,
      default: "/year",
      maxlength: 30,
    },
    desc: {
      type: String,
      required: true,
      trim: true,
      maxlength: 240,
    },
    button: {
      type: String,
      trim: true,
      default: "Get Started",
      maxlength: 40,
    },
    features: {
      type: [String],
      default: [],
    },
    popular: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ["active", "draft"],
      default: "active",
      index: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

planSchema.index({ sortOrder: 1, createdAt: -1 });

planSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString?.() || ret._id;
    delete ret._id;
    return ret;
  },
});

const Plan = mongoose.models.Plan || mongoose.model("Plan", planSchema);

export default Plan;
