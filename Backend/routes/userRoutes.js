import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  getPurchasedNotes,
} from "../controllers/userController.js";
import { protect } from "../middleware/Authmiddleware.js";
import { loginAdmin } from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/AdminMiddleWare.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/userProfile", protect, getUserProfile);
router.get("/purchases", protect, getPurchasedNotes);

export default router;
