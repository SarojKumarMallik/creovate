import express from "express";
import Contact from "../models/Contact.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();
const isValidObjectId = (id = "") => /^[0-9a-fA-F]{24}$/.test(id);
const escapeRegex = (str = "") =>
  str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Rate limit only public POST submissions (do not throttle admin GET requests)
const contactSubmitHits = new Map();
const contactPostLimiter = (req, res, next) => {
  const key = req.ip || req.headers["x-forwarded-for"] || "unknown";
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const max = 10;
  const entry = contactSubmitHits.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  contactSubmitHits.set(key, entry);
  if (entry.count > max) {
    return res.status(429).json({
      success: false,
      message: "Too many submissions. Please try again later.",
    });
  }
  next();
};

// Public contact submission
router.post("/", contactPostLimiter, async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const message =
      typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are all required.",
      });
    }

    const inquiry = await Contact.create({ name, email, message });

    return res.status(201).json({
      success: true,
      message: "Thank you! Your message has been received. We will contact you shortly.",
      data: { id: inquiry._id },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    console.error("Contact submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to submit message. Please try again later.",
    });
  }
});

// Protected admin endpoints
router.get("/stats", requireAdminAuth, async (req, res) => {
  try {
    const [total, fresh, read, replied] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ status: "new" }),
      Contact.countDocuments({ status: "read" }),
      Contact.countDocuments({ status: "replied" }),
    ]);
    return res.status(200).json({
      success: true,
      data: { total, new: fresh, read, replied },
    });
  } catch (error) {
    console.error("Contact stats error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch enquiry statistics.",
    });
  }
});

router.get("/", requireAdminAuth, async (req, res) => {
  try {
    const pageNum = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const status = typeof req.query.status === "string" ? req.query.status.trim() : "all";
    const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (status && status !== "all") {
      filter.status = status;
    }
    if (search) {
      const safeSearch = escapeRegex(search);
      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
        { message: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Contact.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: items,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalItems: total,
        itemsPerPage: limitNum,
      },
    });
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries.",
    });
  }
});

router.patch("/:id", requireAdminAuth, async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID format.",
      });
    }
    const { status } = req.body;
    if (!["new", "read", "replied"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be one of: new, read, replied.",
      });
    }

    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry status updated.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating enquiry:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update enquiry.",
    });
  }
});

router.delete("/:id", requireAdminAuth, async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID format.",
      });
    }
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting enquiry:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete enquiry.",
    });
  }
});

export default router;
