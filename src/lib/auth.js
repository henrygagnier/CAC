// src/lib/auth.js
import jwt from "jsonwebtoken";

const JWT_SECRET =
    process.env.JWT_SECRET ||
    process.env.NEXT_PUBLIC_JWT_SECRET ||
    "dev-secret"; // dev fallback (OK locally, replace in prod)

if (!process.env.JWT_SECRET) {
  console.warn("[auth] Using DEV fallback JWT secret. Set JWT_SECRET in .env.local for production.");
}

export function getUserFromAuthHeader(req) {
  try {
    const auth = req.headers.get("authorization") || "";
    if (!auth.startsWith("Bearer ")) return null;
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    return { id: decoded?.id || decoded?.userId || null, email: decoded?.email || null };
  } catch {
    return null;
  }
}
