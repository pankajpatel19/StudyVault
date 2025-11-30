import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  subTopic: { type: String, required: true },
  type: { type: String, enum: ["free", "paid"], default: "free" },
  price: { type: Number, default: 0 },
  pdfUrl: { type: String, required: true },
  previewUrl: { type: String },
  uploadedBy: { type: String, default: "admin" },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Note", noteSchema);
