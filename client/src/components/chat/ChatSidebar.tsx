import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  MessageCircle,
  X,
} from "lucide-react";

import { chatApi } from "@/api/chatApi";
import { userApi } from "@/api/userApi";
import { useAuth } from "@/hooks/useAuth";

import type { IChatResponse } from "@/types/chat.types";
import type { IUserResponse } from "@/types/user.types";

interface ChatSidebarProps {
  selectedChatId?: string;
  onSelectChat: (chat: IChatResponse) => void;
}

function formatTime(date: Date | string): string {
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
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const Avatar: React.FC<{
  name: string;
  avatar?: string;
  online?: boolean;
}> = ({ name, avatar, online }) => {
  return (
    <div className="relative shrink-0">
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          className="h-12 w-12 rounded-2xl object-cover"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
          {getInitials(name)}
        </div>
      )}

      {online !== undefined && (
        <span
          className={`absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 ${
            online ? "bg-emerald-500" : "bg-slate-400"
          }`}
        />
      )}
    </div>
  );
};

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  selectedChatId,
  onSelectChat,
}) => {
  const { user } = useAuth();

  const [chats, setChats] = useState<IChatResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  const [showNewChat, setShowNewChat] = useState(false);

  const [userSearch, setUserSearch] = useState("");
  const [searchResults, setSearchResults] = useState<IUserResponse[]>([]);

  const [searching, setSearching] = useState(false);
  const [starting, setStarting] = useState<string | null>(null);

  // Load Chats
  useEffect(() => {
    if (!user?.id) return;

    let mounted = true;

    const loadChats = async () => {
      try {
        setLoading(true);

        const res = await chatApi.getUserChats(user.id);

        if (!mounted) return;

        setChats(res.chats || []);
      } catch (err) {
        console.error("Failed to load chats", err);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadChats();

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  // Search Users
  useEffect(() => {
    const trimmed = userSearch.trim();

    let mounted = true;

    const searchUsers = async () => {
      try {
        setSearching(true);

        const res = await userApi.searchUsers(trimmed);

        if (!mounted) return;

        setSearchResults(
          (res.users || []).filter(
            (u) => u._id !== user?.id
          )
        );
      } catch (err) {
        console.error(err);

        if (mounted) {
          setSearchResults([]);
        }
      } finally {
        if (mounted) {
          setSearching(false);
        }
      }
    };

    const timer = setTimeout(() => {
      if (!mounted) return;

      if (!trimmed) {
        setSearchResults([]);
        return;
      }

      searchUsers();
    }, 300);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [userSearch, user?.id]);

  const handleStartChat = async (
    targetUser: IUserResponse
  ) => {
    try {
      setStarting(targetUser._id);

      const res = await chatApi.createChat({
        receiverId: targetUser._id,
      });

      const newChat = res.chat;

      setChats((prev) => {
        const exists = prev.find(
          (c) => c._id === newChat._id
        );

        if (exists) return prev;

        return [newChat, ...prev];
      });

      onSelectChat(newChat);

      setShowNewChat(false);
      setUserSearch("");
      setSearchResults([]);
    } catch (err) {
      console.error("Failed to start chat", err);
    } finally {
      setStarting(null);
    }
  };

  const getOtherUser = (
    chat: IChatResponse
  ): IUserResponse | undefined =>
    chat.members.find((m) => m._id !== user?.id);

  const filteredChats = chats.filter((chat) => {
    if (!searchQuery.trim()) return true;

    const other = getOtherUser(chat);

    const name = chat.isGroupChat
      ? chat.groupName
      : other?.username;

    return name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  return (
    <>
      <aside className="flex h-screen w-full max-w-[380px] flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        
        {/* Header */}
        <div className="border-b border-slate-200 px-4 py-5 dark:border-slate-800 sm:px-6">
          
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Messages
              </h2>

              <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                {filteredChats.length} conversation{filteredChats.length !== 1 ? "s" : ""}
              </p>
            </div>

            <button
              onClick={() => setShowNewChat(true)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 transition-all duration-200 hover:scale-105 hover:shadow-violet-500/30 dark:from-violet-600 dark:to-indigo-600"
              title="Start new conversation"
            >
              <Plus size={20} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />

            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-500"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-4">
          
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex animate-pulse items-center gap-3 rounded-2xl p-3"
                >
                  <div className="h-12 w-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />

                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-32 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-2.5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredChats.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 dark:bg-slate-900">
                <MessageCircle
                  size={34}
                  className="text-slate-400"
                />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                No conversations
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Start a new conversation and connect instantly.
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {filteredChats.map((chat) => {
                const other = getOtherUser(chat);

                const name = chat.isGroupChat
                  ? chat.groupName ?? "Group"
                  : other?.username ?? "Unknown";

                const avatar = chat.isGroupChat
                  ? chat.groupAvatar
                  : other?.avatar;

                const online =
                  !chat.isGroupChat && other?.isOnline;

                const isSelected =
                  chat._id === selectedChatId;

                return (
                  <button
                    key={chat._id}
                    onClick={() => onSelectChat(chat)}
                    className={`group flex w-full items-start gap-4 rounded-2xl p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-violet-50/50 dark:bg-violet-500/10"
                        : "hover:bg-slate-50 dark:hover:bg-slate-900/40"
                    }`}
                  >
                    <Avatar
                      name={name}
                      avatar={avatar}
                      online={online}
                    />

                    <div className="min-w-0 flex-1">
                      
                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <h4 className="truncate text-sm font-semibold text-slate-900 dark:text-white leading-tight">
                          {name}
                        </h4>

                        {chat.latestMessage?.createdAt && (
                          <span className="shrink-0 text-xs font-medium text-slate-400 dark:text-slate-500">
                            {formatTime(
                              chat.latestMessage.createdAt
                            )}
                          </span>
                        )}
                      </div>

                      <p className="line-clamp-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {chat.latestMessage?.text ??
                          "Start chatting"
                        }
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </aside>

      {/* Modal */}
      {showNewChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                New Conversation
              </h3>

              <button
                onClick={() => {
                  setShowNewChat(false);
                  setUserSearch("");
                  setSearchResults([]);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <X size={18} />
              </button>
            </div>

            {/* Search */}
            <div className="p-5">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <input
                  autoFocus
                  type="text"
                  placeholder="Search users..."
                  value={userSearch}
                  onChange={(e) =>
                    setUserSearch(e.target.value)
                  }
                  className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 dark:border-slate-800 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-500"
                />
              </div>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto px-3 pb-3">
              
              {searching ? (
                <div className="flex items-center justify-center py-10">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" />
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((u) => (
                    <button
                      key={u._id}
                      onClick={() => handleStartChat(u)}
                      disabled={starting === u._id}
                      className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-slate-100 disabled:opacity-60 dark:hover:bg-slate-900"
                    >
                      <Avatar
                        name={u.username}
                        avatar={u.avatar}
                        online={u.isOnline}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {u.username}
                        </p>

                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {u.email}
                        </p>
                      </div>

                      {starting === u._id ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" />
                      ) : (
                        <span className="text-xs font-medium text-violet-500">
                          Message
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                  
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-900">
                    <Search
                      size={26}
                      className="text-slate-400"
                    />
                  </div>

                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                    Search users to start chatting
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};