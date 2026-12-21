import { PaginationMeta } from "@/types/api-response";
import { Governorate } from "../governorate/governorate.types";

export interface Customer {
  id: string;
  name: string;
  searchName: string;
  phone: string;
  address: string;
  governorateId: string;
  createdAt: string;
  governorate: Governorate;
  orders: [];
}

export interface GetCustomersData {
  items: Customer[];
  pagination: PaginationMeta;
}

export type GetCustomerData = Customer;
export type CreateCustomerData = Customer;
export type UpdateCustomerData = Customer;
export type DeleteCustomerData = Customer;
