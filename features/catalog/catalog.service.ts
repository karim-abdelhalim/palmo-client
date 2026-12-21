import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./catalog.validation";
import type * as Type from "./catalog.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Catalogs
export const getCatalogs = async (
  params: Dto.GetCatalogsDto,
): Promise<ApiResponse<Type.GetCatalogsData>> => {
  const { data } = await axiosClient.get("/catalog", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Catalog
export const getCatalog = async (
  catalogId: string,
): Promise<ApiResponse<Type.GetCatalogData>> => {
  const { data } = await axiosClient.get(`/catalog/${catalogId}`);
  return data;
};

// Create Catalog
export const createCatalog = async (
  payload: Dto.CreateCatalogPayloadDto,
): Promise<ApiResponse<Type.CreateCatalogData>> => {
  const { data } = await axiosClient.post("/catalog", payload);
  return data;
};

// Update Catalog
export const updateCatalog = async (
  catalogId: string,
  payload: Dto.UpdateCatalogPayloadDto,
): Promise<ApiResponse<Type.UpdateCatalogData>> => {
  const { data } = await axiosClient.patch(`/catalog/${catalogId}`, payload);
  return data;
};

// Delete Catalog
export const deleteCatalog = async (
  catalogId: string,
): Promise<ApiResponse<Type.DeleteCatalogData>> => {
  const { data } = await axiosClient.delete(`/catalog/${catalogId}`);
  return data;
};
