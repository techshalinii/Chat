import { useState, useCallback } from "react";
import { useSocket } from "./useSocket";
import { SOCKET_EVENTS } from "@/constants/socketEvents";

export const useTyping = (chatId: string) => {
  const [isTyping, setIsTyping] = useState(false);
  const { socket } = useSocket();

  const emitTyping = useCallback(() => {
    if (socket && !isTyping) {
      setIsTyping(true);
      socket.emit(SOCKET_EVENTS.USER_TYPING, { chatId });
    }
  }, [socket, isTyping, chatId]);

  const emitStopTyping = useCallback(() => {
    if (socket && isTyping) {
      setIsTyping(false);
      socket.emit(SOCKET_EVENTS.USER_STOP_TYPING, { chatId });
    }
  }, [socket, isTyping, chatId]);

  return { isTyping, emitTyping, emitStopTyping };
};
