import express from "express";
import {
  getAllPageSeo,
  getPageSeoByPath,
  getPageSeoByKey,
  createPageSeo,
  updatePageSeo,
  deletePageSeo,
} from "../controllers/pageSeoController.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

// Public routes (specific routes before :pageKey)
router.get("/", getAllPageSeo);
router.get("/lookup", getPageSeoByPath);
router.get("/:pageKey", getPageSeoByKey);

// Protected admin routes
router.post("/", requireAdminAuth, createPageSeo);
router.put("/:id", requireAdminAuth, updatePageSeo);
router.delete("/:id", requireAdminAuth, deletePageSeo);

export default router;
