import { Pinecone } from "@pinecone-database/pinecone";
import { getEmbedding } from "./embedding.service.js";

const DEFAULT_NAMESPACE = "default";
const DEFAULT_TOP_K = 5;

let pineconeClient;
let pineconeIndex;

function getApiKey() {
  const apiKey = process.env.PINECONE_API_KEY?.trim();

  if (!apiKey) {
    throw new Error(
      "Missing PINECONE_API_KEY. Add your Pinecone API key to backend/.env.",
    );
  }

  return apiKey;
}

function getIndexHost() {
  const indexHost = process.env.PINECONE_INDEX_HOST?.trim();

  if (!indexHost) {
    throw new Error(
      "Missing PINECONE_INDEX_HOST. Add your Pinecone index host to backend/.env.",
    );
  }

  return indexHost.replace(/^https?:\/\//, "");
}

function getIndex() {
  if (!pineconeClient) {
    pineconeClient = new Pinecone({
      apiKey: getApiKey(),
    });
  }

  if (!pineconeIndex) {
    pineconeIndex = pineconeClient.index({ host: getIndexHost() });
  }

  return pineconeIndex;
}

export function resolveNamespace(namespace) {
  const value = namespace ?? process.env.PINECONE_NAMESPACE ?? DEFAULT_NAMESPACE;
  return String(value).trim() || DEFAULT_NAMESPACE;
}

export async function deleteDocumentVectors(documentId, namespace) {
  await getIndex().deleteMany({
    namespace: resolveNamespace(namespace),
    filter: {
      documentId: { $eq: documentId },
    },
  });
}

export async function upsertVectors(vectors, namespace) {
  const batchSize = 100;
  const targetNamespace = resolveNamespace(namespace);

  for (let index = 0; index < vectors.length; index += batchSize) {
    await getIndex().upsert({
      namespace: targetNamespace,
      records: vectors.slice(index, index + batchSize),
    });
  }
}

export async function findRelevantDocsVector(question, options = {}) {
  const targetNamespace = resolveNamespace(options.namespace);
  const topK = options.topK ?? DEFAULT_TOP_K;
  const queryVector = await getEmbedding(question);

  const result = await getIndex().query({
    namespace: targetNamespace,
    vector: queryVector,
    topK,
    includeMetadata: true,
  });

  const matches = result.matches ?? [];

  return matches
    .map((match) => {
      const source = match.metadata?.source || "Uploaded PDF";
      const chunkLabel = Number.isInteger(match.metadata?.chunkIndex)
        ? `Chunk ${match.metadata.chunkIndex + 1}`
        : "Chunk";
      const score = typeof match.score === "number" ? match.score.toFixed(3) : "n/a";
      const text = match.metadata?.text || "";

      if (!text) {
        return "";
      }

      return `[Source: ${source} | ${chunkLabel} | Score: ${score}]\n${text}`;
    })
    .filter(Boolean)
    .join("\n\n");
}
