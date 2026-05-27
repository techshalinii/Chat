import React from "react";
import { User } from "lucide-react";

import { cn } from "@/utils/cn";

interface AvatarProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  online?: boolean;
}

export const Avatar: React.FC<
  AvatarProps
> = ({
  src,
  alt,
  size = "md",
  className,
  online = false,
}) => {
  const sizeClasses = {
    sm: {
      container: "h-8 w-8",
      icon: "h-4 w-4",
      status: "h-2.5 w-2.5",
    },
    md: {
      container: "h-10 w-10",
      icon: "h-5 w-5",
      status: "h-3 w-3",
    },
    lg: {
      container: "h-14 w-14",
      icon: "h-6 w-6",
      status: "h-4 w-4",
    },
    xl: {
      container: "h-20 w-20",
      icon: "h-8 w-8",
      status: "h-5 w-5",
    },
  };

  const initials = alt
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative shrink-0",
        className
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/10",
          sizeClasses[size].container
        )}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white">
            
            {initials ? (
              <span
                className={cn(
                  "font-bold tracking-wide",
                  size === "sm" &&
                    "text-[10px]",
                  size === "md" &&
                    "text-xs",
                  size === "lg" &&
                    "text-sm",
                  size === "xl" &&
                    "text-lg"
                )}
              >
                {initials}
              </span>
            ) : (
              <User
                className={cn(
                  sizeClasses[size].icon
                )}
              />
            )}
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      {/* Online Indicator */}
      {online && (
        <div
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-2 border-white bg-emerald-500 shadow-md dark:border-slate-950",
            sizeClasses[size].status
          )}
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
        </div>
      )}
    </div>
  );
};