export interface RegisterUserInput {
  username: string;

  email: string;

  password: string;
}


export interface LoginUserInput {
  email: string;

  password: string;
}


export interface AuthUser {
  id: string;

  username: string;

  email: string;

  avatar?: string;
}


export interface AuthResponse {
  success: boolean;

  message?: string;

  token?: string;

  user?: AuthUser;
}