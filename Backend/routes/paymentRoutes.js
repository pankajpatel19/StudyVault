import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import {
  Payment,
  purchase,
  verifyPayment,
} from "../controllers/paymentController.js";

const router = express.Router();

// 🔹 Create Order
router.post("/create-order", protect, Payment);

// 🔹 Verify Payment
router.post("/verify", protect, verifyPayment);

router.post("/purchase", protect, purchase);

export default router;
