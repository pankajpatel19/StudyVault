import express from "express";
import {
  uploadNote,
  getAllNotes,
  getNoteById,
  getNotesBySubject,
  deletedNote,
} from "../controllers/noteController.js";
import { protect } from "../middleware/Authmiddleware.js";
import upload from "../utils/multer.js";

const router = express.Router();

// Admin upload
router.post("/upload", upload.single("pdf"), uploadNote);

// Public routes
router.get("/", getAllNotes);
router.get("/subject", getNotesBySubject);
router.delete("/subject/:id", deletedNote);

router.get("/:id", getNoteById);

export default router;
