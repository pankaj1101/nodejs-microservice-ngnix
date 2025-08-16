const {
  createTask,
  getAllTask,
  getUserTask,
  updateUserTask,
} = require("../controllers/tasks.controller");

const routes = require("express").Router();

routes.post("/add-task", createTask);
routes.get("/tasks", getAllTask);
routes.get("/user-task/:id", getUserTask);
routes.patch("/update-task/:id", updateUserTask);

module.exports = routes;
