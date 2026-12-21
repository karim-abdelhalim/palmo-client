import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./brand.validation";
import type * as Type from "./brand.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Brands
export const getBrands = async (
  params: Dto.GetBrandsDto,
): Promise<ApiResponse<Type.GetBrandsData>> => {
  const { data } = await axiosClient.get("/brand", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Brand
export const getBrand = async (
  brandId: string,
): Promise<ApiResponse<Type.GetBrandData>> => {
  const { data } = await axiosClient.get(`/brand/${brandId}`);
  return data;
};

// Create Brand
export const createBrand = async (
  payload: Dto.CreateBrandPayloadDto,
): Promise<ApiResponse<Type.CreateBrandData>> => {
  const { data } = await axiosClient.post("/brand", payload);
  return data;
};

// Update Brand
export const updateBrand = async (
  brandId: string,
  payload: Dto.UpdateBrandPayloadDto,
): Promise<ApiResponse<Type.UpdateBrandData>> => {
  const { data } = await axiosClient.patch(`/brand/${brandId}`, payload);
  return data;
};

// Delete Brand
export const deleteBrand = async (
  brandId: string,
): Promise<ApiResponse<Type.DeleteBrandData>> => {
  const { data } = await axiosClient.delete(`/brand/${brandId}`);
  return data;
};
