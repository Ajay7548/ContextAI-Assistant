import { PDFParse } from "pdf-parse";
import {
  buildDocumentId,
  buildVectorRecords,
  chunkDocumentText,
  normalizeDocumentText,
} from "../models/document.model.js";
import { getEmbeddings } from "./embedding.service.js";
import { deleteDocumentVectors, resolveNamespace, upsertVectors } from "./vector.service.js";

async function extractPdfText(buffer) {
  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();
    return {
      text: normalizeDocumentText(result.text || ""),
      pageCount: result.pages?.length ?? result.total ?? 0,
    };
  } finally {
    await parser.destroy();
  }
}

export async function ingestPdfDocument({ buffer, fileName, namespace }) {
  const targetNamespace = resolveNamespace(namespace);
  const documentId = buildDocumentId(buffer);
  const { text, pageCount } = await extractPdfText(buffer);

  if (!text) {
    throw new Error("No readable text found in this PDF");
  }

  const chunks = chunkDocumentText(text);

  if (chunks.length === 0) {
    throw new Error("PDF text could not be split into chunks");
  }

  const embeddings = await getEmbeddings(chunks);

  await deleteDocumentVectors(documentId, targetNamespace);

  const vectors = buildVectorRecords({
    documentId,
    fileName,
    chunks,
    embeddings,
  });

  await upsertVectors(vectors, targetNamespace);

  return {
    documentId,
    namespace: targetNamespace,
    chunks: chunks.length,
    pageCount,
    fileName,
  };
}
