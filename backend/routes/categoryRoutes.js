import express from "express";
import {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryStats,
} from "../controllers/categoryController.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

// Public read routes
router.get("/", getCategories);

// Protected admin routes
router.get("/stats", requireAdminAuth, getCategoryStats);
router.get("/:id", requireAdminAuth, getCategoryById);
router.post("/", requireAdminAuth, createCategory);
router.put("/:id", requireAdminAuth, updateCategory);
router.delete("/:id", requireAdminAuth, deleteCategory);

export default router;
