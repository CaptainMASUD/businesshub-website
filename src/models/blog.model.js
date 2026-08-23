import mongoose from "mongoose";

const { Schema } = mongoose;

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    desc: {
      type: String,
      required: true,
      trim: true,
      maxlength: 320,
    },
    content: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      enum: ["Announcements", "Blog Posts", "Product Updates"],
      default: "Blog Posts",
      index: true,
    },
    type: {
      type: String,
      default: "Blog Post",
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    imagePublicId: {
      type: String,
      trim: true,
      default: "",
    },
    authorName: {
      type: String,
      trim: true,
      default: "Business Hub BD",
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

blogSchema.index({ createdAt: -1, _id: -1 });

blogSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString?.() || ret._id;
    delete ret._id;
    return ret;
  },
});

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;
