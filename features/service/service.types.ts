import { PaginationMeta } from "@/types/api-response";

export interface Service {
  id: string;
  name: string;
  searchName: string;
  description: string;
  isActive: boolean;
  createdAt: string;
}

export interface GetServicesData {
  items: Service[];
  pagination: PaginationMeta;
}

export type GetServiceData = Service;
export type CreateServiceData = Service;
export type UpdateServiceData = Service;
export type DeleteServiceData = Service;
