import { z } from "zod";

import { id, name, number, sortOrder, text } from "@/shared/common.schema";

const imageFile = z.custom<File>(
  (value) => typeof File !== "undefined" && value instanceof File,
  "يجب اختيار ملف صورة",
);

export const CreateBrandSchema = z.object({
  name,
  image: imageFile.optional(),
});

export const UpdateBrandSchema = z.object({
  name: name.optional(),
  image: imageFile.optional(),
});

export const CreateBrandPayloadSchema = z.object({
  name,
  imageId: id.optional(),
});

export const UpdateBrandPayloadSchema = z.object({
  name: name.optional(),
  imageId: id.optional(),
});

export const GetBrandsSchema = z.object({
  search: text.optional(),
  isActive: z.boolean().optional(),
  page: number.default(1),
  limit: number.default(10),
  sortOrder: sortOrder.default("desc"),
});

export const GetBrandSchema = z.object({
  brandId: id,
});

export const DeleteBrandSchema = z.object({
  brandId: id,
});

// DTOs
export type CreateBrandDto = z.infer<typeof CreateBrandSchema>;
export type UpdateBrandDto = z.infer<typeof UpdateBrandSchema>;
export type CreateBrandPayloadDto = z.infer<typeof CreateBrandPayloadSchema>;
export type UpdateBrandPayloadDto = z.infer<typeof UpdateBrandPayloadSchema>;
export type GetBrandsDto = z.infer<typeof GetBrandsSchema>;
export type GetBrandDto = z.infer<typeof GetBrandSchema>;
export type DeleteBrandDto = z.infer<typeof DeleteBrandSchema>;
