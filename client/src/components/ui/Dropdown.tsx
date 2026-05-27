import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ChevronDown,
  Check,
} from "lucide-react";

interface DropdownOption {
  label: string;
  value: string;
  onClick: () => void;
  icon?: React.ReactNode;
  danger?: boolean;
}

interface DropdownProps {
  trigger: React.ReactNode;
  options: DropdownOption[];
}

export const Dropdown: React.FC<
  DropdownProps
> = ({ trigger, options }) => {
  const [isOpen, setIsOpen] =
    useState(false);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative inline-block"
    >
      {/* Trigger */}
      <button
        type="button"
        onClick={() =>
          setIsOpen(!isOpen)
        }
        className="group flex items-center gap-2 rounded-2xl transition-all duration-200"
      >
        {trigger}

        <ChevronDown
          size={16}
          className={`text-slate-400 transition-transform duration-200 ${
            isOpen
              ? "rotate-180"
              : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 top-full z-50 mt-3 w-56 origin-top-right overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-2xl backdrop-blur-2xl transition-all duration-200 dark:border-white/5 dark:bg-slate-950/90 ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        
        {/* Header */}
        <div className="border-b border-slate-200/70 px-4 py-3 dark:border-white/5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            Options
          </p>
        </div>

        {/* Options */}
        <div className="p-2">
          
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                option.onClick();
                setIsOpen(false);
              }}
              className={`group flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition-all duration-200 ${
                option.danger
                  ? "text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.05]"
              }`}
            >
              
              {/* Left */}
              <div className="flex items-center gap-3">
                
                {/* Icon */}
                {option.icon && (
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 ${
                      option.danger
                        ? "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                        : "bg-slate-100 text-slate-600 dark:bg-white/[0.05] dark:text-slate-300"
                    }`}
                  >
                    {option.icon}
                  </div>
                )}

                {/* Label */}
                <span className="text-sm font-medium">
                  {option.label}
                </span>
              </div>

              {/* Hover Check */}
              <Check
                size={16}
                className="opacity-0 transition-all duration-200 group-hover:opacity-100"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};