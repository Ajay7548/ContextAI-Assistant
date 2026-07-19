import express from "express";
import { uploadPdfController } from "../controllers/document.controller.js";
import {
  uploadPdfMiddleware,
  validatePdfUploadRequest,
} from "../middlewares/document.middleware.js";

const router = express.Router();

router.post(
  "/upload",
  uploadPdfMiddleware,
  validatePdfUploadRequest,
  uploadPdfController,
);

export default router;
