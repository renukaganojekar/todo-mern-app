const express = require("express");

const router = express.Router();

const {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
  updateStatus,
} = require("../controllers/taskController");

router.get("/", getTasks);

router.post("/", createTask);

router.delete("/:id", deleteTask);

router.put("/:id", updateTask);

router.patch("/:id/status", updateStatus);

module.exports = router;