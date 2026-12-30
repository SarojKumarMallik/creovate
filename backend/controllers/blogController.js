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

const parseTags = (raw) => {
  if (!raw) return [];
  let list = [];
  if (Array.isArray(raw)) {
    list = raw;
  } else if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      list = Array.isArray(parsed) ? parsed : trimmed.split(",");
    } catch {
      list = trimmed.split(",");
    }
  }
  const seen = new Set();
  const result = [];
  for (const item of list) {
    const clean = String(item || "").trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(clean);
    }
  }
  return result;
};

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
      tags,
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
      tags: parseTags(tags),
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
      tags,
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
      tags: tags !== undefined ? parseTags(tags) : blog.tags || [],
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

// @desc    Serve server-rendered Open Graph / Twitter preview HTML for social crawlers (WhatsApp, Facebook, LinkedIn, X)
// @route   GET /api/blogs/share/:slug
// @access  Public
export const getBlogSharePreview = async (req, res) => {
  const escapeHtml = (value = "") =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const stripHtml = (html = "") =>
    String(html)
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const SITE_URL = (process.env.SITE_URL || "https://creovatetechnologies.in").replace(/\/+$/, "");
  const API_BASE = (process.env.BASE_URL || "https://api.creovatetechnologies.in").replace(/\/+$/, "");
  const DEFAULT_IMAGE = `${SITE_URL}/assets/images/creovate_new.png`;
  const slug = String(req.params.slug || "").trim().toLowerCase();
  const pageUrl = `${SITE_URL}/blog/${encodeURIComponent(slug)}`;

  try {
    const blog = await Blog.findOne({ slug, status: "published" });

    if (!blog) {
      return res.redirect(302, pageUrl);
    }

    const title = (blog.metaTitle || blog.title || "Creovate Technologies Blog").trim();
    const rawDesc =
      blog.metaDescription ||
      stripHtml(blog.content || "").slice(0, 155) ||
      "Read this article from Creovate Technologies.";
    const description = rawDesc.trim();

    let imageUrl = DEFAULT_IMAGE;
    if (blog.image) {
      if (/^https?:\/\//i.test(blog.image)) {
        imageUrl = blog.image;
      } else {
        const cleanPath = blog.image.startsWith("/") ? blog.image : `/${blog.image}`;
        imageUrl = `${API_BASE}${cleanPath}`;
      }
    }

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${escapeHtml(pageUrl)}" />

    <!-- Open Graph (WhatsApp, Facebook, LinkedIn) -->
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Creovate Technologies" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(pageUrl)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(blog.title || title)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(blog.title || title)}" />

    <meta http-equiv="refresh" content="0;url=${escapeHtml(pageUrl)}" />
  </head>
  <body>
    <p>Redirecting to <a href="${escapeHtml(pageUrl)}">${escapeHtml(title)}</a>...</p>
  </body>
</html>`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=300");
    return res.status(200).send(html);
  } catch (error) {
    console.error("Error generating blog share preview:", error);
    return res.redirect(302, pageUrl);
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
