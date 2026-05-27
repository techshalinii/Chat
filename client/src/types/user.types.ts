export interface IUserResponse {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  isOnline: boolean;
  lastSeen?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUpdateUserRequest {
  username?: string;
  email?: string;
  avatar?: string;
  bio?: string;
}
