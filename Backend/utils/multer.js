import multer from "multer";

// Memory storage (for Cloudinary streaming)
const storage = multer.memoryStorage();

// Optional: File filter to allow only PDFs
const fileFilter = (req, file, cb) => {
  console.log("📄 Multer received file:", file?.originalname);
  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB limit
  fileFilter,
});

export default upload;
