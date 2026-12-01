// ───────── Helper functions ─────────
import { Image as ImageIcon, FileText, File } from "lucide-react";

export function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function getFileIcon(type) {
  if (type?.startsWith("image/")) return <ImageIcon size={14} />;
  if (type === "application/pdf") return <FileText size={14} />;
  return <File size={14} />;
}

export function getFileIconClass(type) {
  if (type?.startsWith("image/")) return "image";
  if (type === "application/pdf") return "pdf";
  return "other";
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
