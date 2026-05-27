import { useState, useCallback } from "react";

export const useChat = () => {
  const [chats, setChats] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getChats = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch chats
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { chats, isLoading, getChats, setChats };
};
