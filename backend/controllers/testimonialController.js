import Testimonial from "../models/Testimonial.js";

const isValidObjectId = (id = "") => /^[0-9a-fA-F]{24}$/.test(id);
const escapeRegex = (str = "") =>
  str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// @desc    Get all testimonials
// @route   GET /api/testimonials
// @access  Public
export const getTestimonials = async (req, res) => {
  try {
    const status =
      typeof req.query.status === "string" ? req.query.status.trim() : "all";
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const filter = {};
    if (status && status !== "all") {
      filter.status = status;
    }
    if (search) {
      const safe = escapeRegex(search);
      filter.$or = [
        { name: { $regex: safe, $options: "i" } },
        { company: { $regex: safe, $options: "i" } },
        { message: { $regex: safe, $options: "i" } },
      ];
    }

    const items = await Testimonial.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials.",
    });
  }
};

// @desc    Create testimonial
// @route   POST /api/testimonials
// @access  Protected (Admin)
export const createTestimonial = async (req, res) => {
  try {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const message =
      typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!name || !message) {
      return res.status(400).json({
        success: false,
        message: "Client name and testimonial message are required.",
      });
    }

    const ratingNum = Math.min(5, Math.max(1, Number(req.body.rating) || 5));

    const item = await Testimonial.create({
      name,
      role: typeof req.body.role === "string" ? req.body.role.trim() : "",
      company:
        typeof req.body.company === "string" ? req.body.company.trim() : "",
      message,
      rating: ratingNum,
      status: req.body.status === "inactive" ? "inactive" : "active",
    });

    return res.status(201).json({
      success: true,
      message: "Testimonial added successfully.",
      data: item,
    });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to create testimonial.",
    });
  }
};

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
// @access  Protected (Admin)
export const updateTestimonial = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID.",
      });
    }

    const ratingNum = Math.min(5, Math.max(1, Number(req.body.rating) || 5));

    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      {
        name: typeof req.body.name === "string" ? req.body.name.trim() : "",
        role: typeof req.body.role === "string" ? req.body.role.trim() : "",
        company:
          typeof req.body.company === "string" ? req.body.company.trim() : "",
        message:
          typeof req.body.message === "string" ? req.body.message.trim() : "",
        rating: ratingNum,
        status: req.body.status === "inactive" ? "inactive" : "active",
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Testimonial updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating testimonial:", error);
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(", "),
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to update testimonial.",
    });
  }
};

// @desc    Toggle testimonial active/inactive status
// @route   PATCH /api/testimonials/:id/status
// @access  Protected (Admin)
export const toggleTestimonialStatus = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID.",
      });
    }

    const nextStatus =
      req.body.status === "inactive" ? "inactive" : "active";

    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { status: nextStatus },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        nextStatus === "active"
          ? "Testimonial is now active on the website."
          : "Testimonial is now inactive (hidden from website).",
      data: updated,
    });
  } catch (error) {
    console.error("Error toggling testimonial status:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update testimonial status.",
    });
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Protected (Admin)
export const deleteTestimonial = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID.",
      });
    }

    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete testimonial.",
    });
  }
};
