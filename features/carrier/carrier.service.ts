import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./carrier.validation";
import type * as Type from "./carrier.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Carriers
export const getCarriers = async (
  params: Dto.GetCarriersDto,
): Promise<ApiResponse<Type.GetCarriersData>> => {
  const { data } = await axiosClient.get("/carrier", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Carrier
export const getCarrier = async (
  carrierId: string,
): Promise<ApiResponse<Type.GetCarrierData>> => {
  const { data } = await axiosClient.get(`/carrier/${carrierId}`);
  return data;
};

// Create Carrier
export const createCarrier = async (
  payload: Dto.CreateCarrierDto,
): Promise<ApiResponse<Type.CreateCarrierData>> => {
  const { data } = await axiosClient.post("/carrier", payload);
  return data;
};

// Update Carrier
export const updateCarrier = async (
  carrierId: string,
  payload: Dto.UpdateCarrierDto,
): Promise<ApiResponse<Type.UpdateCarrierData>> => {
  const { data } = await axiosClient.patch(`/carrier/${carrierId}`, payload);
  return data;
};

// Delete Carrier
export const deleteCarrier = async (
  carrierId: string,
): Promise<ApiResponse<Type.DeleteCarrierData>> => {
  const { data } = await axiosClient.delete(`/carrier/${carrierId}`);
  return data;
};
