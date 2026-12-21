import { z } from "zod";

import {
  email,
  id,
  name,
  number,
  password,
  phone,
  sortOrder,
  text,
  userRole,
} from "@/shared/common.schema";

// Create User
export const CreateUserSchema = z.object({
  name,
  email,
  phone,
  password,
});

// Update User
export const UpdateUserSchema = z.object({
  name: name.optional(),
  email: email.optional(),
  phone: phone.optional(),
  role: userRole.optional(),
  isActive: z.boolean().optional(),
});

// Get Users
export const GetUsersSchema = z.object({
  search: text.optional(),
  role: userRole.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single User
export const GetUserSchema = z.object({
  userId: id,
});

// Delete User
export const DeleteUserSchema = z.object({
  userId: id,
});

// DTOs
export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;
export type GetUsersDto = z.infer<typeof GetUsersSchema>;
export type GetUserDto = z.infer<typeof GetUserSchema>;
export type DeleteUserDto = z.infer<typeof DeleteUserSchema>;