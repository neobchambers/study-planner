import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import tasksRouter from "./routes/tasks.routes.js";
import logger from "./middleware/logger.js";
import {
  notFound,
  errorHandler
} from "./middleware/errorHandler.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(logger);

app.use(express.static(
  path.resolve(__dirname, "../../client")
));

app.use("/api/tasks", tasksRouter);

app.use(notFound);

app.use(errorHandler);

export default app;