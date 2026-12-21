import axiosClient from "@/lib/axios-client";
import type { ApiResponse } from "@/types/api-response";
import { removeEmptyValues } from "@/lib/utils";

import type {
  CreateGovernorateDto,
  DeleteGovernorateDto,
  GetGovernorateDto,
  GetGovernoratesDto,
  UpdateGovernorateDto,
} from "./governorate.validation";
import type {
  CreateGovernorateData,
  DeleteGovernorateData,
  GetGovernorateData,
  GetGovernoratesData,
  UpdateGovernorateData,
} from "./governorate.types";

const ENDPOINT = "/governorate";

export const getGovernorates = async (
  params: GetGovernoratesDto,
): Promise<ApiResponse<GetGovernoratesData>> => {
  const { data } = await axiosClient.get(ENDPOINT, {
    params: removeEmptyValues(params),
  });

  return data;
};

export const getGovernorate = async (
  governorateId: GetGovernorateDto["governorateId"],
): Promise<ApiResponse<GetGovernorateData>> => {
  const { data } = await axiosClient.get(`${ENDPOINT}/${governorateId}`);

  return data;
};

export const createGovernorate = async (
  payload: CreateGovernorateDto,
): Promise<ApiResponse<CreateGovernorateData>> => {
  const { data } = await axiosClient.post(ENDPOINT, payload);

  return data;
};

export const updateGovernorate = async (
  governorateId: string,
  payload: UpdateGovernorateDto,
): Promise<ApiResponse<UpdateGovernorateData>> => {
  const { data } = await axiosClient.patch(
    `${ENDPOINT}/${governorateId}`,
    payload,
  );

  return data;
};

export const deleteGovernorate = async (
  governorateId: DeleteGovernorateDto["governorateId"],
): Promise<ApiResponse<DeleteGovernorateData>> => {
  const { data } = await axiosClient.delete(`${ENDPOINT}/${governorateId}`);

  return data;
};