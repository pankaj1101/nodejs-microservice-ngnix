const mongoose = require("mongoose");

const TaskSchema = mongoose.Schema(
  {
    title: String,
    description: String,
    userId: String,
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", TaskSchema);
module.exports = Task;
