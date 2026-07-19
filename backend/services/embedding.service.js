import axios from "axios";

// Get the actual vector (384 numbers) for any text
export async function getEmbedding(text) {
  try {
    const response = await axios.post(
      "https://router.huggingface.co/hf-inference/models/sentence-transformers/all-MiniLM-L6-v2/pipeline/feature-extraction",
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    // HF returns [[...vector...]] — we want the inner array
    const result = response.data;
    return Array.isArray(result[0]) ? result[0] : result;
  } catch (error) {
    console.error("Embedding Error:", error.message);

    if (error.response) {
      console.error("Embedding Status:", error.response.status);
      console.error(
        "Embedding Response:",
        JSON.stringify(error.response.data, null, 2),
      );
    }

    throw new Error(
      "Embedding request failed. Check HF_API_KEY and outbound network access.",
    );
  }
}

export async function getEmbeddings(texts, options = {}) {
  const batchSize = options.batchSize ?? 5;
  const embeddings = [];

  for (let index = 0; index < texts.length; index += batchSize) {
    const batch = texts.slice(index, index + batchSize);
    const batchEmbeddings = await Promise.all(batch.map((text) => getEmbedding(text)));
    embeddings.push(...batchEmbeddings);
  }

  return embeddings;
}
