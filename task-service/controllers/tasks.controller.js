const Task = require("../models/tasks.models");

const createTask = async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    const task = new Task({
      title: title,
      description: description,
      userId: userId,
    });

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

module.exports = { createTask, getAllTask };
