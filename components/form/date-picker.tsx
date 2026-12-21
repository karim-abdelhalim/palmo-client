"use client";

import { format } from "date-fns";

import { ar } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Calendar } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface CustomDatePickerProps {
  value?: Date;
  onChange: (date?: Date) => void;
  placeholder?: string;
  disabled?: boolean;
  dir?: "rtl" | "ltr";
  id?: string;
}

export default function CustomDatePicker({
  value,
  onChange,
  placeholder = "اختار تاريخ",
  disabled,
  dir = "rtl",
  id,
}: CustomDatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          dir={dir}
          className="w-full justify-start text-start font-normal"
        >
          <CalendarIcon className="size-4" />

          {value ? (
            format(value, "PPP", { locale: ar })
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={disabled}
          locale={ar}
        />
      </PopoverContent>
    </Popover>
  );
}
