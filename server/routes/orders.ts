import { RequestHandler } from "express";
import prisma from "../prisma";

export const createOrder: RequestHandler = async (req, res) => {
  try {
    const { total, currency, items } = req.body as { total: number; currency: string; items: any[] };
    const order = await prisma.order.create({ data: { total: Math.floor(total), currency: currency || "IRR", status: "pending" } });
    // In production you'd also create order items and reserve stock
    res.json({ order });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
};

export const updateOrderStatus: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const { status } = req.body as { status: string };
    const order = await prisma.order.update({ where: { id }, data: { status } });
    res.json({ order });
  } catch (err) {
    res.status(400).json({ error: String(err) });
  }
};

export const listOrdersPublic: RequestHandler = async (_req, res) => {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' } });
  res.json({ orders });
};
