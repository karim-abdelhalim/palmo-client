import { PaginationMeta } from "@/types/api-response";

export interface Carrier {
  id: string;
  name: string;
  searchName: string;
  trackingUrl: string | null;
  returnShippingCost: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetCarriersData {
  items: Carrier[];
  pagination: PaginationMeta;
}

export type GetCarrierData = Carrier;
export type CreateCarrierData = Carrier;
export type UpdateCarrierData = Carrier;
export type DeleteCarrierData = Carrier;
