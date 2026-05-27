import React, { useState } from "react";
import { Search, Star, Trash2, MessageCircle } from "lucide-react";
import { MainLayout } from "@/layouts/MainLayout";

interface StarredMessage {
  id: string;
  senderName: string;
  senderAvatar?: string;
  message: string;
  timestamp: string;
  chatId: string;
}

export const StarredMessagesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [starredMessages, setStarredMessages] = useState<StarredMessage[]>([]);

  // Placeholder data - Replace with actual data from your store/API
  const displayedMessages = starredMessages.filter((msg) =>
    msg.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRemove = (id: string) => {
    setStarredMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const formatTime = (date: string): string => {
    const d = new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();

    if (diff < 86400000) {
      return d.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    return d.toLocaleDateString([], {
      month: "short",
      day: "numeric",
    });
  };

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <MainLayout>
      <div className="h-full flex flex-col bg-white dark:bg-slate-950">
        {/* Header */}
        <div className="border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-6">
          <div className="mb-5">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Starred Messages
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {displayedMessages.length} starred message{displayedMessages.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-violet-500"
            />
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto">
          {displayedMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 py-12 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 dark:bg-slate-900 mb-5">
                <Star size={34} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {starredMessages.length === 0 ? "No starred messages" : "No matches found"}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {starredMessages.length === 0
                  ? "Star messages to save them here for later"
                  : "Try searching with different keywords"}
              </p>
            </div>
          ) : (
            <div className="space-y-1 p-4 sm:p-6">
              {displayedMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="group flex items-start gap-3 rounded-2xl p-4 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                >
                  {/* Avatar */}
                  <div className="shrink-0">
                    {msg.senderAvatar ? (
                      <img
                        src={msg.senderAvatar}
                        alt={msg.senderName}
                        className="h-12 w-12 rounded-2xl object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white shadow-lg shadow-violet-500/20">
                        {getInitials(msg.senderName)}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h4 className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {msg.senderName}
                      </h4>
                      <span className="shrink-0 text-xs text-slate-400">
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                      {msg.message}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex shrink-0 items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      onClick={() => handleRemove(msg.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-all duration-200 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      title="Remove from starred"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};
