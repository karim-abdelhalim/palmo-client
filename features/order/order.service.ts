import axiosClient from "@/lib/axios-client";

import type { ApiResponse } from "@/types/api-response";

import type * as Dto from "./order.validation";
import type * as Type from "./order.types";
import { removeEmptyValues } from "@/lib/utils";

// Get All Orders
export const getOrders = async (
  params: Dto.GetAllOrderDto,
): Promise<ApiResponse<Type.GetOrdersData>> => {
  const { data } = await axiosClient.get("/order", {
    params: removeEmptyValues(params),
  });

  return data;
};

// Get Single Order
export const getOrder = async (
  orderId: string,
): Promise<ApiResponse<Type.GetOrderData>> => {
  const { data } = await axiosClient.get(`/order/${orderId}`);
  return data;
};

// Create Order
export const createOrder = async (
  payload: Dto.CreateOrderDto,
): Promise<ApiResponse<Type.CreateOrderData>> => {
  const { data } = await axiosClient.post("/order", payload);
  return data;
};

// Update Order (الحالة + الشحنة)
export const updateOrder = async (
  orderId: string,
  payload: Dto.UpdateOrderDto,
): Promise<ApiResponse<Type.UpdateOrderData>> => {
  if (payload.status !== "SHIPPED") delete payload.shipment;
  const { data } = await axiosClient.patch(`/order/${orderId}`, payload);
  return data;
};

// Delete Order
export const deleteOrder = async (
  orderId: string,
): Promise<ApiResponse<Type.DeleteOrderData>> => {
  const { data } = await axiosClient.delete(`/order/${orderId}`);
  return data;
};
