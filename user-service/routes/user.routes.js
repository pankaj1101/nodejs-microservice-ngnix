const { postUsers, getAllUsers } = require("../controllers/user.controller");

const routes = require("express").Router();

routes.post("/users", postUsers);
routes.get("/users", getAllUsers);

module.exports = routes;
