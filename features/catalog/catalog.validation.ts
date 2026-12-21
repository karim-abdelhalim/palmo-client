import { z } from "zod";

import {
  id,
  name,
  number,
  positiveNumber,
  sortOrder,
  text,
} from "@/shared/common.schema";

const imageFile = z.custom<File>(
  (value) => typeof File !== "undefined" && value instanceof File,
  "يجب اختيار ملف صورة",
);

export const CreateCatalogSchema = z.object({
  productId: id,
  name,
  barcode: text,
  unitPrice: positiveNumber,
  compareAtPrice: positiveNumber,
  unitCost: positiveNumber,
  stock: positiveNumber,
  lowStockThreshold: positiveNumber,
  image: imageFile.optional(),
});

export const UpdateCatalogSchema = z.object({
  name: name.optional(),
  barcode: text.optional(),
  unitPrice: positiveNumber.optional(),
  compareAtPrice: positiveNumber,
  unitCost: positiveNumber.optional(),
  stock: positiveNumber.optional(),
  lowStockThreshold: positiveNumber.optional(),
  isActive: z.boolean().optional(),
  image: imageFile.optional(),
});

// Payloads (اللي بيتبعت للـ API بعد رفع الصورة)
export const CreateCatalogPayloadSchema = z.object({
  productId: id,
  name,
  barcode: text,
  unitPrice: positiveNumber,
  compareAtPrice: positiveNumber.optional(),
  unitCost: positiveNumber,
  stock: positiveNumber,
  lowStockThreshold: positiveNumber,
  imageId: id.optional(),
});

export const UpdateCatalogPayloadSchema = z.object({
  name: name.optional(),
  barcode: text.optional(),
  unitPrice: positiveNumber.optional(),
  compareAtPrice: positiveNumber.optional(),
  unitCost: positiveNumber.optional(),
  stock: positiveNumber.optional(),
  lowStockThreshold: positiveNumber.optional(),
  isActive: z.boolean().optional(),
  imageId: id.optional(),
});

// Get Catalogs
export const GetCatalogsSchema = z.object({
  search: text.optional(),
  productId: id.optional(),
  isActive: z.boolean().optional(),
  inStock: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Catalog
export const GetCatalogSchema = z.object({
  catalogId: id,
});

// Delete Catalog
export const DeleteCatalogSchema = z.object({
  catalogId: id,
});

// DTOs
export type CreateCatalogDto = z.infer<typeof CreateCatalogSchema>;
export type UpdateCatalogDto = z.infer<typeof UpdateCatalogSchema>;
export type CreateCatalogPayloadDto = z.infer<
  typeof CreateCatalogPayloadSchema
>;
export type UpdateCatalogPayloadDto = z.infer<
  typeof UpdateCatalogPayloadSchema
>;
export type GetCatalogsDto = z.infer<typeof GetCatalogsSchema>;
export type GetCatalogDto = z.infer<typeof GetCatalogSchema>;
export type DeleteCatalogDto = z.infer<typeof DeleteCatalogSchema>;
