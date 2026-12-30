import crypto from "crypto";
import express from "express";
import {
  ACCESS_COOKIE_NAME,
  REFRESH_COOKIE_NAME,
  getCookieOptions,
  parseCookies,
  parseDurationToSeconds,
  signJwt,
  verifyJwt,
} from "../utils/auth.js";
import { requireAdminAuth } from "../middleware/auth.js";

const router = express.Router();

const safePasswordEquals = (input = "", expected = "") => {
  if (!input || !expected) return false;
  const a = crypto.createHash("sha256").update(String(input)).digest();
  const b = crypto.createHash("sha256").update(String(expected)).digest();
  return crypto.timingSafeEqual(a, b);
};

const getAuthConfig = () => ({
  adminEmail: (process.env.ADMIN_EMAIL || "").trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || "",
  jwtSecret: process.env.JWT_SECRET || "",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || "",
  accessTtl: parseDurationToSeconds(process.env.JWT_EXPIRES_IN, 15 * 60),
  refreshTtl: parseDurationToSeconds(
    process.env.JWT_REFRESH_EXPIRES_IN,
    7 * 24 * 60 * 60
  ),
});

// @route   POST /api/admin/auth/login
// @access  Public (rate-limited in server.js)
router.post("/login", (req, res) => {
  const email =
    typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password =
    typeof req.body.password === "string" ? req.body.password : "";

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const config = getAuthConfig();
  if (!config.adminEmail || !config.adminPassword || !config.jwtSecret) {
    console.error(
      "Admin login unavailable: ADMIN_EMAIL, ADMIN_PASSWORD, or JWT_SECRET missing."
    );
    return res.status(503).json({
      success: false,
      message: "Admin authentication is not configured. Contact server administrator.",
    });
  }

  // Constant-time checks; generic error message prevents account enumeration
  const emailMatches = email === config.adminEmail;
  const passwordMatches = safePasswordEquals(password, config.adminPassword);

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  const payload = { email: config.adminEmail, role: "admin" };
  const accessToken = signJwt(payload, config.jwtSecret, config.accessTtl);
  const refreshToken = signJwt(
    { ...payload, type: "refresh" },
    config.jwtRefreshSecret,
    config.refreshTtl
  );

  res.cookie(ACCESS_COOKIE_NAME, accessToken, getCookieOptions(config.accessTtl));
  res.cookie(
    REFRESH_COOKIE_NAME,
    refreshToken,
    getCookieOptions(config.refreshTtl)
  );

  return res.status(200).json({
    success: true,
    message: "Signed in successfully.",
    admin: payload,
  });
});

// @route   POST /api/admin/auth/refresh
// @access  Public (requires valid refresh cookie)
router.post("/refresh", (req, res) => {
  const config = getAuthConfig();
  if (!config.jwtSecret || !config.jwtRefreshSecret) {
    return res.status(503).json({
      success: false,
      message: "Authentication is not configured.",
    });
  }

  const cookies = parseCookies(req.headers.cookie || "");
  const refreshToken = cookies[REFRESH_COOKIE_NAME];
  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "Session expired. Please sign in again.",
    });
  }

  const decoded = verifyJwt(refreshToken, config.jwtRefreshSecret);
  if (!decoded || decoded.role !== "admin" || decoded.type !== "refresh") {
    res.clearCookie(ACCESS_COOKIE_NAME, { path: "/" });
    res.clearCookie(REFRESH_COOKIE_NAME, { path: "/" });
    return res.status(401).json({
      success: false,
      message: "Invalid refresh session. Please sign in again.",
    });
  }

  const payload = { email: decoded.email, role: "admin" };
  const newAccessToken = signJwt(payload, config.jwtSecret, config.accessTtl);
  const newRefreshToken = signJwt(
    { ...payload, type: "refresh" },
    config.jwtRefreshSecret,
    config.refreshTtl
  );

  res.cookie(
    ACCESS_COOKIE_NAME,
    newAccessToken,
    getCookieOptions(config.accessTtl)
  );
  res.cookie(
    REFRESH_COOKIE_NAME,
    newRefreshToken,
    getCookieOptions(config.refreshTtl)
  );

  return res.status(200).json({
    success: true,
    admin: payload,
  });
});

// @route   POST /api/admin/auth/logout
// @access  Public
router.post("/logout", (req, res) => {
  res.clearCookie(ACCESS_COOKIE_NAME, { path: "/" });
  res.clearCookie(REFRESH_COOKIE_NAME, { path: "/" });
  return res.status(200).json({
    success: true,
    message: "Signed out successfully.",
  });
});

// @route   GET /api/admin/auth/me
// @access  Protected
router.get("/me", requireAdminAuth, (req, res) => {
  return res.status(200).json({
    success: true,
    admin: req.admin,
  });
});

export default router;
