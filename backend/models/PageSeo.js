import mongoose from "mongoose";

const pageSeoSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: [true, "Page key is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    pageName: {
      type: String,
      required: [true, "Page name is required"],
      trim: true,
      maxlength: [100, "Page name cannot exceed 100 characters"],
    },
    path: {
      type: String,
      required: [true, "Route path is required"],
      unique: true,
      trim: true,
    },
    metaTitle: {
      type: String,
      trim: true,
      default: "",
      maxlength: [120, "Meta title cannot exceed 120 characters"],
    },
    metaDescription: {
      type: String,
      trim: true,
      default: "",
      maxlength: [300, "Meta description cannot exceed 300 characters"],
    },
    metaKeywords: {
      type: String,
      trim: true,
      default: "",
    },
    canonicalUrl: {
      type: String,
      trim: true,
      default: "",
    },
    ogTitle: {
      type: String,
      trim: true,
      default: "",
    },
    ogDescription: {
      type: String,
      trim: true,
      default: "",
    },
    ogImage: {
      type: String,
      trim: true,
      default: "",
    },
    robots: {
      type: String,
      trim: true,
      default: "index, follow",
    },
    schemaJson: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

pageSeoSchema.index({ path: 1 });

const PageSeo = mongoose.model("PageSeo", pageSeoSchema);
export default PageSeo;
