import { PanelLeftOpen, BookOpen, Search } from "lucide-react";

export default function TopBar({
  sidebarOpen,
  setSidebarOpen,
  messages,
  sourcePanel,
  setSourcePanel,
}) {
  return (
    <div className="topbar">
      {!sidebarOpen && (
        <button className="topbar-toggle" onClick={() => setSidebarOpen(true)}>
          <PanelLeftOpen size={18} />
        </button>
      )}
      <div className="topbar-title">
        <h2>Chat</h2>
        <span>
          {messages.length > 0
            ? `${messages.length} message${messages.length !== 1 ? "s" : ""}`
            : "Start a conversation"}
        </span>
      </div>
      <div className="model-badge">
        <span className="dot" />
        RAG Engine
      </div>
      <div className="topbar-actions">
        <button
          className="topbar-btn"
          onClick={() => setSourcePanel(!sourcePanel)}
          title="Toggle Sources"
        >
          <BookOpen size={18} />
        </button>
        <button className="topbar-btn" title="Search Messages">
          <Search size={18} />
        </button>
      </div>
    </div>
  );
}
