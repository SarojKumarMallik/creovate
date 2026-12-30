import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogBySlug,
  getBlogSharePreview,
  updateBlog,
  deleteBlog,
  getStats,
} from "../controllers/blogController.js";
import upload from "../middleware/upload.js";
import processImage from "../middleware/imageProcessor.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

// Public read routes
router.get("/share/:slug", getBlogSharePreview);
router.get("/slug/:slug", getBlogBySlug);
router.get("/", getAllBlogs);

// Protected admin routes
router.get("/stats", requireAdminAuth, getStats);
router.get("/:id", requireAdminAuth, getBlogById);
router.post("/", requireAdminAuth, upload.single("image"), processImage, createBlog);
router.put("/:id", requireAdminAuth, upload.single("image"), processImage, updateBlog);
router.delete("/:id", requireAdminAuth, deleteBlog);

export default router;
