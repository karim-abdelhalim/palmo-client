import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./user.validation";
import type * as Type from "./user.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Users
export const getUsers = async (
  params: Dto.GetUsersDto,
): Promise<ApiResponse<Type.GetUsersData>> => {
  const { data } = await axiosClient.get("/user", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single User
export const getUser = async (
  userId: string,
): Promise<ApiResponse<Type.GetUserData>> => {
  const { data } = await axiosClient.get(`/user/${userId}`);
  return data;
};

// Create User
export const createUser = async (
  payload: Dto.CreateUserDto,
): Promise<ApiResponse<Type.CreateUserData>> => {
  const { data } = await axiosClient.post("/user", payload);
  return data;
};

// Update User
export const updateUser = async (
  userId: string,
  payload: Dto.UpdateUserDto,
): Promise<ApiResponse<Type.UpdateUserData>> => {
  console.log(payload)
  const { data } = await axiosClient.patch(`/user/${userId}`, payload);
  return data;
};

// Delete User
export const deleteUser = async (
  userId: string,
): Promise<ApiResponse<Type.DeleteUserData>> => {
  const { data } = await axiosClient.delete(`/user/${userId}`);
  return data;
};