import express from "express";
import healthRoutes from "./routes/health.routes.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";

const app = express();

app.use(requestLogger);
app.use(express.json());

app.use("/api/health", healthRoutes);



app.use(notFound);
app.use(errorHandler);
export default app;