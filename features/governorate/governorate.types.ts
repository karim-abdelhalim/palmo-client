import type { PaginationMeta } from "@/types/api-response";

export interface Governorate {
  id: string;
  name: string;
  searchName: string;
  customerShippingCost: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetGovernoratesData {
  governorates: Governorate[];
  pagination: PaginationMeta;
}

export type GetGovernorateData = Governorate;
export type CreateGovernorateData = Governorate;
export type UpdateGovernorateData = Governorate;
export type DeleteGovernorateData = Governorate;