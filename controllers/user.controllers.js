const user_collection = require("../model/user.model");

exports.createUserController = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const existingUser = await user_collection.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ errorMessage: "User already exist" });
    }
    //create user in DB
    const newUser = await user_collection.create({ userName, email, password });
    return res.status(201).json({ status: "success", data: newUser });
  } catch (error) {
    res.status(500).json({ errorMessage: error });
  }
};
