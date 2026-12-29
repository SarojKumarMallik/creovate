import {
  ACCESS_COOKIE_NAME,
  parseCookies,
  verifyJwt,
} from "../utils/auth.js";

export const requireAdminAuth = (req, res, next) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("Auth error: JWT_SECRET environment variable is not set.");
    return res.status(500).json({
      success: false,
      message: "Authentication is not configured on the server.",
    });
  }

  const cookies = parseCookies(req.headers.cookie || "");
  let token = cookies[ACCESS_COOKIE_NAME];

  if (!token && req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.slice(7).trim();
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please sign in.",
    });
  }

  const payload = verifyJwt(token, secret);
  if (!payload || payload.role !== "admin") {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired session. Please sign in again.",
    });
  }

  req.admin = {
    email: payload.email,
    role: payload.role,
  };

  next();
};
