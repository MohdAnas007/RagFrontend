import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export async function uploadDocument(file) {
  const response = await axios.post(`${API_BASE_URL}/upload`, {
    filename: file.name,
    filetype: file.type,
  });

  const { key, url } = response.data;
  if (!url || !key) {
    throw new Error("Presigned URL or key missing");
  }

  await axios.put(url, file, {
    headers: { "Content-Type": file.type || "application/pdf" },
    timeout: 30000,
  });

  await axios.post(`${API_BASE_URL}/process`, { key });
  return key;
}

export async function queryDocuments(query) {
  const response = await axios.post(`${API_BASE_URL}/query`, { query });
  const answer = response.data?.response;
  if (answer === undefined || answer === null) {
    throw new Error("AI response missing from backend");
  }
  return typeof answer === "string"
    ? answer
    : JSON.stringify(answer, null, 2);
}
