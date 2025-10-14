import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; username: string; role: string };
    }
  }
}

export const requireAuth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "missing_authorization" });
  const parts = header.split(" ");
  if (parts.length !== 2) return res.status(401).json({ error: "invalid_authorization" });
  const token = parts[1];
  try {
    const secret = process.env.JWT_SECRET || "dev_secret";
    const payload = jwt.verify(token, secret) as any;
    req.user = { id: payload.id, username: payload.username, role: payload.role };
    return next();
  } catch (err) {
    return res.status(401).json({ error: "invalid_token" });
  }
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "missing_user" });
  if (req.user.role !== "admin") return res.status(403).json({ error: "forbidden" });
  next();
};
