import { RequestHandler } from "express";
import prisma from "../prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login: RequestHandler = async (req, res) => {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password) return res.status(400).json({ error: "missing" });
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) return res.status(401).json({ error: "invalid" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "invalid" });
  const secret = process.env.JWT_SECRET || "dev_secret";
  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, secret, { expiresIn: "7d" });
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
};
