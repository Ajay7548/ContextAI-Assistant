const REQUIRED_ENV_KEYS = [
  "GROQ_API_KEY",
  "HF_API_KEY",
  "PINECONE_API_KEY",
  "PINECONE_INDEX_HOST",
];

export function validateEnvironment() {
  const missingKeys = REQUIRED_ENV_KEYS.filter((key) => {
    const value = process.env[key];
    return !value || !String(value).trim();
  });

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingKeys.join(", ")}`,
    );
  }
}
