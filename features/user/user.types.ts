import { PaginationMeta } from "@/types/api-response";

export const Role = {
  MANAGER: "MANAGER",
  EMPLOYEE: "EMPLOYEE",
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export interface User {
  id: string;
  name: string;
  searchName: string;
  email: string;
  phone: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
}

export interface GetUsersData {
  users: User[];
  pagination: PaginationMeta;
}

export type GetUserData = User;
export type CreateUserData = User;
export type UpdateUserData = User;
export type DeleteUserData = User;