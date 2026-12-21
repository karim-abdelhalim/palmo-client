"use client";
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from "react-hook-form";

import { Field, FieldLabel, FieldError, FieldContent } from "../ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import ImageUpload from "./image-upload";
import Link from "next/link";
import CustomDatePicker from "./date-picker";

export enum InputType {
  TEXT = "text",
  EMAIL = "email",
  PASSWORD = "password",
  NUMBER = "number",
  SWITCH = "switch",
  SELECT = "select",
  TEXTAREA = "textarea",
  DATE = "date",
  TEL = "tel",
  IMAGE = "image",
}

const dirLTR: InputType[] = [
  InputType.EMAIL,
  InputType.PASSWORD,
  InputType.NUMBER,
  InputType.TEL,
  InputType.DATE,
];

export interface SelectConfig {
  options: { label: string; value: string }[];
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
}

export interface ImageConfig {
  previewUrl?: string | null;
  deferUpload?: boolean;
}

export interface InputConfig<T extends FieldValues> {
  name: Path<T>;
  type: InputType;
  label: string;
  form: UseFormReturn<T>;
  dir?: "rtl" | "ltr";
  readOnly?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  placeholder?: string;
  select?: SelectConfig;
  image?: ImageConfig;
  link?: {
    label: string;
    href: string;
  };
  onChange?: (value: unknown) => void;
}

export default function CustomInput<T extends FieldValues>({
  name,
  type,
  label,
  placeholder,
  form,
  dir,
  select,
  image,
  link,
  readOnly,
  disabled,
  onChange,
  hidden,
}: InputConfig<T>) {
  if (hidden) return null;
  const renderInput = () => {
    switch (type) {
      case InputType.TEXTAREA:
        return (
          <Textarea
            id={name}
            placeholder={placeholder}
            readOnly={readOnly}
            disabled={disabled}
            {...form.register(name, {
              onChange: (e) => onChange?.(e.target.value),
            })}
          />
        );

      case InputType.SWITCH:
        return (
          <Controller
            name={name}
            control={form.control}
            defaultValue={false as never}
            render={({ field }) => (
              <Switch
                id={name}
                checked={field.value ?? false}
                onCheckedChange={(value) => {
                  field.onChange(value);
                  onChange?.(value);
                }}
                onBlur={field.onBlur}
              />
            )}
          />
        );

      case InputType.SELECT:
        return (
          <Controller
            name={name}
            control={form.control}
            render={({ field }) => (
              <Select
                dir={dir}
                value={field.value ?? ""}
                onValueChange={(value) => {
                  field.onChange(value);
                  onChange?.(value);
                }}
              >
                <SelectTrigger id={name}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>

                <SelectContent>
                  {(select?.options ?? []).map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}

                  {select?.hasMore && (
                    <div className="border-t p-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="w-full"
                        disabled={select.isLoadingMore}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          void select.onLoadMore?.();
                        }}
                      >
                        {select.isLoadingMore
                          ? "جاري التحميل..."
                          : "عرض المزيد"}
                      </Button>
                    </div>
                  )}
                </SelectContent>
              </Select>
            )}
          />
        );

      case InputType.IMAGE:
        return (
          <Controller
            name={name}
            control={form.control}
            render={({ field }) => (
              <ImageUpload
                id={name}
                initialUrl={image?.previewUrl}
                deferUpload={image?.deferUpload}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        );

      case InputType.NUMBER:
        return (
          <Input
            type="number"
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            {...form.register(name, {
              onChange: (e) => onChange?.(e.target.valueAsNumber),
              valueAsNumber: true,
            })}
          />
        );
      case InputType.DATE:
        return (
          <Controller
            name={name}
            control={form.control}
            render={({ field }) => (
              <CustomDatePicker
                id={name}
                value={field.value ? new Date(field.value) : undefined}
                onChange={(date) => {
                  field.onChange(date);
                  onChange?.(date);
                }}
                placeholder={placeholder}
                disabled={disabled}
                dir={dir}
              />
            )}
          />
        );

      default:
        return (
          <Input
            id={name}
            type={type}
            readOnly={readOnly}
            disabled={disabled}
            placeholder={placeholder}
            dir={dirLTR.includes(type) ? "ltr" : undefined}
            {...form.register(name, {
              onChange: (e) => onChange?.(e.target.value),
            })}
          />
        );
    }
  };

  return (
    <Field>
      <FieldContent>
        <FieldLabel htmlFor={name}>{label}</FieldLabel>
      </FieldContent>

      {renderInput()}

      <FieldError errors={[form.getFieldState(name).error]} />

      {link && (
        <Button className="w-fit! self-start -mt-3" variant="link" asChild>
          <Link href={link.href}>{link.label}</Link>
        </Button>
      )}
    </Field>
  );
}
