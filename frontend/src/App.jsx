import React from "react";
import { useAssistantController } from "./controllers/useAssistantController";
import Sidebar from "./components/Sidebar";
import Chathistory from "./components/Chathistory";
import Chatbox from "./components/Chatbox";
import UploadPanel from "./components/UploadPanel";

function App() {
  const {
    messages,
    loading,
    uploading,
    namespace,
    selectedFile,
    uploadStatus,
    setNamespace,
    setSelectedFile,
    handleSendMessage,
    handleUpload,
  } = useAssistantController();

  return (
    <div className="flex h-screen w-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--accent)] selection:text-white overflow-hidden">
      <Sidebar namespace={namespace} />

      <div className="flex-1 flex flex-col h-full relative min-w-0">
        <UploadPanel
          namespace={namespace}
          selectedFile={selectedFile}
          uploading={uploading}
          uploadStatus={uploadStatus}
          onNamespaceChange={setNamespace}
          onFileChange={setSelectedFile}
          onUpload={handleUpload}
        />

        <Chathistory messages={messages} loading={loading} />
        <Chatbox onSendMessage={handleSendMessage} loading={loading} />
      </div>
    </div>
  );
}

export default App;
