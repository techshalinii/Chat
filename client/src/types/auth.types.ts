export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface IAuthResponse {
  success: boolean;
  message?: string;
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
    avatar?: string;
  };
}


