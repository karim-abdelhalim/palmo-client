import { z } from "zod";

import {
  id,
  name,
  number,
  positiveNumber,
  sortOrder,
  text,
} from "@/shared/common.schema";

// Create Governorate
export const CreateGovernorateSchema = z.object({
  name,
  customerShippingCost: positiveNumber,
});

// Update Governorate
export const UpdateGovernorateSchema = z.object({
  name: name.optional(),
  customerShippingCost: positiveNumber.optional(),
  isActive: z.boolean().optional(),
});

// Get Governorates
export const GetGovernoratesSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Governorate
export const GetGovernorateSchema = z.object({
  governorateId: id,
});

// Delete Governorate
export const DeleteGovernorateSchema = z.object({
  governorateId: id,
});

// DTOs
export type CreateGovernorateDto = z.infer<typeof CreateGovernorateSchema>;
export type UpdateGovernorateDto = z.infer<typeof UpdateGovernorateSchema>;
export type GetGovernoratesDto = z.infer<typeof GetGovernoratesSchema>;
export type GetGovernorateDto = z.infer<typeof GetGovernorateSchema>;
export type DeleteGovernorateDto = z.infer<typeof DeleteGovernorateSchema>;
