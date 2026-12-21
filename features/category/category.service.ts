import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./category.validation";
import type * as Type from "./category.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Categories
export const getCategories = async (
  params: Dto.GetCategoriesDto,
): Promise<ApiResponse<Type.GetCategoriesData>> => {
  const { data } = await axiosClient.get("/category", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Category
export const getCategory = async (
  categoryId: string,
): Promise<ApiResponse<Type.GetCategoryData>> => {
  const { data } = await axiosClient.get(`/category/${categoryId}`);
  return data;
};

// Create Category
export const createCategory = async (
  payload: Dto.CreateCategoryPayloadDto,
): Promise<ApiResponse<Type.CreateCategoryData>> => {
  const { data } = await axiosClient.post("/category", payload);
  return data;
};

// Update Category
export const updateCategory = async (
  categoryId: string,
  payload: Dto.UpdateCategoryPayloadDto,
): Promise<ApiResponse<Type.UpdateCategoryData>> => {
  const { data } = await axiosClient.patch(
    `/category/${categoryId}`,
    payload,
  );
  return data;
};

// Delete Category
export const deleteCategory = async (
  categoryId: string,
): Promise<ApiResponse<Type.DeleteCategoryData>> => {
  const { data } = await axiosClient.delete(`/category/${categoryId}`);
  return data;
};
