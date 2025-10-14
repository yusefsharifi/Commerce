import { RequestHandler } from "express";
import prisma from "../prisma";

export const adminReports: RequestHandler = async (_req, res) => {
  // return last 30 days revenue and orders count
  const now = new Date();
  const days = 30;
  const arr: { date: string; revenue: number; orders: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0);
    const dayEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
    const orders = await prisma.order.findMany({ where: { createdAt: { gte: dayStart, lte: dayEnd } } });
    const revenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    arr.push({ date: dayStart.toISOString().slice(0, 10), revenue, orders: orders.length });
  }
  res.json({ data: arr });
};
