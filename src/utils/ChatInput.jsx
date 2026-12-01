import { useRef } from "react";
import {
  Paperclip,
  Image as ImageIcon,
  FileText,
  X,
  Send,
} from "lucide-react";

export default function ChatInput({
  inputValue,
  setInputValue,
  attachedFiles,
  setAttachedFiles,
  onSend,
  onAttachFiles,
  textareaRef,
}) {
  const attachInputRef = useRef(null);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  function removeAttached(index) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleFileChange(e) {
    onAttachFiles(e);
    // Reset so the same file can be re-selected
    e.target.value = "";
  }

  return (
    <div className="input-area">
      <div className="input-wrapper">
        {/* Attached files strip */}
        {attachedFiles.length > 0 && (
          <div className="input-files">
            {attachedFiles.map((f, i) => (
              <div key={i} className="input-file-chip">
                {f.type.startsWith("image/") ? (
                  <div className="input-file-thumb">
                    <img src={URL.createObjectURL(f)} alt="" />
                  </div>
                ) : (
                  <FileText size={14} />
                )}
                <span>{f.name}</span>
                <button
                  className="remove-file"
                  onClick={() => removeAttached(i)}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input box */}
        <div className="input-box">
          <div className="input-actions">
            <button
              className="input-action-btn"
              onClick={() => attachInputRef.current?.click()}
              title="Attach file"
            >
              <Paperclip size={18} />
            </button>
            <button
              className="input-action-btn"
              onClick={() => attachInputRef.current?.click()}
              title="Attach image"
            >
              <ImageIcon size={18} />
            </button>
          </div>
          <textarea
            ref={textareaRef}
            className="input-field"
            placeholder="Ask anything about your documents..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            className="send-btn"
            onClick={onSend}
            disabled={!inputValue.trim() && attachedFiles.length === 0}
          >
            <Send size={16} />
          </button>
        </div>

        {/* Hidden file input */}
        <input
          ref={attachInputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.gif,.webp,.doc,.docx,.txt,.csv"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <div className="input-hint">
          Press <kbd>Enter</kbd> to send · <kbd>Shift + Enter</kbd> for new line
          · Drag & drop files anywhere
        </div>
      </div>
    </div>
  );
}
