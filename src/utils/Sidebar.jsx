import {
  Sparkles,
  Plus,
  PanelLeftClose,
  Upload,
  Layers,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { getFileIcon, getFileIconClass, formatFileSize } from "./helpers";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  documents,
  removeDocument,
  clearChat,
  setShowUploadModal,
  theme,
  setTheme,
}) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "" : "collapsed"}`}>
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Sparkles size={18} />
        </div>
        <div className="sidebar-brand">
          <h1>NexusRAG</h1>
          <span>Multimodal Intelligence</span>
        </div>
        <button className="sidebar-toggle" onClick={() => setSidebarOpen(false)}>
          <PanelLeftClose size={18} />
        </button>
      </div>

      {/* New Chat */}
      <button className="new-chat-btn" onClick={clearChat}>
        <Plus size={16} />
        New Chat
      </button>

      {/* Section Title */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Knowledge Base</div>
      </div>

      {/* Documents List */}
      <div className="documents-list">
        {documents.length === 0 ? (
          <div className="empty-docs">
            <div className="empty-docs-icon">
              <Layers size={22} />
            </div>
            <p>
              No documents yet.
              <br />
              Upload PDFs, images, or files to build your knowledge base.
            </p>
          </div>
        ) : (
          documents.map((doc) => (
            <div key={doc.id} className="document-item">
              <div className={`doc-icon ${getFileIconClass(doc.type)}`}>
                {getFileIcon(doc.type)}
              </div>
              <div className="doc-info">
                <div className="doc-name">{doc.name}</div>
                <div className="doc-meta">
                  <span className={`doc-status ${doc.status}`} />
                  <span>
                    {doc.status === "processing"
                      ? "Processing..."
                      : formatFileSize(doc.size)}
                  </span>
                </div>
              </div>
              <button
                className="doc-remove"
                onClick={() => removeDocument(doc.id)}
              >
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Upload Button */}
      <button
        className="new-chat-btn"
        style={{
          margin: "0 16px 8px",
          background: "var(--bg-tertiary)",
          color: "var(--text-secondary)",
          boxShadow: "none",
        }}
        onClick={() => setShowUploadModal(true)}
      >
        <Upload size={16} />
        Upload Documents
      </button>

      {/* Footer */}
      <div className="sidebar-footer">
        <button
          className="theme-toggle"
          onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <span className="sidebar-footer-text">
          {documents.length} document{documents.length !== 1 ? "s" : ""} indexed
        </span>
      </div>
    </aside>
  );
}
