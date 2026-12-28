
import express from "express";

import {
  getTasks,
  getTask,
  addTask,
  editTask,
  removeTask
} from "../controllers/tasks.controller.js";

import validateId from "../middleware/validateId.js";

const router = express.Router();

router.get("/", getTasks);

router.get("/:id", validateId, getTask);

router.post("/", addTask);

router.put("/:id", validateId, editTask);

router.delete("/:id", validateId, removeTask);

export default router;
