import express from "express";
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  toggleTestimonialStatus,
  deleteTestimonial,
} from "../controllers/testimonialController.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

// Public read
router.get("/", getTestimonials);

// Protected admin write
router.post("/", requireAdminAuth, createTestimonial);
router.put("/:id", requireAdminAuth, updateTestimonial);
router.patch("/:id/status", requireAdminAuth, toggleTestimonialStatus);
router.delete("/:id", requireAdminAuth, deleteTestimonial);

export default router;
