import React, { useState, useEffect, useCallback } from "react";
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
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const Avatar: React.FC<{ name: string; avatar?: string; online?: boolean; size?: "sm" | "md" }> = ({
  name, avatar, online, size = "md",
}) => {
  const sz = size === "sm" ? "w-9 h-9 text-xs" : "w-11 h-11 text-sm";
  return (
    <div className="relative flex-shrink-0">
      {avatar ? (
        <img src={avatar} alt={name} className={`${sz} rounded-full object-cover`} />
      ) : (
        <div className={`${sz} rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-white`}>
          {getInitials(name)}
        </div>
      )}
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${online ? "bg-emerald-400" : "bg-slate-500"}`} />
      )}
    </div>
  );
};

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ selectedChatId, onSelectChat }) => {
  const { user } = useAuth();
  const [chats, setChats] = useState<IChatResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewChat, setShowNewChat] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const [searchResults, setSearchResults] = useState<IUserResponse[]>([]);
  const [searching, setSearching] = useState(false);
  const [starting, setStarting] = useState<string | null>(null);

  // Load user's chats
  const loadChats = useCallback(async () => {
    if (!user?.id) return;
    try {
      const res = await chatApi.getUserChats(user.id);
      setChats(res.chats || []);
    } catch (err) {
      console.error("Failed to load chats", err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => { loadChats(); }, [loadChats]);

  // Search users for new conversation
  useEffect(() => {
    if (!userSearch.trim()) { setSearchResults([]); return; }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await userApi.searchUsers(userSearch);
        // Exclude self
        setSearchResults((res.users || []).filter((u) => u._id !== user?.id));
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [userSearch, user?.id]);

  const handleStartChat = async (targetUser: IUserResponse) => {
    setStarting(targetUser._id);
    try {
      const res = await chatApi.createChat({ receiverId: targetUser._id });
      const newChat = res.chat;
      setChats((prev) => {
        const exists = prev.find((c) => c._id === newChat._id);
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

  // Get the other user in a 1:1 chat
  const getOtherUser = (chat: IChatResponse): IUserResponse | undefined =>
    chat.members.find((m) => m._id !== user?.id);

  // Filter displayed chats by sidebar search
  const filteredChats = chats.filter((chat) => {
    if (!searchQuery.trim()) return true;
    const other = getOtherUser(chat);
    const name = chat.isGroupChat ? chat.groupName : other?.username;
    return name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="w-80 flex-shrink-0 flex flex-col border-r border-slate-800 bg-slate-900 h-screen">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white tracking-tight">Messages</h2>
        <button
          id="new-chat-btn"
          onClick={() => setShowNewChat(true)}
          className="w-9 h-9 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors flex items-center justify-center text-white shadow-lg shadow-violet-500/20"
          title="New Conversation"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>

      {/* Sidebar Search */}
      <div className="px-4 pb-3">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="space-y-1 px-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl animate-pulse">
                <div className="w-11 h-11 rounded-full bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-slate-800 rounded w-28" />
                  <div className="h-2.5 bg-slate-800 rounded w-40" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-slate-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm font-medium">No conversations yet</p>
            <p className="text-slate-500 text-xs mt-1">Click <strong className="text-violet-400">+</strong> to start a new one</p>
          </div>
        ) : (
          <ul className="px-2 space-y-0.5">
            {filteredChats.map((chat) => {
              const other = getOtherUser(chat);
              const name = chat.isGroupChat ? (chat.groupName ?? "Group") : (other?.username ?? "Unknown");
              const avatar = chat.isGroupChat ? chat.groupAvatar : other?.avatar;
              const online = !chat.isGroupChat && other?.isOnline;
              const lastMsg = chat.latestMessage?.text;
              const lastTime = chat.latestMessage?.createdAt;
              const isSelected = chat._id === selectedChatId;

              return (
                <li key={chat._id}>
                  <button
                    id={`chat-${chat._id}`}
                    onClick={() => onSelectChat(chat)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-150 ${
                      isSelected
                        ? "bg-violet-600/20 border border-violet-500/30"
                        : "hover:bg-slate-800 border border-transparent"
                    }`}
                  >
                    <Avatar name={name} avatar={avatar} online={online} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-semibold truncate ${isSelected ? "text-violet-300" : "text-slate-200"}`}>
                          {name}
                        </span>
                        {lastTime && (
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {formatTime(lastTime)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {lastMsg ?? "Say hello! 👋"}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* New Chat Modal */}
      {showNewChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setShowNewChat(false); setUserSearch(""); setSearchResults([]); }} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">New Conversation</h3>
              <button
                onClick={() => { setShowNewChat(false); setUserSearch(""); setSearchResults([]); }}
                className="w-8 h-8 rounded-full hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Search Input */}
            <div className="px-5 py-3 border-b border-slate-800">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                <input
                  autoFocus
                  id="user-search-input"
                  type="text"
                  placeholder="Search by username..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition"
                />
              </div>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto">
              {searching ? (
                <div className="flex items-center justify-center py-10">
                  <div className="w-6 h-6 border-2 border-slate-700 border-t-violet-500 rounded-full animate-spin" />
                </div>
              ) : userSearch && searchResults.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-slate-500">
                  <p className="text-sm">No users found for <strong className="text-slate-400">"{userSearch}"</strong></p>
                </div>
              ) : searchResults.length > 0 ? (
                <ul className="p-2 space-y-0.5">
                  {searchResults.map((u) => (
                    <li key={u._id}>
                      <button
                        id={`start-chat-${u._id}`}
                        onClick={() => handleStartChat(u)}
                        disabled={starting === u._id}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition text-left disabled:opacity-60"
                      >
                        <Avatar name={u.username} avatar={u.avatar} online={u.isOnline} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-200">{u.username}</p>
                          <p className="text-xs text-slate-400 truncate">{u.email}</p>
                        </div>
                        {starting === u._id ? (
                          <div className="w-4 h-4 border-2 border-slate-600 border-t-violet-400 rounded-full animate-spin" />
                        ) : (
                          <span className="text-xs text-violet-400 font-medium">Message</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center py-10 text-slate-500 px-6 text-center">
                  <svg className="w-10 h-10 mb-3 text-slate-700" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  <p className="text-sm">Type a username to find people to chat with</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
