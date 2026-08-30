/**
 * JWT guard. Controllers assume req.user is set after this middleware.
 */
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export function requireAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) return next(new AppError("Please log in to continue", 401));

  try {
    req.user = jwt.verify(token, env.jwt.secret);
    next();
  } catch {
    next(new AppError("Session expired. Please log in again.", 401));
  }
}
