const User = require("../models/user.model");

const postUsers = async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = new User({ name, email });
    await user.save();
    res.status(201).send({ success: true, user: user });
  } catch (error) {
    res.status(500).send({ success: false, error: error });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send({ success: true, users: users });
  } catch (error) {
    res.status(500).send({ success: false, error: error });
  }
};

module.exports = { postUsers, getAllUsers };
