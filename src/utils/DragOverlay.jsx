import { Upload } from "lucide-react";

export default function DragOverlay({ isDragging }) {
  if (!isDragging) return null;

  return (
    <div className="drop-overlay">
      <div className="drop-zone">
        <div className="drop-zone-icon">
          <Upload size={28} />
        </div>
        <h3>Drop files here</h3>
        <p>PDFs, images, and documents supported</p>
      </div>
    </div>
  );
}
