import React from "react";
import { Loader2 } from "lucide-react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";

  fullScreen?: boolean;

  text?: string;
}

export const Loader: React.FC<
  LoaderProps
> = ({
  size = "md",
  fullScreen = false,
  text,
}) => {
  const sizeClasses = {
    sm: {
      spinner: "h-5 w-5",
      ring: "h-10 w-10",
      text: "text-sm",
    },

    md: {
      spinner: "h-8 w-8",
      ring: "h-16 w-16",
      text: "text-base",
    },

    lg: {
      spinner: "h-12 w-12",
      ring: "h-24 w-24",
      text: "text-lg",
    },
  };

  const content = (
    <div className="flex flex-col items-center justify-center">
      
      {/* Loader */}
      <div className="relative flex items-center justify-center">
        
        {/* Glow */}
        <div
          className={`absolute rounded-full bg-violet-500/20 blur-2xl ${sizeClasses[size].ring}`}
        />

        {/* Outer Ring */}
        <div
          className={`absolute rounded-full border border-violet-500/20 ${sizeClasses[size].ring}`}
        />

        {/* Spinner */}
        <div className="relative flex items-center justify-center rounded-full bg-white/80 shadow-xl backdrop-blur-2xl dark:bg-slate-950/80">
          
          <Loader2
            className={`animate-spin text-violet-600 dark:text-violet-400 ${sizeClasses[size].spinner}`}
          />
        </div>
      </div>

      {/* Text */}
      {text && (
        <p
          className={`mt-5 animate-pulse font-medium tracking-tight text-slate-600 dark:text-slate-300 ${sizeClasses[size].text}`}
        >
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-2xl dark:bg-slate-950/80">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-10">
      {content}
    </div>
  );
};