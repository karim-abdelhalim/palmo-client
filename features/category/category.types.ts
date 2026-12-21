import { PaginationMeta } from "@/types/api-response";
import type { Image } from "@/features/media/media.types";

export interface Category {
  id: string;
  name: string;
  searchName: string;
  description: string;
  imageId: string | null;
  image?: Image | null;
  isActive: boolean;
  createdAt: string;
}

export interface GetCategoriesData {
  items: Category[];
  pagination: PaginationMeta;
}

export type GetCategoryData = Category;
export type CreateCategoryData = Category;
export type UpdateCategoryData = Category;
export type DeleteCategoryData = Category;
