import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./service.validation";
import type * as Type from "./service.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Services
export const getServices = async (
  params: Dto.GetServicesDto,
): Promise<ApiResponse<Type.GetServicesData>> => {
  const { data } = await axiosClient.get("/service", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Service
export const getService = async (
  serviceId: string,
): Promise<ApiResponse<Type.GetServiceData>> => {
  const { data } = await axiosClient.get(`/service/${serviceId}`);
  return data;
};

// Create Service
export const createService = async (
  payload: Dto.CreateServiceDto,
): Promise<ApiResponse<Type.CreateServiceData>> => {
  const { data } = await axiosClient.post("/service", payload);
  return data;
};

// Update Service
export const updateService = async (
  serviceId: string,
  payload: Dto.UpdateServiceDto,
): Promise<ApiResponse<Type.UpdateServiceData>> => {
  const { data } = await axiosClient.patch(`/service/${serviceId}`, payload);
  return data;
};

// Delete Service
export const deleteService = async (
  serviceId: string,
): Promise<ApiResponse<Type.DeleteServiceData>> => {
  const { data } = await axiosClient.delete(`/service/${serviceId}`);
  return data;
};
