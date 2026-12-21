export { cn } from "cn";

export const removeEmptyValues = <T extends Record<string, unknown>>(
  params: T,
): Partial<T> => {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  ) as Partial<T>;
};

export const handelDay = (date: Date, type: "start" | "end") => {
  const result = new Date(date);
  if (type === "start") {
    result.setHours(0, 0, 0, 0);
  } else {
    result.setHours(23, 59, 59, 999);
  }
  return result;
};

export const formatDateInput = (date: Date | string) => {
  const value = new Date(date);

  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const generateBarcode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

export const formatCompactNumber = (value: string | number): string => {
  const number = Number(value);

  if (!Number.isFinite(number)) return "0";

  const abs = Math.abs(number);
  const sign = number < 0 ? "-" : "";

  if (abs < 1000) return number.toString();

  const format = (divisor: number, suffix: string) =>
    `${sign}${Number((abs / divisor).toFixed(1))} ${suffix}`;

  if (abs < 1_000_000) return format(1_000, "ألف");
  if (abs < 1_000_000_000) return format(1_000_000, "مليون");
  if (abs < 1_000_000_000_000) return format(1_000_000_000, "مليار");

  return format(1_000_000_000_000, "تريليون");
};
