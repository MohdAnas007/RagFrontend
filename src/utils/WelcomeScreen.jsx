import { Brain, Upload, BarChart3, Layers } from "lucide-react";

export default function WelcomeScreen({
  setShowUploadModal,
  setInputValue,
  textareaRef,
}) {
  return (
    <div className="welcome">
      <div className="welcome-icon">
        <Brain size={36} />
      </div>
      <h2>What can I help you discover?</h2>
      <p>
        Upload documents, images, and files to build your knowledge base. Then
        ask questions and get intelligent answers with source citations.
      </p>
      <div className="welcome-cards">
        <div
          className="welcome-card"
          onClick={() => setShowUploadModal(true)}
        >
          <div className="welcome-card-icon">
            <Upload size={20} />
          </div>
          <h4>Upload Files</h4>
          <p>PDFs, images, documents</p>
        </div>
        <div
          className="welcome-card"
          onClick={() => {
            setInputValue("Summarize the key findings from my documents");
            textareaRef.current?.focus();
          }}
        >
          <div className="welcome-card-icon">
            <BarChart3 size={20} />
          </div>
          <h4>Summarize</h4>
          <p>Get key insights fast</p>
        </div>
        <div
          className="welcome-card"
          onClick={() => {
            setInputValue("Compare the approaches discussed in my documents");
            textareaRef.current?.focus();
          }}
        >
          <div className="welcome-card-icon">
            <Layers size={20} />
          </div>
          <h4>Compare</h4>
          <p>Analyze across sources</p>
        </div>
      </div>
    </div>
  );
}
