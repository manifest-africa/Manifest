import express from "express";
import healthRoutes from "./routes/health.routes.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { notFound } from "./middleware/notFound.js";

const app = express();

app.use(requestLogger);
app.use(notFound)
app.use("/api/health", healthRoutes);

export default app;