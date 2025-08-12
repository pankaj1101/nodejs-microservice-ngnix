const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const taskRoutes = require("./routes/task.routes");

const app = express();
app.use(bodyParser.json());

// mongoose
//   .connect("mongodb://localhost:27017/users")
//   .then(() => {
//     console.log("Connected to mongodb");
//   })
//   .catch((e) => {
//     console.log(e);
//   });
mongoose
  .connect("mongodb://mongo:27017/tasks")
  .then(() => {
    console.log("Connected to mongodb");
  })
  .catch((e) => {
    console.log(e);
  });

app.use("/api/task", taskRoutes);

const PORT = 5001;
app.listen(PORT, (_) => {
  console.log("Task Service Started");
});
