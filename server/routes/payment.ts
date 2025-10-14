import { RequestHandler } from "express";

export const zarinpalStart: RequestHandler = async (req, res) => {
  // In production, call ZarinPal API here. For dev, return a fake payment URL and an id
  const { amount } = req.body as { amount: number };
  const paymentId = `zp_${Date.now()}`;
  res.json({ paymentId, redirectUrl: `https://sandbox.zarinpal.com/pg/StartPay/${paymentId}` });
};

export const zarinpalVerify: RequestHandler = async (req, res) => {
  const { paymentId } = req.body as { paymentId: string };
  // Placeholder verification
  res.json({ paymentId, status: "verified", gateway: "zarinpal" });
};

export const zibalStart: RequestHandler = async (req, res) => {
  const { amount } = req.body as { amount: number };
  const paymentId = `zb_${Date.now()}`;
  res.json({ paymentId, redirectUrl: `https://gateway.zibal.ir/start/${paymentId}` });
};

export const zibalVerify: RequestHandler = async (req, res) => {
  const { paymentId } = req.body as { paymentId: string };
  res.json({ paymentId, status: "verified", gateway: "zibal" });
};
