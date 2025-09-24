import mongoose from "mongoose";

const JournalSchema = new mongoose.Schema(
    {
        text: { type: String, required: true },
        mood: { type: String, required: true },
    },
    { timestamps: true }
);

// Check if model already exists
export default mongoose.models.Journal || mongoose.model("Journal", JournalSchema);

