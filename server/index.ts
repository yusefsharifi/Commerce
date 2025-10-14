import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { handleDemo } from "./routes/demo";
import { listProducts, listCategories } from "./routes/products";
import { adminSummary } from "./routes/admin";
import { login } from "./routes/auth";
import { zarinpalStart, zarinpalVerify, zibalStart, zibalVerify } from "./routes/payment";

export function createServer() {
  const app = express();
  console.log("app.route type", typeof (app as any).route);
  const originalGet = app.get;
  app.get = function (...args) {
    console.log("app.get path", args[0], "this === app", this === app, typeof (this as any).route, (this as any).route);
    return originalGet.apply(this, args as Parameters<typeof originalGet>);
  };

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
  import("./middleware/auth").then(({ requireAuth, requireAdmin }) => {
    // dynamic import to avoid top-level order issues in ESM
    app.get('/api/admin/products', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminListProducts(req,res).catch(next)).catch(next); });
    app.post('/api/admin/products', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminCreateProduct(req,res).catch(next)).catch(next); });
    app.put('/api/admin/products/:id', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminUpdateProduct(req,res).catch(next)).catch(next); });
    app.delete('/api/admin/products/:id', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminDeleteProduct(req,res).catch(next)).catch(next); });

    app.get('/api/admin/orders', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminListOrders(req,res).catch(next)).catch(next); });
    app.get('/api/admin/users', requireAuth, requireAdmin, (req, res, next) => { require('./routes/adminApi').then(m=>m.adminListUsers(req,res).catch(next)).catch(next); });

    // admin update order
    app.put('/api/admin/orders/:id', requireAuth, requireAdmin, (req, res, next) => { require('./routes/orders').then(m=>m.updateOrderStatus(req,res).catch(next)).catch(next); });

    // admin reports
    app.get('/api/admin/reports', requireAuth, requireAdmin, (req, res, next) => { require('./routes/reports').then(m=>m.adminReports(req,res).catch(next)).catch(next); });

    // admin upload
    app.post('/api/admin/upload', requireAuth, requireAdmin, (req, res, next) => { require('./routes/upload').then(m=>m.uploadFile(req,res).catch(next)).catch(next); });
    app.get('/api/admin/uploads', requireAuth, requireAdmin, (req, res, next) => { require('./routes/upload').then(m=>m.listUploads(req,res).catch(next)).catch(next); });
    app.delete('/api/admin/uploads/:filename', requireAuth, requireAdmin, (req, res, next) => { require('./routes/upload').then(m=>m.deleteUpload(req,res).catch(next)).catch(next); });
  });

  // Public orders
  app.post('/api/orders', (req, res, next) => { require('./routes/orders').then(m=>m.createOrder(req,res).catch(next)).catch(next); });
  app.get('/api/orders', (req, res, next) => { require('./routes/orders').then(m=>m.listOrdersPublic(req,res).catch(next)).catch(next); });

  return app;
}
