import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./product.validation";
import type * as Type from "./product.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Products
export const getProducts = async (
  params: Dto.GetProductsDto,
): Promise<ApiResponse<Type.GetProductsData>> => {
  const { data } = await axiosClient.get("/product", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Product
export const getProduct = async (
  productId: string,
): Promise<ApiResponse<Type.GetProductData>> => {
  const { data } = await axiosClient.get(`/product/${productId}`);
  return data;
};

// Create Product
export const createProduct = async (
  payload: Dto.CreateProductDto,
): Promise<ApiResponse<Type.CreateProductData>> => {
  const { data } = await axiosClient.post("/product", payload);
  return data;
};

// Update Product
export const updateProduct = async (
  productId: string,
  payload: Dto.UpdateProductDto,
): Promise<ApiResponse<Type.UpdateProductData>> => {
  const { data } = await axiosClient.patch(`/product/${productId}`, payload);
  return data;
};

// Delete Product
export const deleteProduct = async (
  productId: string,
): Promise<ApiResponse<Type.DeleteProductData>> => {
  const { data } = await axiosClient.delete(`/product/${productId}`);
  return data;
};
