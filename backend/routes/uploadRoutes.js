import express from "express";
import multer from "multer";
import { upload, uploadImage } from "../controllers/uploadController.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

// Protected single-image upload
router.post(
  "/upload",
  requireAdminAuth,
  (req, res, next) => {
    upload.single("image")(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "File too large. Maximum size is 5MB.",
          });
        }
        if (err.code === "LIMIT_UNEXPECTED_FILE") {
          return res.status(400).json({
            success: false,
            message: "Unexpected field. Please use field name: 'image'",
          });
        }
        return res.status(400).json({
          success: false,
          message: err.message,
        });
      }
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || "Upload error",
        });
      }
      next();
    });
  },
  uploadImage
);

export default router;
