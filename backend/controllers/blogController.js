import Blog from "../models/Blog.js";
import slugify from "slugify";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_ROOT = path.resolve(__dirname, "..", "uploads");

const escapeRegex = (str = "") =>
  str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isValidObjectId = (id = "") => /^[0-9a-fA-F]{24}$/.test(id);

// Safely remove files only if strictly inside backend/uploads
const safeUnlinkUpload = (imagePath) => {
  if (!imagePath || typeof imagePath !== "string") return;
  if (/^https?:\/\//i.test(imagePath)) return;
  const relative = imagePath.replace(/^\/+/, "");
  const resolved = path.resolve(__dirname, "..", relative);
  if (!resolved.startsWith(UPLOADS_ROOT + path.sep)) return;
  if (fs.existsSync(resolved)) {
    fs.unlinkSync(resolved);
  }
};

const generateUniqueSlug = async (title) => {
  let slug = slugify(title, {
    lower: true,
    strict: true,
    remove: /[*+~.()'"!:@]/g,
  });

  if (!slug) {
    slug = "blog-" + Date.now();
  }

  let existingBlog = await Blog.findOne({ slug });
  let counter = 1;
  const baseSlug = slug;

  while (existingBlog) {
    slug = `${baseSlug}-${counter}`;
    existingBlog = await Blog.findOne({ slug });
    counter++;
  }

  return slug;
};

// @desc    Create a new blog
// @route   POST /api/blogs
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      content,
      metaTitle,
      metaKeywords,
      metaDescription,
      metaSchema,
      status,
    } = req.body;

    if (!title || !category || !content) {
      if (req.file) safeUnlinkUpload(`/uploads/${req.file.filename}`);
      return res.status(400).json({
        success: false,
        message: "Title, category, and content are required fields",
      });
    }

    const slug = await generateUniqueSlug(title);
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const blog = await Blog.create({
      title: title.trim(),
      slug,
      category: category.trim(),
      content,
      metaTitle: metaTitle ? metaTitle.trim().slice(0, 60) : title.trim().slice(0, 60),
      metaKeywords: metaKeywords ? metaKeywords.trim() : "",
      metaDescription: metaDescription
        ? metaDescription.trim().slice(0, 160)
        : content.replace(/<[^>]*>/g, "").substring(0, 160),
      metaSchema: typeof metaSchema === "string" ? metaSchema.trim() : "",
      status: status === "published" ? "published" : "draft",
      image: imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    if (req.file) safeUnlinkUpload(`/uploads/${req.file.filename}`);
    console.error("Error creating blog:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A blog with this slug already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create blog",
    });
  }
};

// @desc    Get all blogs with pagination, search, status, and category filters
// @route   GET /api/blogs
export const getAllBlogs = async (req, res) => {
  try {
    const pageNum = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const status = typeof req.query.status === "string" ? req.query.status.trim() : "all";
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (status && status !== "all") {
      filter.status = status;
    }
    if (category && category !== "all") {
      filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
    }
    if (search) {
      const safeSearch = escapeRegex(search);
      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { category: { $regex: safeSearch, $options: "i" } },
        { content: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: blogs,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalItems: total,
        itemsPerPage: limitNum,
      },
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
    });
  }
};

// @desc    Get single blog by ID (atomic view increment)
// @route   GET /api/blogs/:id
export const getBlogById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blog",
    });
  }
};

// @desc    Get blog by slug (atomic view increment)
// @route   GET /api/blogs/slug/:slug
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blog",
    });
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
export const updateBlog = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      if (req.file) safeUnlinkUpload(`/uploads/${req.file.filename}`);
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    const {
      title,
      category,
      content,
      metaTitle,
      metaKeywords,
      metaDescription,
      metaSchema,
      status,
    } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      if (req.file) safeUnlinkUpload(`/uploads/${req.file.filename}`);
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    const updateData = {
      title: title ? title.trim() : blog.title,
      category: category ? category.trim() : blog.category,
      content: content || blog.content,
      metaTitle: metaTitle ? metaTitle.trim().slice(0, 60) : blog.metaTitle,
      metaKeywords: metaKeywords !== undefined ? metaKeywords.trim() : blog.metaKeywords,
      metaDescription: metaDescription
        ? metaDescription.trim().slice(0, 160)
        : blog.metaDescription,
      metaSchema:
        metaSchema !== undefined && typeof metaSchema === "string"
          ? metaSchema.trim()
          : blog.metaSchema || "",
      status: status === "published" || status === "draft" ? status : blog.status,
    };

    if (title && title.trim() !== blog.title) {
      updateData.slug = await generateUniqueSlug(title.trim());
    }

    if (req.file) {
      safeUnlinkUpload(blog.image);
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (error) {
    if (req.file) safeUnlinkUpload(`/uploads/${req.file.filename}`);
    console.error("Error updating blog:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A blog with this slug already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update blog",
    });
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
export const deleteBlog = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID format",
      });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    safeUnlinkUpload(blog.image);
    await Blog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete blog",
    });
  }
};

// @desc    Get blog statistics
// @route   GET /api/blogs/stats
export const getStats = async (req, res) => {
  try {
    const [total, published, drafts] = await Promise.all([
      Blog.countDocuments(),
      Blog.countDocuments({ status: "published" }),
      Blog.countDocuments({ status: "draft" }),
    ]);

    res.status(200).json({
      success: true,
      data: { total, published, drafts },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch statistics",
    });
  }
};
