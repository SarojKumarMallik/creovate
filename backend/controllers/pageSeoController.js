import PageSeo from "../models/PageSeo.js";

const isValidObjectId = (id = "") => /^[0-9a-fA-F]{24}$/.test(id);

const normalizePath = (value = "") => {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, "") : "/";
};

const validateSchemaJson = (raw) => {
  if (!raw || !raw.trim()) return { valid: true, value: "" };
  try {
    JSON.parse(raw);
    return { valid: true, value: raw.trim() };
  } catch {
    return { valid: false, error: "Schema Markup must be valid JSON-LD." };
  }
};

// @desc    Get all Page SEO records
// @route   GET /api/seo
// @access  Public
export const getAllPageSeo = async (req, res) => {
  try {
    const items = await PageSeo.find().sort({ path: 1 });
    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error("Error fetching page SEO records:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page SEO records.",
    });
  }
};

// @desc    Lookup single Page SEO record by route path
// @route   GET /api/seo/lookup?path=/about
// @access  Public
export const getPageSeoByPath = async (req, res) => {
  try {
    const pathParam = normalizePath(
      typeof req.query.path === "string" ? req.query.path : ""
    );
    if (!pathParam) {
      return res.status(400).json({
        success: false,
        message: "Query parameter 'path' is required.",
      });
    }

    const record = await PageSeo.findOne({ path: pathParam });
    if (!record) {
      return res.status(200).json({
        success: true,
        data: null,
        message: "No SEO override found for this path.",
      });
    }

    return res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    console.error("Error looking up page SEO:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page SEO.",
    });
  }
};

// @desc    Get single Page SEO record by pageKey
// @route   GET /api/seo/:pageKey
// @access  Public
export const getPageSeoByKey = async (req, res) => {
  try {
    const key = req.params.pageKey.trim().toLowerCase();
    const record = await PageSeo.findOne({ pageKey: key });
    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Page SEO record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    console.error("Error fetching page SEO by key:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page SEO.",
    });
  }
};

// @desc    Create or upsert Page SEO record
// @route   POST /api/seo
// @access  Protected (Admin)
export const createPageSeo = async (req, res) => {
  try {
    const pageKey = (req.body.pageKey || "").trim().toLowerCase();
    const pageName = (req.body.pageName || "").trim();
    const routePath = normalizePath(req.body.path || "");

    if (!pageKey || !pageName || !routePath) {
      return res.status(400).json({
        success: false,
        message: "Page key, page name, and route path are required.",
      });
    }

    const schemaCheck = validateSchemaJson(req.body.schemaJson || "");
    if (!schemaCheck.valid) {
      return res.status(400).json({
        success: false,
        message: schemaCheck.error,
      });
    }

    const payload = {
      pageKey,
      pageName,
      path: routePath,
      metaTitle: (req.body.metaTitle || "").trim(),
      metaDescription: (req.body.metaDescription || "").trim(),
      metaKeywords: (req.body.metaKeywords || "").trim(),
      canonicalUrl: (req.body.canonicalUrl || "").trim(),
      ogTitle: (req.body.ogTitle || "").trim(),
      ogDescription: (req.body.ogDescription || "").trim(),
      ogImage: (req.body.ogImage || "").trim(),
      robots: (req.body.robots || "index, follow").trim(),
      schemaJson: schemaCheck.value,
    };

    const record = await PageSeo.findOneAndUpdate(
      { $or: [{ pageKey }, { path: routePath }] },
      payload,
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    return res.status(201).json({
      success: true,
      message: "Page SEO saved successfully.",
      data: record,
    });
  } catch (error) {
    console.error("Error saving page SEO:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "A page SEO entry with this key or path already exists.",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to save page SEO.",
    });
  }
};

// @desc    Update Page SEO record
// @route   PUT /api/seo/:id
// @access  Protected (Admin)
export const updatePageSeo = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid SEO record ID.",
      });
    }

    const schemaCheck = validateSchemaJson(req.body.schemaJson || "");
    if (!schemaCheck.valid) {
      return res.status(400).json({
        success: false,
        message: schemaCheck.error,
      });
    }

    const update = {
      pageName: (req.body.pageName || "").trim(),
      pageKey: (req.body.pageKey || "").trim().toLowerCase(),
      path: normalizePath(req.body.path || ""),
      metaTitle: (req.body.metaTitle || "").trim(),
      metaDescription: (req.body.metaDescription || "").trim(),
      metaKeywords: (req.body.metaKeywords || "").trim(),
      canonicalUrl: (req.body.canonicalUrl || "").trim(),
      ogTitle: (req.body.ogTitle || "").trim(),
      ogDescription: (req.body.ogDescription || "").trim(),
      ogImage: (req.body.ogImage || "").trim(),
      robots: (req.body.robots || "index, follow").trim(),
      schemaJson: schemaCheck.value,
    };

    const updated = await PageSeo.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Page SEO record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Page SEO updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating page SEO:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to update page SEO.",
    });
  }
};

// @desc    Delete Page SEO record
// @route   DELETE /api/seo/:id
// @access  Protected (Admin)
export const deletePageSeo = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid SEO record ID.",
      });
    }

    const deleted = await PageSeo.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Page SEO record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Page SEO record deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting page SEO:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete page SEO.",
    });
  }
};
