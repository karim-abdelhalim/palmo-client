import { z } from "zod";

import {
  id,
  name,
  number,
  positiveNumber,
  sortOrder,
  text,
  url,
} from "@/shared/common.schema";

// Create Carrier
export const CreateCarrierSchema = z.object({
  name,
  trackingUrl: url.optional(),
  returnShippingCost: positiveNumber,
});

// Update Carrier
export const UpdateCarrierSchema = z.object({
  name: name.optional(),
  trackingUrl: url.optional(),
  returnShippingCost: positiveNumber,
});

// Get Carriers
export const GetCarriersSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Carrier
export const GetCarrierSchema = z.object({
  carrierId: id,
});

// Delete Carrier
export const DeleteCarrierSchema = z.object({
  carrierId: id,
});

// DTOs
export type CreateCarrierDto = z.infer<typeof CreateCarrierSchema>;
export type UpdateCarrierDto = z.infer<typeof UpdateCarrierSchema>;
export type GetCarriersDto = z.infer<typeof GetCarriersSchema>;
export type GetCarrierDto = z.infer<typeof GetCarrierSchema>;
export type DeleteCarrierDto = z.infer<typeof DeleteCarrierSchema>;
