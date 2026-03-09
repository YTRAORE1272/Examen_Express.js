import express from "express";
import apiRoutes from "./routes/index.js";
import { logger } from "./middlewares/logger.middleware.js";
import { timer } from "./middlewares/timer.middleware.js";

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(logger);
  app.use(timer);
  app.use("/api/v1", apiRoutes);

  return app;
}
