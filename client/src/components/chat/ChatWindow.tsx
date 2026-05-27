import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Send,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
} from "lucide-react";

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
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatMsgTime(date: Date | string): string {
  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateDivider(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();

  if (d.toDateString() === now.toDateString()) {
    return "Today";
  }

  if (
    new Date(now.getTime() - 86400000).toDateString() ===
    d.toDateString()
  ) {
    return "Yesterday";
  }

  return d.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

const AvatarSmall: React.FC<{
  name: string;
  avatar?: string;
}> = ({ name, avatar }) =>
  avatar ? (
    <img
      src={avatar}
      alt={name}
      className="h-8 w-8 rounded-full object-cover"
    />
  ) : (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">
      {getInitials(name)}
    </div>
  );

export const ChatWindow: React.FC<
  ChatWindowProps
> = ({ chat }) => {
  const { user } = useAuth();
  const { socket } = useSocket();

  const [messages, setMessages] = useState<Message[]>(
    []
  );

  const [loading, setLoading] = useState(true);

  const [text, setText] = useState("");

  const [sending, setSending] = useState(false);

  const [typingUser, setTypingUser] =
    useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  const inputRef =
    useRef<HTMLTextAreaElement>(null);

  const typingTimeoutRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null
    );

  const otherUser = chat.members.find(
    (m) => m._id !== user?.id
  );

  const chatName = chat.isGroupChat
    ? chat.groupName ?? "Group"
    : otherUser?.username ?? "Unknown";

  const chatAvatar = chat.isGroupChat
    ? chat.groupAvatar
    : otherUser?.avatar;

  const getSenderId = (msg: Message): string =>
    typeof msg.senderId === "object"
      ? (msg.senderId as IUserResponse)._id
      : (msg.senderId as string);

  const getSenderName = (
    msg: Message
  ): string =>
    typeof msg.senderId === "object"
      ? (msg.senderId as IUserResponse).username
      : "Unknown";

  const getSenderAvatar = (
    msg: Message
  ): string | undefined =>
    typeof msg.senderId === "object"
      ? (msg.senderId as IUserResponse).avatar
      : undefined;

  // Load Messages
  useEffect(() => {
    let mounted = true;

    const loadMessages = async () => {
      try {
        setLoading(true);

        const res = await messageApi.getMessages(
          chat._id
        );

        if (!mounted) return;

        setMessages(
          (res.messages as unknown as Message[]) ||
            []
        );
      } catch (err) {
        console.error(
          "Failed to load messages",
          err
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadMessages();

    return () => {
      mounted = false;
    };
  }, [chat._id]);

  // Socket
  useEffect(() => {
    if (!socket) return;

    socket.emit("join_room", chat._id);

    const handleReceiveMessage = (
      data: Message
    ) => {
      if (getSenderId(data) === user?.id)
        return;

      setMessages((prev) => {
        if (
          prev.some((m) => m._id === data._id)
        ) {
          return prev;
        }

        return [...prev, data];
      });
    };

    const handleUserTyping = (data: {
      chatId: string;
      username: string;
    }) => {
      if (data.chatId === chat._id) {
        setTypingUser(data.username);
      }
    };

    const handleStopTyping = (data: {
      chatId: string;
    }) => {
      if (data.chatId === chat._id) {
        setTypingUser(null);
      }
    };

    socket.on(
      "receive_message",
      handleReceiveMessage
    );

    socket.on(
      "user_typing",
      handleUserTyping
    );

    socket.on(
      "user_stop_typing",
      handleStopTyping
    );

    return () => {
      socket.emit("leave_room", chat._id);

      socket.off(
        "receive_message",
        handleReceiveMessage
      );

      socket.off(
        "user_typing",
        handleUserTyping
      );

      socket.off(
        "user_stop_typing",
        handleStopTyping
      );
    };
  }, [socket, chat._id, user?.id]);

  // Auto Scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typingUser]);

  // Typing
  const emitTyping = () => {
    if (!socket || !user) return;

    socket.emit("typing", {
      chatId: chat._id,
      username: user.username,
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing", {
        chatId: chat._id,
        username: user.username,
      });
    }, 1500);
  };

  // Send
  const handleSend = async () => {
    if (!text.trim() || sending) return;

    const msgText = text.trim();

    setText("");

    if (inputRef.current) {
      inputRef.current.style.height = "52px";
    }

    const tempId = `temp-${Date.now()}`;

    setMessages((prev) => [
      ...prev,
      {
        _id: tempId,
        senderId: user?.id ?? "",
        chatId: chat._id,
        text: msgText,
        createdAt: new Date(),
      },
    ]);

    setSending(true);

    try {
      const res =
        await messageApi.sendMessage({
          chatId: chat._id,
          text: msgText,
        });

      const savedMsg =
        res.message as unknown as Message;

      setMessages((prev) =>
        prev.map((m) =>
          m._id === tempId ? savedMsg : m
        )
      );

      if (socket) {
        socket.emit("send_message", {
          ...savedMsg,
          chatId: chat._id,
        });
      }
    } catch (err) {
      console.error(
        "Failed to send message",
        err
      );

      setMessages((prev) =>
        prev.filter((m) => m._id !== tempId)
      );

      setText(msgText);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      handleSend();
    }
  };

  // Group
  const grouped: {
    date: string;
    msgs: Message[];
  }[] = [];

  messages.forEach((msg) => {
    const d = formatDateDivider(
      msg.createdAt
    );

    const last = grouped[grouped.length - 1];

    if (!last || last.date !== d) {
      grouped.push({
        date: d,
        msgs: [msg],
      });
    } else {
      last.msgs.push(msg);
    }
  });

  return (
    <div className="flex h-screen flex-col bg-[#0b0f19]">
      
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/5 bg-[#0f172a]/90 px-4 py-3 backdrop-blur-xl sm:px-6">
        
        <div className="flex min-w-0 items-center gap-3">
          
          <div className="relative">
            {chatAvatar ? (
              <img
                src={chatAvatar}
                alt={chatName}
                className="h-11 w-11 rounded-full object-cover ring-2 ring-white/10"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
                {getInitials(chatName)}
              </div>
            )}

            {!chat.isGroupChat &&
              otherUser?.isOnline && (
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0f172a] bg-emerald-500" />
              )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white sm:text-base">
              {chatName}
            </h3>

            <p className="truncate text-xs text-slate-400">
              {typingUser ? (
                <span className="text-emerald-400">
                  {typingUser} is typing...
                </span>
              ) : !chat.isGroupChat ? (
                otherUser?.isOnline
                  ? "Active now"
                  : "Offline"
              ) : (
                `${chat.members.length} members`
              )}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white">
            <Phone size={18} />
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white">
            <Video size={18} />
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-violet-500" />

              <p className="text-sm text-slate-500">
                Loading messages...
              </p>
            </div>
          </div>
        ) : grouped.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
              <Send
                size={28}
                className="text-slate-500"
              />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
              Start chatting
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-400">
              Send your first message to{" "}
              {chatName}
            </p>
          </div>
        ) : (
          grouped.map(({ date, msgs }) => (
            <div key={date}>
              
              {/* Divider */}
              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/5" />

                <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-400">
                  {date}
                </span>

                <div className="h-px flex-1 bg-white/5" />
              </div>

              {/* Messages */}
              <div className="space-y-1">
                {msgs.map((msg, i) => {
                  const isMe =
                    getSenderId(msg) ===
                    user?.id;

                  const prev =
                    i > 0
                      ? msgs[i - 1]
                      : null;

                  const sameAsPrev =
                    prev &&
                    getSenderId(prev) ===
                      getSenderId(msg);

                  return (
                    <div
                      key={msg._id}
                      className={`flex gap-2 ${
                        isMe
                          ? "justify-end"
                          : "justify-start"
                      } ${
                        sameAsPrev
                          ? "mt-1"
                          : "mt-4"
                      }`}
                    >
                      
                      {!isMe &&
                        !sameAsPrev && (
                          <AvatarSmall
                            name={getSenderName(
                              msg
                            )}
                            avatar={getSenderAvatar(
                              msg
                            )}
                          />
                        )}

                      {!isMe &&
                        sameAsPrev && (
                          <div className="w-8" />
                        )}

                      <div
                        className={`max-w-[82%] sm:max-w-md`}
                      >
                        
                        {!isMe &&
                          !sameAsPrev && (
                            <p className="mb-1 px-1 text-xs text-slate-500">
                              {getSenderName(
                                msg
                              )}
                            </p>
                          )}

                        <div
                          className={`rounded-3xl px-4 py-3 text-sm leading-relaxed shadow-lg ${
                            isMe
                              ? "rounded-br-md bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
                              : "rounded-bl-md border border-white/5 bg-[#111827] text-slate-100"
                          } ${
                            msg._id.startsWith(
                              "temp-"
                            )
                              ? "opacity-70"
                              : ""
                          }`}
                        >
                          {msg.text}
                        </div>

                        <p
                          className={`mt-1 px-1 text-[11px] text-slate-500 ${
                            isMe
                              ? "text-right"
                              : "text-left"
                          }`}
                        >
                          {formatMsgTime(
                            msg.createdAt
                          )}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Typing */}
        {typingUser && (
          <div className="mt-4 flex items-end gap-2">
            
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">
              {getInitials(typingUser)}
            </div>

            <div className="flex items-center gap-1 rounded-3xl rounded-bl-md border border-white/5 bg-[#111827] px-4 py-3">
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
              <span
                className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                style={{
                  animationDelay: "150ms",
                }}
              />
              <span
                className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                style={{
                  animationDelay: "300ms",
                }}
              />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-white/5 bg-[#0f172a]/90 px-3 pb-4 pt-3 backdrop-blur-xl sm:px-6">
        
        <div className="flex items-end gap-3">
          
          {/* Input Container */}
          <div className="flex flex-1 items-end gap-2 rounded-3xl border border-white/5 bg-[#111827] px-3 py-2">
            
            <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white">
              <Smile size={20} />
            </button>

            <textarea
              ref={inputRef}
              rows={1}
              placeholder={`Message ${chatName}...`}
              value={text}
              onChange={(e) => {
                setText(e.target.value);

                e.target.style.height =
                  "auto";

                e.target.style.height =
                  Math.min(
                    e.target.scrollHeight,
                    140
                  ) + "px";

                emitTyping();
              }}
              onKeyDown={handleKeyDown}
              className="max-h-36 flex-1 resize-none bg-transparent py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              style={{ height: "52px" }}
            />

            <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white">
              <Paperclip size={18} />
            </button>
          </div>

          {/* Send */}
          <button
            onClick={handleSend}
            disabled={!text.trim() || sending}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20 transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {sending ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : (
              <Send
                size={18}
                className="translate-x-[1px]"
              />
            )}
          </button>
        </div>

        <p className="mt-2 px-2 text-[11px] text-slate-500">
          Press Enter to send · Shift + Enter
          for new line
        </p>
      </div>
    </div>
  );
};