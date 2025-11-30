import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/jwtTokenGenerator.js";

// Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    req.app.get("io").emit("updateStats", { type: "user" });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.log("error while register user");

    res.status(500).json({ message: error.message });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
      message: "done",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User Profile (Protected)
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("purchasedNotes");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPurchasedNotes = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("purchasedNotes");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user.purchasedNotes);
  } catch (error) {
    console.error("Error fetching purchased notes:", error);
    res.status(500).json({ message: "Failed to fetch purchased notes" });
  }
};
