import express from "express";
import gatewayRoutes from "./routes/gatewayRoutes.js";
import requestlogger from "./middleware/logger.js";
import limiter from "./middleware/rateLimiter.js";
import requestIdMiddleware from "./middleware/requestId.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(requestlogger);
app.use(requestIdMiddleware);
app.use(limiter);
app.use(logger);
app.use(errorHandler);
// main routes
app.use("/api", gatewayRoutes);

export default app;