import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import bcrypt from "bcryptjs";
import prisma from "./prisma";
import { handleDemo } from "./routes/demo";
import { listProducts, listCategories } from "./routes/products";
import { adminSummary } from "./routes/admin";
import { login } from "./routes/auth";
import { zarinpalStart, zarinpalVerify, zibalStart, zibalVerify } from "./routes/payment";
import { requireAuth, requireAdmin } from "./middleware/auth";
import {
  adminListProducts,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminListOrders,
  adminListUsers,
} from "./routes/adminApi";
import { createOrder, listOrdersPublic, updateOrderStatus } from "./routes/orders";
import { adminReports } from "./routes/reports";
import { uploadFile, listUploads, deleteUpload } from "./routes/upload";

async function ensureDefaultAdmin() {
  const username = process.env.DEFAULT_ADMIN_USER ?? "admin";
  const password = process.env.DEFAULT_ADMIN_PASS ?? "admin123";
  const user = await prisma.user.findUnique({ where: { username } });
  if (user) {
    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      const hash = await bcrypt.hash(password, 10);
      await prisma.user.update({ where: { username }, data: { password: hash, role: "admin" } });
    }
    return;
  }
  const hash = await bcrypt.hash(password, 10);
  await prisma.user.create({ data: { username, password: hash, role: "admin" } });
}

ensureDefaultAdmin().catch((err) => {
  console.error("Failed to ensure default admin user", err);
});

export function createServer() {
  const app = express();
  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // E-commerce APIs
  app.get("/api/products", listProducts);
  app.get("/api/categories", listCategories);
  app.get("/api/admin/summary", adminSummary);

  // Auth
  app.post("/api/auth/login", login);

  // Payment placeholders
  app.post("/api/pay/zarinpal/start", zarinpalStart);
  app.post("/api/pay/zarinpal/verify", zarinpalVerify);
  app.post("/api/pay/zibal/start", zibalStart);
  app.post("/api/pay/zibal/verify", zibalVerify);

  // serve uploads static
  app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads")));

  // Admin API (protected)
  app.get("/api/admin/products", requireAuth, requireAdmin, adminListProducts);
  app.post("/api/admin/products", requireAuth, requireAdmin, adminCreateProduct);
  app.put("/api/admin/products/:id", requireAuth, requireAdmin, adminUpdateProduct);
  app.delete("/api/admin/products/:id", requireAuth, requireAdmin, adminDeleteProduct);

  app.get("/api/admin/orders", requireAuth, requireAdmin, adminListOrders);
  app.get("/api/admin/users", requireAuth, requireAdmin, adminListUsers);

  // admin update order
  app.put("/api/admin/orders/:id", requireAuth, requireAdmin, updateOrderStatus);

  // admin reports
  app.get("/api/admin/reports", requireAuth, requireAdmin, adminReports);

  // admin upload
  app.post("/api/admin/upload", requireAuth, requireAdmin, uploadFile);
  app.get("/api/admin/uploads", requireAuth, requireAdmin, listUploads);
  app.delete("/api/admin/uploads/:filename", requireAuth, requireAdmin, deleteUpload);

  // Public orders
  app.post("/api/orders", createOrder);
  app.get("/api/orders", listOrdersPublic);

  return app;
}
