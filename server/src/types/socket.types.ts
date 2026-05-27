export interface OnlineUser {
  userId: string;

  socketId: string;
}


// Join Room Payload
export interface JoinRoomPayload {
  chatId: string;
}


// Send Message Payload
export interface SendMessagePayload {
  chatId: string;

  senderId: string;

  text?: string;

  image?: string;

  file?: string;
}


// Typing Payload
export interface TypingMessagePayload {
  chatId: string;

  username: string;
}


// Seen Message Payload
export interface SeenMessagePayload {
  chatId: string;

  messageId: string;

  userId: string;
}


// Notification Payload
export interface NotificationPayload {
  senderId: string;

  receiverId: string;

  message: string;

  type:
    | "message"
    | "group"
    | "mention"
    | "call";
}