import { z } from "zod";
import {
  date,
  id,
  limit,
  page,
  phone,
  positiveNumber,
  search,
  sortOrder,
  text,
} from "@/shared/common.schema";

import { OrderStatus } from "./order.types";

const OrderItemServiceSchema = z.object({
  productServiceId: id,
  details: text,
  quantity: positiveNumber,
});

export const CreateOrderItemSchema = z.object({
  catalogId: id,
  quantity: positiveNumber,
  orderItemServices: z.array(OrderItemServiceSchema),
});

export const CreateOrderSchema = z.object({
  identifierCustomer: z.union([id, phone]),
  amount: positiveNumber.nullable().optional(),
  orderItems: z
    .array(
      z.object({
        catalogId: id,
        quantity: positiveNumber,
        orderItemServices: z.array(OrderItemServiceSchema),
      }),
    )
    .min(1, "يجب إضافة منتج واحد على الأقل"),
});

// Update
export const UpdateOrderSchema = z.object({
  status: z.enum(OrderStatus),
  shipment: z
    .object({
      carrierId: id.optional(),
      trackingNumber: text.optional(),
      customerShippingCost: positiveNumber.optional(),
      actualShippingCost: positiveNumber.optional(),
      returnShippingCost: positiveNumber.optional(),
      deliveredAt: date.optional(),
      notes: text.optional(),
    })
    .optional(),
});

// Get All
export const GetAllOrderSchema = z.object({
  limit,
  page,
  search,
  sortOrder,
  status: z.enum(OrderStatus).optional(),
});

// Get Single
export const GetOrderSchema = z.object({
  orderId: id,
});

// Delete
export const DeleteOrderSchema = z.object({
  orderId: id,
});

// DTOs
export type CreateOrderDto = z.infer<typeof CreateOrderSchema>;
export type UpdateOrderDto = z.infer<typeof UpdateOrderSchema>;
export type GetAllOrderDto = z.infer<typeof GetAllOrderSchema>;
export type GetOrderDto = z.infer<typeof GetOrderSchema>;
export type DeleteOrderDto = z.infer<typeof DeleteOrderSchema>;
export type CreateOrderItemDto = z.infer<typeof CreateOrderItemSchema>;
