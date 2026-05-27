export interface IMessageResponse {
  _id: string;
  senderId: string;
  chatId: string;
  text?: string;
  image?: string;
  file?: string;
  delivered: boolean;
  seen: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateMessageRequest {
  chatId: string;
  text?: string;
  image?: string;
  file?: string;
}
