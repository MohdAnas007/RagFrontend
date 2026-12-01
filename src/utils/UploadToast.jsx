import { CheckCircle2, Loader2 } from "lucide-react";

export default function UploadToast({ uploadQueue }) {
  if (uploadQueue.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 100,
        right: 24,
        width: 300,
        zIndex: 30,
      }}
    >
      {uploadQueue.map((u) => (
        <div
          key={u.id}
          className="upload-progress-item"
          style={{
            marginBottom: 8,
            boxShadow: "var(--shadow-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            className="upload-progress-icon"
            style={{
              background:
                u.status === "done"
                  ? "var(--success-light)"
                  : "var(--accent-light)",
              color:
                u.status === "done" ? "var(--success)" : "var(--accent)",
            }}
          >
            {u.status === "done" ? (
              <CheckCircle2 size={16} />
            ) : (
              <Loader2
                size={16}
                style={{ animation: "spin 1s linear infinite" }}
              />
            )}
          </div>
          <div className="upload-progress-info">
            <div className="upload-progress-name">{u.name}</div>
            <div className="upload-progress-bar">
              <div
                className="upload-progress-fill"
                style={{ width: `${u.progress}%` }}
              />
            </div>
          </div>
          <span className="upload-progress-status">
            {u.status === "done" ? "Done" : `${u.progress}%`}
          </span>
        </div>
      ))}
    </div>
  );
}
