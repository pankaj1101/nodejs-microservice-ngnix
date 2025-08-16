const Task = require("../models/tasks.models");

const createTask = async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    const task = new Task({
      title: title,
      description: description,
      userId: userId,
    });

    await task.save();

    res.status(201).send({ success: true, data: task });
  } catch (error) {
    res.status(400).send({ success: false, error: error.message });
  }
};

const getAllTask = async (req, res) => {
  try {
    const task = await Task.find();
    res.status(200).send({ success: true, data: task });
  } catch (error) {
    res.status(400).send({ success: false, error: error.message });
  }
};

const getUserTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).send({ success: false, error: "Task not found" });
    }
    res.status(200).send({ success: true, data: task });
  } catch (error) {
    res
      .status(error.status || 500)
      .send({ success: false, error: error.message });
  }
};

const updateUserTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).send({ success: false, error: "Task not found" });
    }

    res.status(200).send({ success: true, data: updatedTask });
  } catch (error) {
    res
      .status(error.status || 500)
      .send({ success: false, error: error.message });
  }
};

module.exports = { createTask, getAllTask, getUserTask, updateUserTask };
