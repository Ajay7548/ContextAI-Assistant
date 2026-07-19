import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export const uploadPdfMiddleware = upload.single("file");

export function validatePdfUploadRequest(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: "PDF file required" });
  }

  const isPdf =
    req.file.mimetype === "application/pdf" ||
    req.file.originalname.toLowerCase().endsWith(".pdf");

  if (!isPdf) {
    return res.status(400).json({ message: "Only PDF files are supported" });
  }

  return next();
}
