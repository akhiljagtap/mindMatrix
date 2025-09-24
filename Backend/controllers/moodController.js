import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import Journal from "../models/moodModel.js"

dotenv.config();
const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const analyzeMood = async (req, res) => {
    const { journal } = req.body;

    if (!journal) return res.status(400).json({ error: "Journal text is required" });

    try {
        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            text: `Analyze this journal and return mood (Happy, Sad, Anxious, Neutral) and a short supportive message: "${journal}"`,
                        },
                    ],
                },
            ],
        });

        const text = response.text;
        const [moodLine, messageLine] = text.split(",");
        const mood = moodLine?.split(":")[1]?.trim() || "Neutral";
        const message = messageLine?.split(":")[1]?.trim() || "";

        const savedJournal = await Journal.create({ text: journal, mood });

        res.json({ mood, message, journal: savedJournal });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Mood analysis failed" });
    }
};
