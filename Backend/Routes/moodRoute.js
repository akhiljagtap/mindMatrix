import express from "express";
import { analyzeMood } from "../controllers/moodController.js";

const router = express.Router();
router.post("/mood_checker", analyzeMood);

export default router;
