import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<
  AuthLayoutProps
> = ({ children }) => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 py-10 transition-colors duration-300 dark:from-slate-950 dark:via-[#0f172a] dark:to-slate-950 sm:px-6 lg:px-8">
      
      {/* Background Mesh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        
        {/* Top Glow */}
        <div className="absolute left-[-120px] top-[-120px] h-[340px] w-[340px] rounded-full bg-violet-500/15 blur-3xl" />

        {/* Bottom Glow */}
        <div className="absolute bottom-[-140px] right-[-140px] h-[360px] w-[360px] rounded-full bg-indigo-500/15 blur-3xl" />

        {/* Center Glow */}
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Noise Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.04)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.02)_100%)]" />
      </div>

      {/* Decorative Orbs */}
      <div className="pointer-events-none absolute left-[10%] top-[18%] hidden h-24 w-24 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl dark:bg-white/[0.03] lg:block" />

      <div className="pointer-events-none absolute bottom-[14%] right-[12%] hidden h-32 w-32 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl dark:bg-white/[0.03] lg:block" />

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-md">
        
        {/* Floating Card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/75 shadow-2xl backdrop-blur-3xl dark:border-white/5 dark:bg-white/[0.04]">
          
          {/* Card Glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="absolute bottom-[-40px] left-[-40px] h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>

          {/* Inner Border */}
          <div className="absolute inset-[1px] rounded-[calc(2rem-1px)] border border-white/10 dark:border-white/[0.03]" />

          {/* Content */}
          <div className="relative z-10 p-6 sm:p-8">
            {children}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Secure authentication experience with
            modern UI and seamless accessibility.
          </p>
        </div>
      </div>
    </div>
  );
};