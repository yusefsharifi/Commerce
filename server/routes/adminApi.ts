import { RequestHandler } from "express";
import prisma from "../prisma";

// Products
export const adminListProducts: RequestHandler = async (_req, res) => {
  const products = await prisma.product.findMany({ include: { category: true } });
  res.json({ products });
};

export const adminCreateProduct: RequestHandler = async (req, res) => {
  const data = req.body;
  try {
    const p = await prisma.product.create({ data });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
};

export const adminUpdateProduct: RequestHandler = async (req, res) => {
  const { id } = req.params as { id: string };
  const data = req.body;
  try {
    const p = await prisma.product.update({ where: { id }, data });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
};

export const adminDeleteProduct: RequestHandler = async (req, res) => {
  const { id } = req.params as { id: string };
  try {
    await prisma.product.delete({ where: { id } });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
};

// Orders (simple list)
export const adminListOrders: RequestHandler = async (_req, res) => {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ orders });
};

// Users
export const adminListUsers: RequestHandler = async (_req, res) => {
  const users = await prisma.user.findMany({ select: { id: true, username: true, role: true, createdAt: true } });
  res.json({ users });
};
