export interface OnlineUser {
  userId: string;
  socketId: string;
}

export interface SendMessagePayload {
  chatId: string;
  senderId: string;
  text?: string;
  image?: string;
  file?: string;
}

export interface TypingPayload {
  chatId: string;
  username: string;
}

export interface SeenMessagePayload {
  chatId: string;
  messageId: string;
  userId: string;
}
