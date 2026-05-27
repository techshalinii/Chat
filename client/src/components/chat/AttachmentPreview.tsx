import React from "react";

interface AttachmentPreviewProps {
  file: File;
  onRemove: () => void;
}

export const AttachmentPreview: React.FC<AttachmentPreviewProps> = ({ file, onRemove }) => {
  return (
    <div className="bg-gray-100 rounded p-3 flex items-center justify-between">
      <span className="text-sm text-gray-700">{file.name}</span>
      <button onClick={onRemove} className="text-red-600 hover:text-red-700">
        ✕
      </button>
    </div>
  );
};
