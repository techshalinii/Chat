import React, {
  useEffect,
  useRef,
  useState,
} from "react";

interface TooltipProps {
  content: string;

  children: React.ReactNode;

  position?:
    | "top"
    | "bottom"
    | "left"
    | "right";

  delay?: number;
}

export const Tooltip: React.FC<
  TooltipProps
> = ({
  content,
  children,
  position = "top",
  delay = 120,
}) => {
  const [isVisible, setIsVisible] =
    useState(false);

  // FIXED
  const timeoutRef =
    useRef<
      ReturnType<typeof setTimeout> | null
    >(null);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setIsVisible(false);
  };

  const positionClasses = {
    top: {
      tooltip:
        "bottom-full left-1/2 mb-3 -translate-x-1/2",

      arrow:
        "left-1/2 top-full -translate-x-1/2 border-l-transparent border-r-transparent border-t-slate-900 dark:border-t-slate-800",
    },

    bottom: {
      tooltip:
        "top-full left-1/2 mt-3 -translate-x-1/2",

      arrow:
        "left-1/2 bottom-full -translate-x-1/2 border-l-transparent border-r-transparent border-b-slate-900 dark:border-b-slate-800",
    },

    left: {
      tooltip:
        "right-full top-1/2 mr-3 -translate-y-1/2",

      arrow:
        "left-full top-1/2 -translate-y-1/2 border-b-transparent border-t-transparent border-l-slate-900 dark:border-l-slate-800",
    },

    right: {
      tooltip:
        "left-full top-1/2 ml-3 -translate-y-1/2",

      arrow:
        "right-full top-1/2 -translate-y-1/2 border-b-transparent border-t-transparent border-r-slate-900 dark:border-r-slate-800",
    },
  };

  return (
    <div className="relative inline-flex">
      
      {/* Trigger */}
      <div
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        className="inline-flex"
      >
        {children}
      </div>

      {/* Tooltip */}
      <div
        className={`pointer-events-none absolute z-50 transition-all duration-200 ${
          positionClasses[position].tooltip
        } ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-1 opacity-0"
        }`}
      >
        
        <div className="relative">
          
          {/* Tooltip Box */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 px-3 py-2 text-xs font-medium tracking-wide text-white shadow-2xl backdrop-blur-xl dark:bg-slate-800/95">
            
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-500/10 to-indigo-500/10" />

            {/* Content */}
            <span className="relative z-10 whitespace-nowrap">
              {content}
            </span>
          </div>

          {/* Arrow */}
          <div
            className={`absolute h-0 w-0 border-[6px] ${positionClasses[position].arrow}`}
          />
        </div>
      </div>
    </div>
  );
};