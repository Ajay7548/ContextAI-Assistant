import { useState } from "react";
import {
  createAssistantMessage,
  createUserMessage,
  createWelcomeMessage,
} from "../models/message.model";
import { sendChatMessage } from "../services/chat.service";
import { uploadPdfDocument } from "../services/document.service";

export function useAssistantController() {
  const [messages, setMessages] = useState([createWelcomeMessage()]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [namespace, setNamespace] = useState("default");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  async function handleSendMessage(userMessage) {
    setMessages((prev) => [...prev, createUserMessage(userMessage)]);
    setLoading(true);

    try {
      const response = await sendChatMessage({
        question: userMessage,
        namespace,
      });

      setMessages((prev) => [
        ...prev,
        createAssistantMessage(response.answer),
      ]);
    } catch (error) {
      console.error("Error communicating with backend:", error);
      setMessages((prev) => [
        ...prev,
        createAssistantMessage(
          "Sorry, I encountered an error. Please make sure the backend server and AI services are running.",
        ),
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    if (!selectedFile || uploading) return;

    setUploading(true);
    setUploadStatus("");

    try {
      const response = await uploadPdfDocument({
        file: selectedFile,
        namespace,
      });
      const { fileName, chunks, pageCount } = response;

      setUploadStatus(`Indexed ${fileName} into "${namespace}"`);
      setMessages((prev) => [
        ...prev,
        createAssistantMessage(
          `Indexed "${fileName}" into the "${namespace}" namespace with ${chunks} chunks across ${pageCount || "unknown"} pages. You can start asking questions now.`,
        ),
      ]);
      setSelectedFile(null);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Upload failed. Check your backend, Pinecone config, and PDF file.";

      setUploadStatus(message);
      setMessages((prev) => [...prev, createAssistantMessage(message)]);
    } finally {
      setUploading(false);
    }
  }

  return {
    messages,
    loading,
    uploading,
    namespace,
    selectedFile,
    uploadStatus,
    setNamespace,
    setSelectedFile,
    handleSendMessage,
    handleUpload,
  };
}
