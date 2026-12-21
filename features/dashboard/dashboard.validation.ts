import { date } from "@/shared/common.schema";
import { z } from "zod";

export const DashboardStatsSchema = z.object({
  startDate: date,
  endDate: date,
});
export type DashboardStatsDto = z.infer<typeof DashboardStatsSchema>;
