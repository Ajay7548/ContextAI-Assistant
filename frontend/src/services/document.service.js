import axios from "axios";
import { backendUrl } from "../config/env";

export async function uploadPdfDocument({ file, namespace }) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("namespace", namespace);

  const response = await axios.post(`${backendUrl}/documents/upload`, formData);
  return response.data;
}
