import { Sparkles } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <div
        className="message-avatar"
        style={{
          background: "linear-gradient(135deg, var(--accent), #a78bfa)",
          color: "white",
          width: 34,
          height: 34,
          borderRadius: "var(--radius-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Sparkles size={16} />
      </div>
      <div className="typing-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
