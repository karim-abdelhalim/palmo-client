import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./product-service.validation";
import type * as Type from "./product-service.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All ProductServices
export const getProductServices = async (
  params: Dto.GetProductServicesDto,
): Promise<ApiResponse<Type.GetProductServicesData>> => {
  const { data } = await axiosClient.get("/product-service", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single ProductService
export const getProductService = async (
  productServiceId: string,
): Promise<ApiResponse<Type.GetProductServiceData>> => {
  const { data } = await axiosClient.get(
    `/product-service/${productServiceId}`,
  );
  return data;
};

// Create ProductService
export const createProductService = async (
  payload: Dto.CreateProductServicePayloadDto,
): Promise<ApiResponse<Type.CreateProductServiceData>> => {
  const { data } = await axiosClient.post("/product-service", payload);
  return data;
};

// Update ProductService
export const updateProductService = async (
  productServiceId: string,
  payload: Dto.UpdateProductServicePayloadDto,
): Promise<ApiResponse<Type.UpdateProductServiceData>> => {
  const { data } = await axiosClient.patch(
    `/product-service/${productServiceId}`,
    payload,
  );
  return data;
};

// Delete ProductService
export const deleteProductService = async (
  productServiceId: string,
): Promise<ApiResponse<Type.DeleteProductServiceData>> => {
  const { data } = await axiosClient.delete(
    `/product-service/${productServiceId}`,
  );
  return data;
};
