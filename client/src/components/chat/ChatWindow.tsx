import React, { useState, useEffect, useRef, useCallback } from "react";
import { messageApi } from "@/api/messageApi";
import { useAuth } from "@/hooks/useAuth";
import { useSocket } from "@/context/SocketContext";
import type { IChatResponse } from "@/types/chat.types";
import type { IUserResponse } from "@/types/user.types";

interface Message {
  _id: string;
  senderId: string | IUserResponse;
  chatId: string;
  text?: string;
  createdAt: Date;
}

interface ChatWindowProps {
  chat: IChatResponse;
}

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}
function formatMsgTime(date: Date | string): string {
  return new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function formatDateDivider(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  if (new Date(now.getTime() - 86400000).toDateString() === d.toDateString()) return "Yesterday";
  return d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}

const AvatarSmall: React.FC<{ name: string; avatar?: string }> = ({ name, avatar }) =>
  avatar ? (
    <img src={avatar} alt={name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
  ) : (
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
      {getInitials(name)}
    </div>
  );

export const ChatWindow: React.FC<ChatWindowProps> = ({ chat }) => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const otherUser = chat.members.find((m) => m._id !== user?.id);
  const chatName = chat.isGroupChat ? (chat.groupName ?? "Group") : (otherUser?.username ?? "Unknown");
  const chatAvatar = chat.isGroupChat ? chat.groupAvatar : otherUser?.avatar;

  const getSenderId = (msg: Message): string =>
    typeof msg.senderId === "object" ? (msg.senderId as IUserResponse)._id : (msg.senderId as string);
  const getSenderName = (msg: Message): string =>
    typeof msg.senderId === "object" ? (msg.senderId as IUserResponse).username : "Unknown";
  const getSenderAvatar = (msg: Message): string | undefined =>
    typeof msg.senderId === "object" ? (msg.senderId as IUserResponse).avatar : undefined;

  // ── Load initial messages ──────────────────────────────────────────────────
  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await messageApi.getMessages(chat._id);
      setMessages((res.messages as unknown as Message[]) || []);
    } catch (err) {
      console.error("Failed to load messages", err);
    } finally {
      setLoading(false);
    }
  }, [chat._id]);

  useEffect(() => { loadMessages(); }, [loadMessages]);

  // ── Socket: join room, listen for real-time messages & typing ─────────────
  useEffect(() => {
    if (!socket) return;

    socket.emit("join_room", chat._id);

    const handleReceiveMessage = (data: Message) => {
      // Skip own messages — already added optimistically
      if (getSenderId(data) === user?.id) return;
      setMessages((prev) => {
        if (prev.some((m) => m._id === data._id)) return prev;
        return [...prev, data];
      });
    };

    const handleUserTyping = (data: { chatId: string; username: string }) => {
      if (data.chatId === chat._id) setTypingUser(data.username);
    };
    const handleStopTyping = (data: { chatId: string }) => {
      if (data.chatId === chat._id) setTypingUser(null);
    };

    socket.on("receive_message", handleReceiveMessage);
    socket.on("user_typing", handleUserTyping);
    socket.on("user_stop_typing", handleStopTyping);

    return () => {
      socket.emit("leave_room", chat._id);
      socket.off("receive_message", handleReceiveMessage);
      socket.off("user_typing", handleUserTyping);
      socket.off("user_stop_typing", handleStopTyping);
    };
  }, [socket, chat._id, user?.id]);

  // ── Auto scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUser]);

  // ── Emit typing ────────────────────────────────────────────────────────────
  const emitTyping = () => {
    if (!socket || !user) return;
    socket.emit("typing", { chatId: chat._id, username: user.username });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing", { chatId: chat._id, username: user.username });
    }, 1500);
  };

  // ── Send message ───────────────────────────────────────────────────────────
  const handleSend = async () => {
    if (!text.trim() || sending) return;
    const msgText = text.trim();
    setText("");
    if (inputRef.current) inputRef.current.style.height = "44px";

    // Clear typing indicator
    if (socket && user) {
      socket.emit("stop_typing", { chatId: chat._id, username: user.username });
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    }

    // Optimistic message
    const tempId = `temp-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { _id: tempId, senderId: user?.id ?? "", chatId: chat._id, text: msgText, createdAt: new Date() },
    ]);

    setSending(true);
    try {
      const res = await messageApi.sendMessage({ chatId: chat._id, text: msgText });
      const savedMsg = res.message as unknown as Message;

      // Replace optimistic message with real one
      setMessages((prev) => prev.map((m) => (m._id === tempId ? savedMsg : m)));

      // Relay to other users via socket
      if (socket) socket.emit("send_message", { ...savedMsg, chatId: chat._id });
    } catch (err) {
      console.error("Failed to send message", err);
      setMessages((prev) => prev.filter((m) => m._id !== tempId));
      setText(msgText);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  // ── Group by date ──────────────────────────────────────────────────────────
  const grouped: { date: string; msgs: Message[] }[] = [];
  messages.forEach((msg) => {
    const d = formatDateDivider(msg.createdAt);
    const last = grouped[grouped.length - 1];
    if (!last || last.date !== d) grouped.push({ date: d, msgs: [msg] });
    else last.msgs.push(msg);
  });

  return (
    <div className="flex flex-col h-screen bg-slate-950">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm flex-shrink-0">
        <div className="relative">
          {chatAvatar
            ? <img src={chatAvatar} alt={chatName} className="w-10 h-10 rounded-full object-cover" />
            : <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">{getInitials(chatName)}</div>
          }
          {!chat.isGroupChat && otherUser?.isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-sm">{chatName}</h3>
          <p className="text-xs text-slate-400">
            {typingUser
              ? <span className="text-emerald-400 animate-pulse">{typingUser} is typing…</span>
              : !chat.isGroupChat
                ? (otherUser?.isOnline ? "🟢 Online" : "Offline")
                : `${chat.members.length} members`
            }
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-slate-800 border-t-violet-500 rounded-full animate-spin" />
              <p className="text-slate-500 text-sm">Loading messages…</p>
            </div>
          </div>
        ) : grouped.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center">
              <svg className="w-7 h-7 text-slate-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
              </svg>
            </div>
            <div>
              <p className="text-slate-300 font-semibold">Start the conversation</p>
              <p className="text-slate-500 text-sm">Say hi to {chatName}! 👋</p>
            </div>
          </div>
        ) : (
          grouped.map(({ date, msgs }) => (
            <div key={date}>
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-slate-800" />
                <span className="text-xs text-slate-500 px-2">{date}</span>
                <div className="flex-1 h-px bg-slate-800" />
              </div>
              <div className="space-y-1">
                {msgs.map((msg, i) => {
                  const isMe = getSenderId(msg) === user?.id;
                  const prev = i > 0 ? msgs[i - 1] : null;
                  const sameAsPrev = prev && getSenderId(prev) === getSenderId(msg);
                  return (
                    <div key={msg._id} className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"} ${sameAsPrev ? "mt-0.5" : "mt-3"}`}>
                      {!isMe && !sameAsPrev
                        ? <AvatarSmall name={getSenderName(msg)} avatar={getSenderAvatar(msg)} />
                        : !isMe ? <div className="w-7" /> : null}
                      <div className={`max-w-xs lg:max-w-md flex flex-col gap-0.5 ${isMe ? "items-end" : "items-start"}`}>
                        {!isMe && !sameAsPrev && <span className="text-xs text-slate-500 px-1">{getSenderName(msg)}</span>}
                        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                          isMe
                            ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-br-sm"
                            : "bg-slate-800 text-slate-100 rounded-bl-sm border border-slate-700"
                        } ${msg._id.startsWith("temp-") ? "opacity-60" : ""}`}>
                          {msg.text}
                        </div>
                        <span className="text-[10px] text-slate-500 px-1">{formatMsgTime(msg.createdAt)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Typing bubble */}
        {typingUser && (
          <div className="flex items-end gap-2 mt-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {getInitials(typingUser)}
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2 border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm">
        <div className="flex items-end gap-3">
          <textarea
            ref={inputRef}
            id="message-input"
            rows={1}
            placeholder={`Message ${chatName}…`}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px";
              emitTyping();
            }}
            onKeyDown={handleKeyDown}
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm resize-none focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition max-h-36"
            style={{ height: "44px" }}
          />
          <button
            id="send-message-btn"
            onClick={handleSend}
            disabled={!text.trim() || sending}
            className="w-11 h-11 flex-shrink-0 rounded-full bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center text-white shadow-lg shadow-violet-500/20 active:scale-95"
          >
            {sending
              ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : <svg className="w-5 h-5 -rotate-45 translate-x-px" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
            }
          </button>
        </div>
        <p className="text-xs text-slate-600 mt-1.5 ml-1">Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
};
