import crypto from "crypto";
import { razorpay } from "../config/razorpay.js";
import payment from "../models/payment.js";
import Note from "../models/Note.js";
import User from "../models/User.js";

export const Payment = async (req, res) => {
  try {
    const { amount, noteId } = req.body;

    const options = {
      amount: amount * 100, // amount in paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: { noteId, userId: req.user._id },
    };

    const order = await razorpay.orders.create(options);
    console.log(order);

    res.status(200).json(order);
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Razorpay order creation failed" });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      noteId,
      amount,
    } = req.body;

    // 🔹 Generate signature
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest("hex");
    console.log(expectedSign);
    console.log(razorpay_signature);

    // 🔹 Signature matches
    if (expectedSign === razorpay_signature) {
      // ✅ Save payment record
      const Payment = await payment.create({
        user: req.user.id,
        noteId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount,
        status: "success",
      });

      // ✅ Add note to user's purchased notes (if not already)
      await User.findByIdAndUpdate(req.user.id, {
        $addToSet: { purchasedNotes: noteId },
      });

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
        purchasedNoteId: noteId,
      });
    }
    // 🔹 Signature mismatch
    else {
      // Optional: save failed payment

      await Payment.create({
        user: req.user._id,
        noteId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount,
        status: "failed",
      });

      return res
        .status(400)
        .json({ success: false, message: "Invalid signature" });
    }
  } catch (error) {
    console.error("Payment verification error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during payment verification",
    });
  }
};

export const purchase = async (req, res) => {
  try {
    const { noteId } = req.body;

    const note = await Note.findById(noteId);
    if (!note) return res.status(404).json({ message: "Note not found" });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check if already purchased
    if (user.purchasedNotes.includes(noteId)) {
      return res.status(400).json({ message: "Note already purchased" });
    }

    user.purchasedNotes.push(noteId);
    await user.save();

    res.status(200).json({ success: true, message: "Note added to purchases" });
  } catch (error) {
    console.error("Purchase save error:", error);
    res.status(500).json({ message: "Failed to save purchase" });
  }
};
