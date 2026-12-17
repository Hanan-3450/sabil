import "dotenv/config";
import express from "express";
import cors from "cors";
import helmetModule from "helmet";
import cookieParser from "cookie-parser";
import { prisma, disconnectPrisma } from "./lib/prisma.js";
import { ensureBucketExists } from "./lib/s3.js";
import authRouter from "./routes/auth.js";
import categoriesRouter from "./routes/categories.js";
import kitabsRouter from "./routes/kitabs.js";
import uploadsRouter from "./routes/uploads.js";
import notesRouter from "./routes/notes.js";
import dashboardRouter from "./routes/dashboard.js";
import learnRouter from "./routes/learn.js";

const helmet =
  (helmetModule as unknown as { default?: (options?: Record<string, unknown>) => express.RequestHandler })
    .default ??
  (helmetModule as unknown as (options?: Record<string, unknown>) => express.RequestHandler);

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.set("trust proxy", 1);

const allowedOrigins = new Set(
  [
    ...(process.env.FRONTEND_URL || "http://localhost:5173")
      .split(",")
      .map((u) => u.trim().replace(/\/+$/, ""))
      .filter(Boolean),
    "https://sabil.ders-platform.workers.dev",
    "http://localhost:5173",
    "https://localhost",
    "capacitor://localhost",
  ]
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const clean = origin.replace(/\/+$/, "");
      if (allowedOrigins.has(clean)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  })
);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/kitabs", kitabsRouter);
app.use("/api/uploads", uploadsRouter);
app.use("/api/notes", notesRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/learn", learnRouter);

app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok", service: "sabil-api" });
});

app.get("/api/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: "ok",
      service: "sabil-api",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Healthcheck DB error:", err);
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

// Run the traditional server only during local development
if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  const server = app.listen(PORT, "0.0.0.0", async () => {
    console.log(`Sabil API listening on http://0.0.0.0:${PORT}`);
    try {
      await ensureBucketExists();
    } catch (err) {
      console.warn("S3 bucket check skipped/failed:", err);
    }
  });

  const shutdown = async (signal: string) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectPrisma();
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

// Export the Express app for Vercel
export default app;
