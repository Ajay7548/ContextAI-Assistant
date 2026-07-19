import axios from "axios";
import { backendUrl } from "../config/env";

export async function sendChatMessage({ question, namespace }) {
  const response = await axios.post(`${backendUrl}/chat`, {
    question,
    namespace,
  });

  return response.data;
}
