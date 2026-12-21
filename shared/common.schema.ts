import { Role } from "@/features/user/user.types";
import z from "zod";

// Pagination
export const page = z.number().int().min(1).default(1);

export const limit = z.number().int().min(1).max(100).default(10);

export const search = z.string().trim().optional();

export const sortOrder = z.enum(["asc", "desc"]).default("desc");

// User
export const name = z.string().trim().min(2, "الاسم يجب ألا يقل عن حرفين");

export const email = z.email("البريد الإلكتروني غير صحيح").trim();

export const phone = z.preprocess(
  (value: string) => {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("20")) {
      digits = digits.slice(2);
    }
    if (!digits.startsWith("0")) {
      digits = `0${digits}`;
    }
    return digits;
  },
  z.string().regex(/^01[0125][0-9]{8}$/, "رقم الهاتف غير صحيح"),
);

export const id = z.uuid("المعرف خطأ");

export const identifier = z.union([email, phone, id]);

export const password = z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف");

export const userRole = z.enum(Role);

export const boolean = z.enum(["true", "false"])

export const number = z.preprocess((value) => {
  if (
    value === "" ||
    value === undefined ||
    value === null ||
    Number.isNaN(value)
  ) {
    return null;
  }

  return value;
}, z.number().min(0).nullable());

export const positiveNumber = z.number();

export const text = z.string();

export const url = z.string();

export const date = z.date();
