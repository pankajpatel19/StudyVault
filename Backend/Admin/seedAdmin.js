import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    const plainPassword = "pankaj1916";

    // 1️⃣ Check if admin already exists
    const existingAdmin = await Admin.findOne({
      email: "ppankajpatel348@gmail.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists! Verifying password...");
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    console.log(hashedPassword);

    const admin = new Admin({
      name: "Pankaj Patel",
      email: "ppankajpatel348@gmail.com",
      password: hashedPassword,
    });

    await admin.save();
    console.log("✅ Admin created successfully!");

    process.exit();
  } catch (err) {
    console.error("Error seeding admin:", err);
    process.exit(1);
  }
};

seedAdmin();
