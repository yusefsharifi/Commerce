import { RequestHandler } from "express";
import { AdminSummaryResponse } from "@shared/api";

export const adminSummary: RequestHandler = (_req, res) => {
  const response: AdminSummaryResponse = {
    revenue: 128_450_000,
    orders: 348,
    customers: 219,
    products: 126,
  };
  res.status(200).json(response);
};
