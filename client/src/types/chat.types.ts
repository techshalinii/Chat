import type { IUserResponse } from "./user.types";

export interface IChatResponse {
  _id: string;
  members: IUserResponse[];
  latestMessage?: {
    _id: string;
    text?: string;
    senderId: string | IUserResponse;
    createdAt: Date;
  };
  isGroupChat: boolean;
  groupName?: string;
  groupAvatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateChatRequest {
  receiverId: string;
}
