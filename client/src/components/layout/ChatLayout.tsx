import React from "react";

interface ChatLayoutProps {
  children: React.ReactNode;
}

export const ChatLayout: React.FC<
  ChatLayoutProps
> = ({ children }) => {
  return (
    <div className="relative flex h-screen flex-1 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-[#0f172a] dark:to-slate-950">
      
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        {/* Top Glow */}
        <div className="absolute left-[-120px] top-[-120px] h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-3xl" />

        {/* Bottom Glow */}
        <div className="absolute bottom-[-140px] right-[-140px] h-[320px] w-[320px] rounded-full bg-indigo-500/10 blur-3xl" />

        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden">
        
        {/* Chat Container */}
        <div className="flex h-full flex-1 overflow-hidden rounded-none border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-2xl dark:border-white/5 dark:bg-white/[0.03] sm:m-3 sm:rounded-3xl lg:m-5">
          
          {/* Inner Content */}
          <div className="flex h-full w-full flex-col overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};