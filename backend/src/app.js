import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js"
import filesRoutes from "./routes/files.routes.js";
import publicRoutes from "./routes/public.routes.js";
import dispatchesRoutes from "./routes/dispatches.routes.js";
import collectionsRoutes from "./routes/collections.routes.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { createSession } from "./config/session.js";


const app = express();

app.use(requestLogger);
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));
app.use(createSession());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/collections", collectionsRoutes);
app.use("/api/files", filesRoutes);
app.use("/api/dispatches", dispatchesRoutes);
app.use("/api/public", publicRoutes);

app.use(notFound);
app.use(errorHandler);
export default app;