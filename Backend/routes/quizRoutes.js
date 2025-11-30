import express from "express";
const router = express.Router();
import { getQuestion } from "../controllers/quizController.js";

router.get("/questions", getQuestion);

export default router;
