import { z } from "zod";

import {
  id,
  name,
  number,
  phone,
  sortOrder,
  text,
} from "@/shared/common.schema";

// Create Customer
export const CreateCustomerSchema = z.object({
  name,
  phone,
  address: text,
  governorateId: id,
});

// Update Customer
export const UpdateCustomerSchema = z.object({
  name: name.optional(),
  phone: phone.optional(),
  address: text.optional(),
  governorateId: id.optional(),
});

// Get Customers
export const GetCustomersSchema = z.object({
  search: text.optional(),
  governorateId: id.optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Customer
export const GetCustomerSchema = z.object({
  customerId: id,
});

// Delete Customer
export const DeleteCustomerSchema = z.object({
  customerId: id,
});

// DTOs
export type CreateCustomerDto = z.infer<typeof CreateCustomerSchema>;
export type UpdateCustomerDto = z.infer<typeof UpdateCustomerSchema>;
export type GetCustomersDto = z.infer<typeof GetCustomersSchema>;
export type GetCustomerDto = z.infer<typeof GetCustomerSchema>;
export type DeleteCustomerDto = z.infer<typeof DeleteCustomerSchema>;
