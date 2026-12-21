import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./auth.validation";
import * as Type from "./auth.types";
import { User } from "../user/user.types";

// Register
export const register = async (
  payload: Dto.RegisterDto,
): Promise<ApiResponse<User>> => {
  const { data } = await axiosClient.post("/auth/register", payload);
  return data;
};

// Login
export const login = async (
  payload: Dto.LoginDto,
): Promise<ApiResponse<Type.LoginData>> => {
  const { data } = await axiosClient.post("/auth/login", payload);
  return data;
};

// Logout
export const logout = async (
  payload?: Dto.LogoutDto,
): Promise<ApiResponse<Type.LogoutData>> => {
  const { data } = await axiosClient.post(
    `/auth/logout?allDevices=${payload?.allDevices ?? false}`,
  );
  return data;
};

// Forgot Password
export const forgotPassword = async (
  payload: Dto.ForgotPasswordDto,
): Promise<ApiResponse<null>> => {
  const { data } = await axiosClient.post("/auth/forgot-password", payload);
  return data;
};

// Reset Password
export const resetPassword = async (
  payload: Dto.ResetPasswordDto,
): Promise<ApiResponse<null>> => {
  const { data } = await axiosClient.post("/auth/reset-password", payload);
  return data;
};

// Change Password
export const changePassword = async (
  payload: Dto.ChangePasswordDto,
): Promise<ApiResponse<null>> => {
  const { data } = await axiosClient.patch("/auth/change-password", payload);
  return data;
};

// Get Current User
export const getMe = async (): Promise<ApiResponse<Type.MeData>> => {
  const { data } = await axiosClient.get("/auth/me");
  return data;
};
