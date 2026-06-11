const UserModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();


// REGISTER ADMIN
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingAdmin = await UserModel.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new UserModel({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "admin"
    });

    await admin.save();


    res.status(201).json({
      message: "Admin registered successfully",
      data: admin
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// LOGIN ADMIN
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await UserModel.findOne({ email, role: "admin" });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // res.cookie("token", token, {
    //   httpOnly: true,
    //   secure: false,
    //   sameSite: "strict",
    //   maxAge: 24 * 60 * 60 * 1000 // 1 day
    // });
    res.json({
      message: "Admin login successful",
      token
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET ALL ADMINS
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await UserModel.find({ role: "admin" }).select("-password");
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET ONE ADMIN
exports.getOneAdmin = async (req, res) => {
  try {
    const admin = await UserModel.findOne({
      _id: req.user.id,
      role: "admin"
    }).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json(admin);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// UPDATE ADMIN
exports.updateAdmin = async (req, res) => {
  try {
    const updatedAdmin = await UserModel.findOneAndUpdate(
      { _id: req.params.id, role: "admin" },
      req.body,
      { new: true }
    ).select("-password");

    if (!updatedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({
      message: "Admin updated successfully",
      data: updatedAdmin
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// DELETE ADMIN
exports.deleteAdmin = async (req, res) => {
  try {
    const deletedAdmin = await UserModel.findOneAndDelete({
      _id: req.params.id,
      role: "admin"
    });

    if (!deletedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({ message: "Admin deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
