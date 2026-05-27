import React from "react";
import { Link } from "react-router-dom";
import { FiMessageSquare, FiArrowRight, FiZap } from "react-icons/fi";

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col font-sans transition-colors duration-300">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[45rem] h-[45rem] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Sleek Navigation Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
            <FiMessageSquare className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            AuraChat
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link 
            to="/login" 
            className="px-4.5 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link 
            to="/register" 
            className="px-5 py-2.5 text-sm font-semibold bg-white text-slate-950 rounded-xl hover:bg-slate-100 active:scale-[0.98] transition-all shadow-md shadow-white/5"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-12 gap-16 items-center w-full">
        {/* Left Column: Copy & Actions */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400">
            <FiZap className="w-3.5 h-3.5" />
            <span>Next-Generation Realtime Chat</span>
          </div>
          
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Connect instantly. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              Share freely.
            </span>
          </h2>
          
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
            Experience ultra-fast real-time messaging, secure end-to-end file sharing, and sleek interface customization tailored for creative teams.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link 
              to="/register" 
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-blue-500/15 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              <span>Create Free Account</span>
              <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/login" 
              className="px-8 py-4 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-slate-200 hover:text-white rounded-2xl font-semibold active:scale-[0.98] transition-all flex items-center justify-center"
            >
              Learn More
            </Link>
          </div>

          {/* Bullet trust list */}
          <div className="pt-8 border-t border-slate-900 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
            <div className="flex flex-col items-center lg:items-start space-y-1">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">100%</span>
              <span className="text-xs text-slate-500">Secure Encrypted</span>
            </div>
            <div className="flex flex-col items-center lg:items-start space-y-1">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">10ms</span>
              <span className="text-xs text-slate-500">Socket Latency</span>
            </div>
            <div className="flex flex-col items-center lg:items-start space-y-1">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">24/7</span>
              <span className="text-xs text-slate-500">Server Uptime</span>
            </div>
          </div>
        </div>

        {/* Right Column: Chat Mockup UI */}
        <div className="lg:col-span-5 relative w-full max-w-md mx-auto">
          {/* Decorative halo around mockup */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-3xl blur-2xl opacity-10 pointer-events-none" />
          
          {/* Glass Card Mockup */}
          <div className="relative border border-slate-800/80 bg-slate-900/60 backdrop-blur-xl rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm text-white shadow-md">
                    JD
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Julia Dev</h4>
                  <span className="text-xs text-slate-500">Active now</span>
                </div>
              </div>
              <div className="flex space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              </div>
            </div>

            {/* Mock Messages */}
            <div className="space-y-3.5 h-64 overflow-y-auto pr-1">
              <div className="flex items-end space-x-2">
                <div className="w-7.5 h-7.5 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                  JD
                </div>
                <div className="max-w-[75%] bg-slate-800 text-slate-100 rounded-2xl rounded-bl-sm p-3 text-xs leading-relaxed">
                  Hey! Did you check out the new design system we built?
                </div>
              </div>

              <div className="flex items-end justify-end">
                <div className="max-w-[75%] bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl rounded-br-sm p-3 text-xs leading-relaxed shadow-md shadow-blue-600/10">
                  Yes, it looks incredibly smooth. Typing responsiveness is under 10ms!
                </div>
              </div>

              <div className="flex items-end space-x-2">
                <div className="w-7.5 h-7.5 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                  JD
                </div>
                <div className="max-w-[75%] bg-slate-800 text-slate-100 rounded-2xl rounded-bl-sm p-3 text-xs leading-relaxed">
                  Awesome! Let's schedule the deployment for tomorrow morning. 🚀
                </div>
              </div>

              {/* Typing indicator */}
              <div className="flex items-center space-x-2 pl-9.5 text-xs text-slate-500">
                <div className="flex space-x-1">
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span>Julia is typing</span>
              </div>
            </div>

            {/* Input Mockup */}
            <div className="pt-3 border-t border-slate-800/80 flex gap-2">
              <div className="flex-1 bg-slate-950/60 border border-slate-800 text-slate-500 rounded-xl px-3.5 py-2.5 text-xs flex items-center">
                Message AuraChat...
              </div>
              <div className="w-9.5 h-9.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-lg shadow-blue-500/15">
                <FiArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
