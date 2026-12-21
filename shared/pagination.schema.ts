import { z } from "zod";

import { limit, page, search, sortOrder } from "./common.schema.js";

export const PaginationSchema = z.object({
  page,
  limit,
  search,
  sortOrder,
});

export type PaginationDto = z.infer<typeof PaginationSchema>;
