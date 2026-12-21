import { z } from "zod";

import { id, number, positiveNumber, sortOrder } from "@/shared/common.schema";

const imageFile = z.custom<File>(
  (value) => typeof File !== "undefined" && value instanceof File,
  "يجب اختيار ملف صورة",
);

export const CreateProductServiceSchema = z.object({
  productId: id,
  serviceId: id,
  unitCost: positiveNumber,
  unitPrice: positiveNumber,
  image: imageFile.optional(),
});

export const UpdateProductServiceSchema = z.object({
  unitCost: positiveNumber.optional(),
  unitPrice: positiveNumber.optional(),
  isActive: z.boolean().optional(),
  image: imageFile.optional(),
});

export const CreateProductServicePayloadSchema = z.object({
  productId: id,
  serviceId: id,
  unitCost: positiveNumber,
  unitPrice: positiveNumber,
  imageId: id.optional(),
});

export const UpdateProductServicePayloadSchema = z.object({
  unitCost: positiveNumber.optional(),
  unitPrice: positiveNumber.optional(),
  isActive: z.boolean().optional(),
  imageId: id.optional(),
});

export const GetProductServicesSchema = z.object({
  productId: id.optional(),
  serviceId: id.optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

export const GetProductServiceSchema = z.object({
  productServiceId: id,
});

export const DeleteProductServiceSchema = z.object({
  productServiceId: id,
});

// DTOs
export type CreateProductServiceDto = z.infer<
  typeof CreateProductServiceSchema
>;
export type UpdateProductServiceDto = z.infer<
  typeof UpdateProductServiceSchema
>;
export type CreateProductServicePayloadDto = z.infer<
  typeof CreateProductServicePayloadSchema
>;
export type UpdateProductServicePayloadDto = z.infer<
  typeof UpdateProductServicePayloadSchema
>;
export type GetProductServicesDto = z.infer<typeof GetProductServicesSchema>;
export type GetProductServiceDto = z.infer<typeof GetProductServiceSchema>;
export type DeleteProductServiceDto = z.infer<
  typeof DeleteProductServiceSchema
>;
