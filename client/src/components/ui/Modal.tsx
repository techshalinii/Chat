import React, { useEffect } from "react";
import {
  X,
} from "lucide-react";

import { cn } from "@/utils/cn";

interface ModalProps {
  isOpen: boolean;

  onClose: () => void;

  title?: string;

  children: React.ReactNode;

  className?: string;

  showCloseButton?: boolean;
}

export const Modal: React.FC<
  ModalProps
> = ({
  isOpen,
  onClose,
  title,
  children,
  className,
  showCloseButton = true,
}) => {
  // Close on ESC
  useEffect(() => {
    const handleEscape = (
      e: KeyboardEvent
    ) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener(
        "keydown",
        handleEscape
      );

      document.body.style.overflow =
        "hidden";
    }

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );

      document.body.style.overflow =
        "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
      />

      {/* Modal */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-2xl backdrop-blur-2xl transition-all duration-300 dark:border-white/5 dark:bg-slate-950/90",
          
          // Responsive widths
          "max-h-[90vh] max-w-lg",

          className
        )}
      >
        
        {/* Glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="absolute bottom-[-40px] left-[-40px] h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        {/* Header */}
        {(title || showCloseButton) && (
          <div className="relative z-10 flex items-center justify-between border-b border-slate-200/70 px-6 py-5 dark:border-white/5">
            
            {/* Title */}
            {title ? (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {title}
                </h2>
              </div>
            ) : (
              <div />
            )}

            {/* Close */}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 max-h-[calc(90vh-80px)] overflow-y-auto px-6 py-6">
          {children}
        </div>
      </div>
    </div>
  );
};