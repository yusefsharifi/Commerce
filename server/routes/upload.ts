import { RequestHandler } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// allow only common image types and limit size to 5MB
const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, uploadDir);
  },
  filename: function (_req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}${ext}`;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.includes(file.mimetype)) cb(null, true);
    else cb(new Error("invalid_file_type"));
  },
});

export const uploadFile: RequestHandler = (req, res) => {
  upload.single("file")(req as any, res as any, function (err: any) {
    if (err) {
      const msg = err.message || String(err);
      return res.status(400).json({ error: msg });
    }
    if (!req.file) return res.status(400).json({ error: "no_file" });
    const relPath = `/uploads/${req.file.filename}`;
    res.json({ url: relPath, filename: req.file.filename });
  });
};

export const listUploads: RequestHandler = (_req, res) => {
  try {
    const files = fs.readdirSync(uploadDir).filter((f) => !f.startsWith('.'));
    const data = files.map((f) => ({ filename: f, url: `/uploads/${f}` }));
    res.json({ files: data });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
};

export const deleteUpload: RequestHandler = (req, res) => {
  try {
    const { filename } = req.params as { filename: string };
    const safe = path.basename(filename);
    const target = path.join(uploadDir, safe);
    if (!fs.existsSync(target)) return res.status(404).json({ error: 'not_found' });
    fs.unlinkSync(target);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
};
