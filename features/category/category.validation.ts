import { z } from "zod";

import { id, name, number, sortOrder, text } from "@/shared/common.schema";

const imageFile = z.custom<File>(
  (value) => typeof File !== "undefined" && value instanceof File,
  "يجب اختيار ملف صورة",
);

export const CreateCategorySchema = z.object({
  name,
  description: text,
  image: imageFile.optional(),
});

export const UpdateCategorySchema = z.object({
  name: name.optional(),
  description: text.optional(),
  image: imageFile.optional(),
});

export const CreateCategoryPayloadSchema = z.object({
  name,
  description: text,
  imageId: id.optional(),
});

export const UpdateCategoryPayloadSchema = z.object({
  name: name.optional(),
  description: text.optional(),
  imageId: id.optional(),
});

export const GetCategoriesSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

export const GetCategorySchema = z.object({
  categoryId: id,
});

export const DeleteCategorySchema = z.object({
  categoryId: id,
});

// DTOs
export type CreateCategoryDto = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryDto = z.infer<typeof UpdateCategorySchema>;
export type CreateCategoryPayloadDto = z.infer<
  typeof CreateCategoryPayloadSchema
>;
export type UpdateCategoryPayloadDto = z.infer<
  typeof UpdateCategoryPayloadSchema
>;
export type GetCategoriesDto = z.infer<typeof GetCategoriesSchema>;
export type GetCategoryDto = z.infer<typeof GetCategorySchema>;
export type DeleteCategoryDto = z.infer<typeof DeleteCategorySchema>;
