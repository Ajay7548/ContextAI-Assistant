import crypto from "node:crypto";

const CHUNK_SIZE = 1200;
const CHUNK_OVERLAP = 200;

export function buildDocumentId(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

export function normalizeDocumentText(text) {
  return text
    .replace(/\r/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

export function chunkDocumentText(text, options = {}) {
  const chunkSize = options.chunkSize ?? CHUNK_SIZE;
  const chunkOverlap = options.chunkOverlap ?? CHUNK_OVERLAP;
  const chunks = [];

  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= text.length) {
      break;
    }

    start = Math.max(end - chunkOverlap, start + 1);
  }

  return chunks;
}

export function buildVectorRecords({
  documentId,
  fileName,
  chunks,
  embeddings,
  uploadedAt = new Date().toISOString(),
}) {
  return chunks.map((chunk, index) => ({
    id: `${documentId}-${index}`,
    values: embeddings[index],
    metadata: {
      documentId,
      source: fileName,
      text: chunk,
      chunkIndex: index,
      uploadedAt,
    },
  }));
}
