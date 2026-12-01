export const ACCEPTED_DOCUMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
];

export function isDocumentFile(file) {
  return (
    ACCEPTED_DOCUMENT_TYPES.includes(file.type) ||
    /\.(pdf|doc|docx|txt|csv)$/i.test(file.name)
  );
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getFileExtension(name) {
  const parts = name.split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
}

export function createAttachment(file) {
  return {
    name: file.name,
    type: file.type,
    size: file.size,
    preview: file.type.startsWith("image/")
      ? URL.createObjectURL(file)
      : null,
  };
}
