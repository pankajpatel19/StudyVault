import express from "express";
import {
  deleteUser,
  getAdminStats,
  getAllUsers,
  loginAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.get("/stats", getAdminStats);

export default router;
