import axiosClient from "@/lib/axios-client";
import { removeEmptyValues } from "@/lib/utils";

import type { ApiResponse } from "@/types/api-response";

import type * as Type from "./dashboard.types";
import { DashboardStatsDto } from "./dashboard.validation";

export const getDashboardOverview = async (
  params: DashboardStatsDto,
): Promise<ApiResponse<Type.DashboardOverviewDto>> => {
  const { data } = await axiosClient.get("/dashboard/overview", {
    params: removeEmptyValues(params),
  });

  return data;
};