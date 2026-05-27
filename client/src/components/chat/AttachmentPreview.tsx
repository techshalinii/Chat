import React from "react";
import {
  FileText,
  Image as ImageIcon,
  File,
  X,
} from "lucide-react";

interface AttachmentPreviewProps {
  file: File;
  onRemove: () => void;
}

export const AttachmentPreview: React.FC<
  AttachmentPreviewProps
> = ({ file, onRemove }) => {
  const isImage = file.type.startsWith("image/");

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700">
      
      {/* Left Content */}
      <div className="flex min-w-0 items-center gap-3">
        
        {/* File Icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
          {isImage ? (
            <ImageIcon
              size={20}
              className="text-slate-600 dark:text-slate-300"
            />
          ) : file.type.includes("pdf") ? (
            <FileText
              size={20}
              className="text-slate-600 dark:text-slate-300"
            />
          ) : (
            <File
              size={20}
              className="text-slate-600 dark:text-slate-300"
            />
          )}
        </div>

        {/* File Info */}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
            {file.name}
          </p>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {formatFileSize(file.size)}
          </p>
        </div>
      </div>

      {/* Remove Button */}
      <button
        type="button"
        onClick={onRemove}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition-all duration-200 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-950/30"
      >
        <X size={16} />
      </button>
    </div>
  );
};