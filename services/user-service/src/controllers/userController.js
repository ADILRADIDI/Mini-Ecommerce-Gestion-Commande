require('dotenv').config({path: '../../.env'});
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existUser = await User.findOne({ email });
    if (existUser) {
      res.status(400).json({ message: "User already found" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // compare password
    const matchPassword = await bcrypt.compare(password, user.password);
    if (!matchPassword) {
      return res.status(400).json({ message: "Wrong password" });
    }
    // token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRATION });
    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET USERS
exports.getUsers = async (req, res) => {
  try{
    const users = await User.find();
    res.json(users);
  }catch(err) {
    res.status(500).json({ error: err.message });
  }
}

// GET USERS BY ID 
exports.getUser = async (req, res) => {
  try{
    const user = await User.findById(req.params.id);
    res.json(user);
  }catch(err) {
    res.status(500).json({ error: err.message });
  }
}

// UPDATE USER 
exports.updateUser = async (req, res) => {
  try{
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(user);
  }catch(err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE USER 
exports.deleteUser = async (req, res) =>{
  try{
    await User.findByIdAndDelete(req.params.id);
    res.json({message: "User deleted"});
  }catch(err) {
    res.status(500).json({ error: err.message });
  }
}
