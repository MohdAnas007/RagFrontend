import { useRef } from "react";
import { Upload, X } from "lucide-react";

export default function UploadModal({
  showUploadModal,
  setShowUploadModal,
  handleFilesSelected,
}) {
  const fileInputRef = useRef(null);

  if (!showUploadModal) return null;

  return (
    <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
      <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
        <div className="upload-modal-header">
          <h3>Upload to Knowledge Base</h3>
          <button
            className="upload-modal-close"
            onClick={() => setShowUploadModal(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="upload-modal-body">
          <div
            className="upload-drop-area"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add("dragover");
            }}
            onDragLeave={(e) =>
              e.currentTarget.classList.remove("dragover")
            }
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.classList.remove("dragover");
              const files = Array.from(e.dataTransfer.files);
              if (files.length) handleFilesSelected(files);
            }}
          >
            <div className="upload-drop-icon">
              <Upload size={24} />
            </div>
            <h4>
              Drop files here or{" "}
              <span className="browse-link">browse</span>
            </h4>
            <p>Upload PDFs, images, and documents to your knowledge base</p>
            <div className="upload-formats">
              <span className="format-badge">PDF</span>
              <span className="format-badge">PNG</span>
              <span className="format-badge">JPG</span>
              <span className="format-badge">DOCX</span>
              <span className="format-badge">TXT</span>
              <span className="format-badge">CSV</span>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,.doc,.docx,.txt,.csv"
            style={{ display: "none" }}
            onChange={(e) => {
              const files = Array.from(e.target.files);
              if (files.length) handleFilesSelected(files);
            }}
          />
        </div>
      </div>
    </div>
  );
}
