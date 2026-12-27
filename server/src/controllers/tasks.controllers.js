import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "../models/tasks.model.js";

const priorities = ["Low", "Medium", "High"];
const statuses = ["Pending", "In Progress", "Completed"];

function validateTask(data) {
  const { title, subject, description, dueDate, priority, status } = data;

  if (
    !title?.trim() ||
    !subject?.trim() ||
    !description?.trim() ||
    !dueDate
  ) {
    return "All fields are required";
  }

  if (!["Low", "Medium", "High"].includes(priority)) {
    return "Invalid priority";
  }

  if (!statuses.includes(status)) {
    return "Invalid status";
  }

  if (Number.isNaN(Date.parse(dueDate))) {
    return "Invalid due date";
  }

  return null;
}

export function getTasks(req, res) {
  const { search, status, priority } = req.query;

  if (status && !statuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid status filter"
    });
  }

  if (priority && !priorities.includes(priority)) {
    return res.status(400).json({
      message: "Invalid priority filter"
    });
  }

  const tasks = getAllTasks({ search, status, priority });

  res.status(200).json({
    count: tasks.length,
    tasks
  });
}

export function getTask(req, res) {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.status(200).json(task);
}

export function addTask(req, res) {
  const error = validateTask(req.body);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const task = createTask(req.body);

  res.status(201).json({
    message: "Task created successfully",
    task
  });
}

export function editTask(req, res) {
  const error = validateTask(req.body);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const task = updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.status(200).json({
    message: "Task updated successfully",
    task
  });
}

export function removeTask(req, res) {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.status(204).send();
}