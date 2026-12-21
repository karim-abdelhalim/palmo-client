import { z } from "zod";

import {
  id,
  name,
  number,
  positiveNumber,
  sortOrder,
  text,
} from "@/shared/common.schema";

// Create Product
export const CreateProductSchema = z.object({
  name,
  brandId: id.optional(),
  categoryId: id.optional(),
  featured: z.string().optional(),
  rating: positiveNumber,
});

// Update Product
export const UpdateProductSchema = z.object({
  name: name.optional(),
  brandId: id.optional(),
  categoryId: id.optional(),
  featured: z.string().optional(),
  rating: positiveNumber,
  isActive: z.boolean().optional(),
});

// Get Products
export const GetProductsSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  brandId: id.optional(),
  categoryId: id.optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

// Get Single Product
export const GetProductSchema = z.object({
  productId: id,
});

// Delete Product
export const DeleteProductSchema = z.object({
  productId: id,
});

// DTOs
export type CreateProductDto = z.infer<typeof CreateProductSchema>;
export type UpdateProductDto = z.infer<typeof UpdateProductSchema>;
export type GetProductsDto = z.infer<typeof GetProductsSchema>;
export type GetProductDto = z.infer<typeof GetProductSchema>;
export type DeleteProductDto = z.infer<typeof DeleteProductSchema>;
