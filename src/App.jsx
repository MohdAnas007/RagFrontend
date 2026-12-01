import { useEffect, useRef, useState } from "react";
import "./App.css";
import Sidebar from "./utils/Sidebar";
import TopBar from "./utils/TopBar";
import WelcomeScreen from "./utils/WelcomeScreen";
import ChatInput from "./utils/ChatInput";
import MessageBubble from "./utils/MessageBubble";
import TypingIndicator from "./utils/TypingIndicator";
import SourcePanel from "./utils/SourcePanel";
import UploadModal from "./utils/UploadModal";
import DragOverlay from "./utils/DragOverlay";
import UploadToast from "./utils/UploadToast";
import { uploadDocument, queryDocuments } from "./utils/api";
import {
  isDocumentFile,
  createAttachment,
  getFileExtension,
} from "./utils/fileUtils";
import { formatTime, getErrorMessage } from "./utils/chatUtils";

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [uploadQueue, setUploadQueue] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sourcePanel, setSourcePanel] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("nexus-theme") || "dark"
  );

  const chatAreaRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("nexus-theme", theme);
  }, [theme]);

  useEffect(() => {
    chatAreaRef.current?.scrollTo({
      top: chatAreaRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  useEffect(() => {
    const handleDragEnter = (event) => {
      if (event.dataTransfer?.types?.includes("Files")) setIsDragging(true);
    };
    const handleDragLeave = (event) => {
      if (event.relatedTarget === null) setIsDragging(false);
    };
    window.addEventListener("dragenter", handleDragEnter);
    window.addEventListener("dragleave", handleDragLeave);
    return () => {
      window.removeEventListener("dragenter", handleDragEnter);
      window.removeEventListener("dragleave", handleDragLeave);
    };
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 150)}px`;
  }, [inputValue]);

  function clearChat() {
    setMessages([]);
    setAttachedFiles([]);
    setInputValue("");
  }

  function removeDocument(id) {
    setDocuments((current) => current.filter((doc) => doc.id !== id));
  }

  async function handleFilesSelected(files) {
    const validFiles = Array.from(files).filter(isDocumentFile);
    if (!validFiles.length) {
      alert("Please upload a PDF, Word, text, or CSV document.");
      return;
    }

    setShowUploadModal(false);

    for (const file of validFiles) {
      const id = `${Date.now()}-${file.name}`;
      setDocuments((current) => [
        {
          id,
          name: file.name,
          type: file.type || `application/${getFileExtension(file.name)}`,
          size: file.size,
          status: "processing",
        },
        ...current,
      ]);
      setUploadQueue((current) => [
        ...current,
        { id, name: file.name, progress: 20, status: "processing" },
      ]);

      try {
        await uploadDocument(file);
        setDocuments((current) =>
          current.map((doc) =>
            doc.id === id ? { ...doc, status: "ready" } : doc
          )
        );
        setUploadQueue((current) =>
          current.map((item) =>
            item.id === id
              ? { ...item, progress: 100, status: "done" }
              : item
          )
        );
      } catch (error) {
        console.error("Upload failed:", error);
        setDocuments((current) =>
          current.map((doc) =>
            doc.id === id ? { ...doc, status: "error" } : doc
          )
        );
        setUploadQueue((current) =>
          current.filter((item) => item.id !== id)
        );
      }
    }

    setTimeout(() => setUploadQueue([]), 2400);
  }

  function handleAttachFiles(event) {
    const files = Array.from(event.target.files || []).filter(isDocumentFile);
    setAttachedFiles((current) => [
      ...current,
      ...files.map(createAttachment),
    ]);
  }

  async function handleSend(overrideValue) {
    const text = (overrideValue ?? inputValue).trim();
    if (!text || isLoading) return;

    const attachments = attachedFiles;
    setMessages((current) => [
      ...current,
      { role: "user", content: text, attachments, time: new Date() },
    ]);
    setInputValue("");
    setAttachedFiles([]);
    setIsLoading(true);

    if (window.innerWidth < 768) setSidebarOpen(false);

    try {
      const answer = await queryDocuments(text);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: answer,
          time: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Query failed:", error);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: getErrorMessage(error),
          time: new Date(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer?.files || []);
    if (files.length) handleFilesSelected(files);
  }

  return (
    <div
      className="app-layout"
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      {sidebarOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        documents={documents}
        removeDocument={removeDocument}
        clearChat={clearChat}
        setShowUploadModal={setShowUploadModal}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="main-content">
        <TopBar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          messages={messages}
          sourcePanel={sourcePanel}
          setSourcePanel={setSourcePanel}
        />

        <div className="chat-area" ref={chatAreaRef}>
          {messages.length === 0 ? (
            <WelcomeScreen
              setShowUploadModal={setShowUploadModal}
              setInputValue={setInputValue}
              textareaRef={textareaRef}
            />
          ) : (
            <>
              {messages.map((message, index) => (
                <MessageBubble
                  key={`${message.time}-${index}`}
                  msg={message}
                  setSourcePanel={setSourcePanel}
                />
              ))}
              {isLoading && <TypingIndicator />}
            </>
          )}
        </div>

        <ChatInput
          inputValue={inputValue}
          setInputValue={setInputValue}
          attachedFiles={attachedFiles}
          setAttachedFiles={setAttachedFiles}
          onSend={() => handleSend()}
          onAttachFiles={handleAttachFiles}
          textareaRef={textareaRef}
        />
      </main>

      <SourcePanel
        sourcePanel={sourcePanel}
        setSourcePanel={setSourcePanel}
      />
      <UploadModal
        showUploadModal={showUploadModal}
        setShowUploadModal={setShowUploadModal}
        handleFilesSelected={handleFilesSelected}
      />
      <DragOverlay isDragging={isDragging} />
      <UploadToast uploadQueue={uploadQueue} />
    </div>
  );
}
