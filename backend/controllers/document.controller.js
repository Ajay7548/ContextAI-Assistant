import { ingestPdfDocument } from "../services/document.service.js";

export const uploadPdfController = async (req, res, next) => {
  try {
    const result = await ingestPdfDocument({
      buffer: req.file.buffer,
      fileName: req.file.originalname,
      namespace: req.body.namespace,
    });

    return res.status(200).json({
      message: "PDF uploaded and indexed successfully",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};
