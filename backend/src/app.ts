import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env";
import { apiRouter } from "./routes/apiRoutes";
import { errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 200,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.use(express.json({ limit: "64kb" }));

  // Structured request logging
  app.use((req, _res, next) => {
    if (env.NODE_ENV !== "test") {
      console.info(
        JSON.stringify({
          ts: new Date().toISOString(),
          method: req.method,
          path: req.path,
        })
      );
    }
    next();
  });

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "igs-backend" });
  });

  app.use("/api", apiRouter);

  app.use(errorHandler);

  return app;
}
