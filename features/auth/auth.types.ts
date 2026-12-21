import { User } from "../user/user.types";

export interface LoginData {
  user: User;
  csrfToken: string;
}

export interface LogoutData {
  message: string;
}

export interface MeData {
  user: User;
  csrfToken: string;
}