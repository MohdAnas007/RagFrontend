import { useState } from "react";
import { Sparkles, FileText, FileImage, Copy, Check } from "lucide-react";
import { formatTime, copyText } from "./chatUtils";

export default function MessageBubble({ msg, setSourcePanel }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await copyText(msg.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  return (
    <div className={`message ${msg.role}${msg.isError ? " error" : ""}`}>
      <div className="message-avatar">
        {msg.role === "assistant" ? <Sparkles size={16} /> : "Y"}
      </div>
      <div className="message-content">
        {/* Attachments */}
        {msg.attachments?.length > 0 && (
          <div className="message-attachments">
            {msg.attachments.map((att, i) => (
              <div key={i} className="attachment-thumb">
                {att.preview ? (
                  <img src={att.preview} alt={att.name} />
                ) : (
                  <div className="file-thumb">
                    <FileText size={20} />
                    <span>{att.name}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Bubble */}
        <div className="message-bubble">
          {msg.content.split("\n").map((line, i) => (
            <span key={i}>
              {line.startsWith("**") && line.endsWith("**") ? (
                <strong>{line.slice(2, -2)}</strong>
              ) : line.startsWith("1.") ||
                line.startsWith("2.") ||
                line.startsWith("3.") ? (
                <span style={{ display: "block", paddingLeft: "8px" }}>
                  {line}
                </span>
              ) : (
                line
              )}
              {i < msg.content.split("\n").length - 1 && <br />}
            </span>
          ))}
        </div>

        {msg.role === "assistant" && !msg.isError && (
          <button className="copy-message-btn" onClick={handleCopy}>
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}

        {/* Sources */}
        {msg.sources?.length > 0 && (
          <div className="message-sources">
            {msg.sources.map((src) => (
              <button
                key={src.id}
                className="source-chip"
                onClick={() => setSourcePanel(true)}
              >
                {src.type === "pdf" ? (
                  <FileText size={11} />
                ) : (
                  <FileImage size={11} />
                )}
                {src.file} · {src.page}
              </button>
            ))}
          </div>
        )}

        <div className="message-time">{formatTime(msg.time)}</div>
      </div>
    </div>
  );
}
