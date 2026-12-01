import { BookOpen, FileText, FileImage, Eye, X } from "lucide-react";
import { SAMPLE_SOURCES } from "./constants";

export default function SourcePanel({ sourcePanel, setSourcePanel }) {
  if (!sourcePanel) return null;

  return (
    <aside className="source-panel">
      <div className="source-panel-header">
        <BookOpen size={16} />
        <h3>Sources & Citations</h3>
        <button
          className="source-panel-close"
          onClick={() => setSourcePanel(false)}
        >
          <X size={16} />
        </button>
      </div>
      <div className="source-panel-content">
        {SAMPLE_SOURCES.map((src) => (
          <div key={src.id} className="source-card">
            <div className="source-card-header">
              <div className={`source-card-icon ${src.type}`}>
                {src.type === "pdf" ? (
                  <FileText size={13} />
                ) : (
                  <FileImage size={13} />
                )}
              </div>
              <span className="source-card-title">{src.file}</span>
              <span className="source-card-page">{src.page}</span>
            </div>
            <div
              className="source-card-text"
              dangerouslySetInnerHTML={{ __html: src.text }}
            />
            {src.hasImage && (
              <div
                className="source-card-image"
                style={{
                  height: 120,
                  background:
                    "linear-gradient(135deg, var(--accent-light), var(--bg-tertiary))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-tertiary)",
                  fontSize: 12,
                  borderRadius: "var(--radius-sm)",
                  marginTop: 8,
                  border: "1px solid var(--border)",
                }}
              >
                <Eye size={16} style={{ marginRight: 6 }} /> Architecture
                Diagram Preview
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
