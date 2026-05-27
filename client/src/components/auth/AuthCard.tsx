import React from "react";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const AuthCard: React.FC<AuthCardProps> = ({ title, subtitle, children }) => {
  return (
    <div className="backdrop-blur-xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 space-y-6 shadow-2xl transition-all duration-300">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
        {subtitle && <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
};
