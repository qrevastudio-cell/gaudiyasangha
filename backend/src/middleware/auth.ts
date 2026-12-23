import type { NextFunction, Request, Response } from "express";
import { AppError } from "./errorHandler";
import { env } from "../config/env";

/**
 * Protects administrative routes. Full JWT verification will be wired
 * once the admin login flow is activated in Phase 2.
 */
export function requireAdminAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!env.JWT_SECRET) {
    next(new AppError("Admin authentication is not configured", 503));
    return;
  }
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next(new AppError("Authentication required", 401));
    return;
  }
  next();
}
