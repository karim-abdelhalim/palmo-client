import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./customer.validation";
import type * as Type from "./customer.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Customers
export const getCustomers = async (
  params: Dto.GetCustomersDto,
): Promise<ApiResponse<Type.GetCustomersData>> => {
  const { data } = await axiosClient.get("/customer", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Customer
export const getCustomer = async (
  customerId: string,
): Promise<ApiResponse<Type.GetCustomerData>> => {
  const { data } = await axiosClient.get(`/customer/${customerId}`);
  return data;
};

// Create Customer
export const createCustomer = async (
  payload: Dto.CreateCustomerDto,
): Promise<ApiResponse<Type.CreateCustomerData>> => {
  const { data } = await axiosClient.post("/customer", payload);
  return data;
};

// Update Customer
export const updateCustomer = async (
  customerId: string,
  payload: Dto.UpdateCustomerDto,
): Promise<ApiResponse<Type.UpdateCustomerData>> => {
  const { data } = await axiosClient.patch(`/customer/${customerId}`, payload);
  return data;
};

// Delete Customer
export const deleteCustomer = async (
  customerId: string,
): Promise<ApiResponse<Type.DeleteCustomerData>> => {
  const { data } = await axiosClient.delete(`/customer/${customerId}`);
  return data;
};
