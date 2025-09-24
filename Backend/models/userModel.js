

// const JournalSchema = new mongoose.Schema(
//   {
//     text: { type: String, required: true },
//     mood: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Journal", JournalSchema);



import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

// ✅ Avoid OverwriteModelError
export default mongoose.models.User || mongoose.model("User", userSchema);

