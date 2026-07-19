import React from "react";

const UploadPanel = ({
  namespace,
  selectedFile,
  uploading,
  uploadStatus,
  onNamespaceChange,
  onFileChange,
  onUpload,
}) => {
  return (
    <div className="shrink-0 border-b border-[#2d3139] bg-[#11141b]/85 backdrop-blur px-4 py-4">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 md:flex-row md:items-center">
        <input
          type="text"
          value={namespace}
          onChange={(e) => onNamespaceChange(e.target.value)}
          placeholder="Namespace"
          className="h-11 rounded-xl border border-[#3f4451] bg-[#1a1d24] px-4 text-sm text-white outline-none transition focus:border-blue-500"
        />
        <label className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-dashed border-[#3f4451] bg-[#1a1d24] px-4 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white">
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          />
          {selectedFile ? selectedFile.name : "Choose PDF"}
        </label>
        <button
          type="button"
          onClick={onUpload}
          disabled={!selectedFile || uploading}
          className={`h-11 rounded-xl px-4 text-sm font-semibold transition ${
            selectedFile && !uploading
              ? "bg-blue-600 text-white hover:bg-blue-500"
              : "bg-[#2d3139] text-gray-500"
          }`}
        >
          {uploading ? "Uploading..." : "Upload to Pinecone"}
        </button>
      </div>
      <div className="mx-auto mt-2 w-full max-w-3xl text-xs text-gray-400">
        Active namespace: <span className="text-gray-200">{namespace || "default"}</span>
        {uploadStatus ? <span className="ml-3 text-blue-300">{uploadStatus}</span> : null}
      </div>
    </div>
  );
};

export default UploadPanel;
