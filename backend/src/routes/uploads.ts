import { Router } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { requireAuth, type AuthRequest } from "../middleware/requireAuth.js";
import { createUploadUrl, S3_BUCKET, s3Client } from "../lib/s3.js";

const router = Router();

// Public ping to verify /api/uploads is mounted live
router.get("/ping", (_req, res) => {
  res.json({ ok: true, route: "uploads" });
});

router.use(requireAuth);

const MAX_PDF_BYTES = 80 * 1024 * 1024; // 80 MB
const MAX_AUDIO_BYTES = 200 * 1024 * 1024; // 200 MB

const presignSchema = z.object({
  kind: z.enum(["pdf", "audio"]),
  fileName: z.string().trim().min(1).max(200),
  contentType: z.string().trim().min(1).max(120),
  fileSizeBytes: z.number().int().positive(),
});

function sanitizeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
}

// POST /api/uploads/presign
router.post("/presign", async (req: AuthRequest, res) => {
  const parsed = presignSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0].message });
    return;
  }

  const { kind, fileName, contentType, fileSizeBytes } = parsed.data;

  if (kind === "pdf") {
    if (contentType !== "application/pdf") {
      res.status(400).json({ error: "Only PDF files are allowed for Kitab books" });
      return;
    }
    if (fileSizeBytes > MAX_PDF_BYTES) {
      res.status(400).json({ error: "PDF file must be 80 MB or smaller" });
      return;
    }
  } else {
    if (!contentType.startsWith("audio/")) {
      res.status(400).json({ error: "Only audio files are allowed for tracks" });
      return;
    }
    if (fileSizeBytes > MAX_AUDIO_BYTES) {
      res.status(400).json({ error: "Audio track must be 200 MB or smaller" });
      return;
    }
  }

  try {
    const safeName = sanitizeFileName(fileName);
    const key = `users/${req.userId}/${kind}/${crypto.randomUUID()}-${safeName}`;
    const uploadUrl = await createUploadUrl(key, contentType);

    res.json({ uploadUrl, key });
  } catch (err) {
    console.error("Presign error:", err);
    res.status(500).json({ error: "Could not prepare file upload" });
  }
});

// POST /api/uploads/direct (also keep PUT just in case)
async function handleDirectUpload(req: AuthRequest, res: import("express").Response) {
  const kind =
    req.query.kind === "pdf"
      ? "pdf"
      : req.query.kind === "audio"
        ? "audio"
        : null;
  const fileName =
    typeof req.query.fileName === "string" ? req.query.fileName.trim() : "";
  const contentType =
    (req.headers["content-type"] || "").split(";")[0].trim() ||
    (kind === "pdf" ? "application/pdf" : "audio/mpeg");
  const contentLength = Number(
    req.headers["content-length"] || req.query.fileSizeBytes || 0
  );

  if (!kind || !fileName || !contentLength || contentLength <= 0) {
    res.status(400).json({ error: "Missing file metadata or Content-Length" });
    return;
  }

  if (kind === "pdf") {
    if (contentType !== "application/pdf") {
      res.status(400).json({ error: "Only PDF files are allowed for Kitab books" });
      return;
    }
    if (contentLength > MAX_PDF_BYTES) {
      res.status(400).json({ error: "PDF file must be 80 MB or smaller" });
      return;
    }
  } else {
    if (!contentType.startsWith("audio/")) {
      res.status(400).json({ error: "Only audio files are allowed for tracks" });
      return;
    }
    if (contentLength > MAX_AUDIO_BYTES) {
      res.status(400).json({ error: "Audio track must be 200 MB or smaller" });
      return;
    }
  }

  try {
    const safeName = sanitizeFileName(fileName);
    const key = `users/${req.userId}/${kind}/${crypto.randomUUID()}-${safeName}`;

    await s3Client.send(
      new PutObjectCommand({
        Bucket: S3_BUCKET,
        Key: key,
        Body: req,
        ContentType: contentType,
        ContentLength: contentLength,
      })
    );

    res.json({ key });
  } catch (err) {
    console.error("Direct S3 upload error:", err);
    res.status(500).json({ error: "Could not upload file to storage" });
  }
}

router.post("/direct", handleDirectUpload);
router.put("/direct", handleDirectUpload);

export default router;