import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a blog title"],
    trim: true,
    maxlength: [200, "Title cannot be more than 200 characters"],
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  category: {
    type: String,
    required: [true, "Please select a category"],
    trim: true,
  },
  content: {
    type: String,
    required: [true, "Please provide blog content"],
  },
  metaTitle: {
    type: String,
    trim: true,
    maxlength: [60, "Meta title cannot exceed 60 characters"],
  },
  metaKeywords: {
    type: String,
    trim: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  metaDescription: {
    type: String,
    trim: true,
    maxlength: [160, "Meta description cannot exceed 160 characters"],
  },
  metaSchema: {
    type: String,
    trim: true,
    default: "",
  },
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "draft",
  },
  image: {
    type: String,
    default: "",
  },
  imagePublicId: {
    type: String,
    default: "",
  },
  views: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for common listing, sorting, and category filters
blogSchema.index({ status: 1, createdAt: -1 });
blogSchema.index({ category: 1, status: 1 });

// Update timestamp on save
blogSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Update timestamp on findOneAndUpdate
blogSchema.pre("findOneAndUpdate", function (next) {
  this.set({ updatedAt: Date.now() });
  next();
});

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
