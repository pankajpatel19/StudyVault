import Note from "../models/Note.js";
import cloudinary from "../utils/cloudinary.js";
import streamifier from "streamifier";

// Upload Note (Admin)
export const uploadNote = async (req, res) => {
  try {
    const { title, subject, type, price, subTopic } = req.body;

    if (!req.file) {
      console.log("❌ No file found in request");
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "auto", folder: "notes" },
        (error, result) => (error ? reject(error) : resolve(result))
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    const note = await Note.create({
      title,
      subject,
      subTopic,
      type,
      price,
      pdfUrl: result.secure_url,
    });
    req.app.get("io").emit("updateStats", { type: "note" });

    res.status(201).json({ message: "Note uploaded successfully", note });
  } catch (error) {
    console.error("❌ Upload Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get All Notes (Free + Paid)
export const getAllNotes = async (req, res) => {
  try {
    const { type, sort, search } = req.query;
    let query = {};

    // 🔹 Filter: Free / Paid
    if (type && type !== "all") {
      query.type = type; // "free" or "paid"
    }

    // 🔹 Search: title / subject
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    let notesQuery = Note.find(query);

    // 🔹 Sort
    if (sort === "low-high") {
      notesQuery = notesQuery.sort({ price: 1 });
    } else if (sort === "high-low") {
      notesQuery = notesQuery.sort({ price: -1 });
    } else {
      // default latest first
      notesQuery = notesQuery.sort({ createdAt: -1 });
    }

    const notes = await notesQuery;
    res.json(notes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching notes" });
  }
};

// Get Single Note
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getNotesBySubject = async (req, res) => {
  try {
    const { subject } = req.query;

    let query = {};
    if (subject) {
      // Case-insensitive search for subject
      query.subject = { $regex: new RegExp(subject, "i") };
    }

    const notes = await Note.find(query);
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes by subject:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const deletedNote = async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Note Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "error while deleting note" });
  }
};
