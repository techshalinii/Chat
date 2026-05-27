import { useState, useEffect } from "react";
import { useSocket } from "./useSocket";
import { SOCKET_EVENTS } from "@/constants/socketEvents";

export const useOnlineUsers = () => {
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    socket.on(SOCKET_EVENTS.USER_ONLINE, (userId: string) => {
      setOnlineUsers((prev) => [...prev, userId]);
    });

    socket.on(SOCKET_EVENTS.USER_OFFLINE, (userId: string) => {
      setOnlineUsers((prev) => prev.filter((id) => id !== userId));
    });

    return () => {
      socket.off(SOCKET_EVENTS.USER_ONLINE);
      socket.off(SOCKET_EVENTS.USER_OFFLINE);
    };
  }, [socket]);

  return { onlineUsers };
};
