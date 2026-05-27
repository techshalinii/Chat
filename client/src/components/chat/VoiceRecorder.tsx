import React, { useEffect, useState } from "react";
import {
  Mic,
  Square,
  Trash2,
} from "lucide-react";

interface VoiceRecorderProps {
  onRecordComplete: (blob: Blob) => void;
}

export const VoiceRecorder: React.FC<
  VoiceRecorderProps
> = ({ onRecordComplete }) => {
  const [isRecording, setIsRecording] =
    useState(false);

  const [recordingTime, setRecordingTime] =
    useState(0);

  // Timer
  useEffect(() => {
    let interval: ReturnType<
      typeof setInterval
    >;

    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);

    const secs = seconds % 60;

    return `${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);

    // Start recording logic here
  };

  const handleStopRecording = () => {
    setIsRecording(false);

    // Stop recording logic here
    onRecordComplete(new Blob());

    setRecordingTime(0);
  };

  const handleCancel = () => {
    setIsRecording(false);

    setRecordingTime(0);
  };

  return (
    <div className="flex items-center gap-3">
      
      {/* Recording Status */}
      {isRecording && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-2 backdrop-blur-xl animate-in fade-in duration-200">
          
          {/* Pulse */}
          <div className="relative flex items-center justify-center">
            <span className="absolute h-3 w-3 animate-ping rounded-full bg-red-500 opacity-60" />

            <span className="relative h-3 w-3 rounded-full bg-red-500" />
          </div>

          {/* Timer */}
          <span className="min-w-[48px] text-sm font-semibold tracking-wide text-red-500">
            {formatTime(recordingTime)}
          </span>

          {/* Wave Animation */}
          <div className="flex items-end gap-[3px]">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className="w-1 rounded-full bg-red-400 animate-pulse"
                style={{
                  height: `${10 + bar * 4}px`,
                  animationDelay: `${bar * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-2">
        
        {/* Record / Stop */}
        <button
          type="button"
          onClick={
            isRecording
              ? handleStopRecording
              : handleStartRecording
          }
          className={`group relative flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-200 active:scale-95 ${
            isRecording
              ? "bg-red-500 shadow-red-500/30 hover:bg-red-400"
              : "bg-gradient-to-br from-violet-600 to-indigo-600 shadow-violet-500/30 hover:scale-105"
          }`}
        >
          {/* Glow */}
          <div
            className={`absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity duration-200 group-hover:opacity-100 ${
              isRecording
                ? "bg-red-500/40"
                : "bg-violet-500/40"
            }`}
          />

          {/* Icon */}
          <div className="relative z-10">
            {isRecording ? (
              <Square
                size={18}
                fill="white"
              />
            ) : (
              <Mic size={20} />
            )}
          </div>
        </button>

        {/* Cancel */}
        {isRecording && (
          <button
            type="button"
            onClick={handleCancel}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
};