import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMessageSquare } from "react-icons/fi";

export const HomePage: React.FC = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-between overflow-x-hidden bg-slate-950 text-slate-100 antialiased selection:bg-violet-500/30">
      
      {/* Background Decorators */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[600px] w-full max-w-7xl -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-600/10 to-transparent blur-[140px]" />
        <div 
          className="absolute inset-0 opacity-[0.015] [mask-image:radial-gradient(ellipse_at_top,white,transparent_75%)]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), 
                              linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* Navbar */}
      <header className="relative z-20 w-full max-w-7xl px-6 sm:px-8 lg:px-12 py-5 md:py-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-200 group-hover:border-violet-500/30 group-hover:bg-violet-500/10">
            <FiMessageSquare className="h-5 w-5 text-violet-400 transition-colors group-hover:text-violet-300" />
          </div>
          <span className="text-lg font-semibold tracking-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
            AuraChat
          </span>
        </Link>

        {/* Improved Navigation Buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/login"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-400 transition-all duration-200 hover:bg-white/5 hover:text-white"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="group flex items-center gap-1.5 rounded-xl border border-white/10 bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-white/5 transition-all duration-200 hover:bg-slate-100 active:scale-95 whitespace-nowrap"
          >
            Get Started
            <FiArrowRight className="h-3.5 w-3.5 text-slate-950 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-7xl flex-1 px-6 sm:px-8 lg:px-12 py-12 md:py-20 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8 xl:gap-16 items-center">
        
        {/* Left Column */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          
          {/* Feature Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-violet-500/20 bg-violet-500/5 px-3.5 py-1.5 text-xs font-medium text-violet-300 backdrop-blur-md">
            <span className="mr-2 flex h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
            Realtime messaging platform
          </div>

          {/* Value Proposition Title */}
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl leading-tight">
            Chat with your team{" "}
            <span className="block sm:inline bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              instantly
            </span>
          </h1>

          {/* Brief Explainer Text */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Minimal, blazing fast, and strictly secure communication architecture built for high-velocity teams and modern creators.
          </p>

          {/* Hero Content Action Blocks */}
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/register"
              className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:opacity-95 active:scale-98"
            >
              Get Started
              <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3.5 font-semibold text-slate-300 backdrop-blur-md transition-all hover:bg-white/5 hover:text-white"
            >
              Learn More
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 border-t border-white/5 pt-8 w-full max-w-lg lg:max-w-none">
            <div>
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">10ms</p>
              <p className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">Latency</p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">99.9%</p>
              <p className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">Uptime</p>
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">E2EE</p>
              <p className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">Protection</p>
            </div>
          </div>
        </div>

        {/* Right Column (Mockup Container) */}
        <div className="relative w-full max-w-md mx-auto lg:col-span-5 lg:max-w-none flex justify-center lg:justify-end">
          <div className="absolute inset-0 max-w-md rounded-[2.5rem] bg-gradient-to-tr from-violet-500/10 to-indigo-500/5 blur-2xl lg:right-0" aria-hidden="true" />

          {/* Glassmorphic Shell */}
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-5 shadow-2xl backdrop-blur-xl">
            
            {/* Mock Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white shadow-inner">
                    JD
                  </div>
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-emerald-500" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">Julia Dev</h3>
                  <p className="text-xs text-slate-500">Active now</p>
                </div>
              </div>

              <div className="flex gap-1.5 opacity-60">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
              </div>
            </div>

            {/* Conversation Timeline */}
            <div className="space-y-4 py-6">
              <div className="flex">
                <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-white/5 border border-white/5 px-4 py-2.5 text-sm text-slate-300 leading-relaxed">
                  The new interactive dashboard looks stunning.
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-none bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm text-white shadow-md shadow-violet-950/20 leading-relaxed">
                  Thanks! The spring physics make it look much smoother now.
                </div>
              </div>

              <div className="flex items-center gap-2 pl-1 text-xs text-slate-500">
                <div className="flex gap-1 items-center h-3">
                  <span className="h-1 w-1 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.3s]" />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.15s]" />
                  <span className="h-1 w-1 animate-bounce rounded-full bg-slate-500" />
                </div>
                Julia is typing
              </div>
            </div>

            {/* Input Interface */}
            <div className="flex gap-2 border-t border-white/5 pt-4">
              <div className="flex h-10 flex-1 items-center rounded-xl border border-white/5 bg-slate-950/40 px-3.5 text-sm text-slate-500 select-none">
                Type a message...
              </div>
              <button 
                type="button" 
                aria-label="Send message"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm transition-transform hover:scale-[1.03] active:scale-95"
              >
                <FiArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* Decorative Spacer */}
      <footer className="w-full py-4 opacity-0" aria-hidden="true" />
    </div>
  );
};