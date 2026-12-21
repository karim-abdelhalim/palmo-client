import { z } from "zod";

import {
  email,
  id,
  identifier,
  name,
  password,
  phone,
  text,
} from "../../shared/common.schema";

// Register
export const RegisterSchema = z.object({
  name,
  email,
  phone,
  password,
});

// Login
export const LoginSchema = z.object({
  identifier,
  password,
  browser: text.optional(),
  os: text.optional(),
  deviceType: text.optional(),
});

// Logout
export const LogoutSchema = z.object({
  allDevices: z.boolean().optional(),
});

// Forgot Password
export const ForgotPasswordSchema = z.object({
  email,
});

// Reset Password
export const ResetPasswordSchema = z.object({
  userId: id,
  code: z.string().length(6),
  password,
});

// Change Password
export const ChangePasswordSchema = z.object({
  currentPassword: password,
  newPassword: password,
});

// DTOs
export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
export type LogoutDto = z.infer<typeof LogoutSchema>;
export type ForgotPasswordDto = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;
export type ChangePasswordDto = z.infer<typeof ChangePasswordSchema>;
