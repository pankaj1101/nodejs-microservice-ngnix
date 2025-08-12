const { createTask, getAllTask } = require("../controllers/tasks.controller");

const routes = require("express").Router();

routes.post("/add-task", createTask);
routes.get("/tasks", getAllTask);

module.exports = routes;
