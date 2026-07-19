export function createUserMessage(content) {
  return {
    role: "user",
    content,
  };
}

export function createAssistantMessage(content) {
  return {
    role: "assistant",
    content,
  };
}

export function createWelcomeMessage() {
  return createAssistantMessage(
    "Hello! Upload a PDF, then ask me questions about the content in your Pinecone knowledge base.",
  );
}
