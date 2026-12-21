import { z } from "zod";

import { id, name, number, sortOrder, text } from "@/shared/common.schema";

// Create Service
export const CreateServiceSchema = z.object({
  name,
  description: text,
});

// Update Service
export const UpdateServiceSchema = z.object({
  name: name.optional(),
  description: text.optional(),
  isActive: z.boolean().optional(),
});

// Get Services
export const GetServicesSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Service
export const GetServiceSchema = z.object({
  serviceId: id,
});

// Delete Service
export const DeleteServiceSchema = z.object({
  serviceId: id,
});

// DTOs
export type CreateServiceDto = z.infer<typeof CreateServiceSchema>;
export type UpdateServiceDto = z.infer<typeof UpdateServiceSchema>;
export type GetServicesDto = z.infer<typeof GetServicesSchema>;
export type GetServiceDto = z.infer<typeof GetServiceSchema>;
export type DeleteServiceDto = z.infer<typeof DeleteServiceSchema>;
