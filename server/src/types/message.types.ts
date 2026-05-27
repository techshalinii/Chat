export interface MessagePayload {
  senderId: string;

  chatId: string;

  text?: string;

  image?: string;

  file?: string;
}


export interface MessageSender {
  _id: string;

  username: string;

  email: string;

  avatar?: string;
}


export interface MessageResponse {
  _id: string;

  senderId: MessageSender;

  chatId: string;

  text?: string;

  image?: string;

  file?: string;

  delivered: boolean;

  seen: boolean;

  createdAt: string;

  updatedAt: string;
}


export interface SendMessageInput {
  senderId: string;

  chatId: string;

  text?: string;

  image?: string;

  file?: string;
}


export interface SeenMessagePayload {
  messageId: string;

  userId: string;

  chatId: string;
}


export interface DeleteMessagePayload {
  messageId: string;
}


export interface TypingMessagePayload {
  chatId: string;

  username: string;
}


export interface MessageNotificationPayload {
  senderId: string;

  receiverId: string;

  chatId: string;

  message: string;
}