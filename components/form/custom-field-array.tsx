"use client";
import CustomInput, { InputConfig } from "@/components/form/custom-input";
import { Button } from "@/components/ui/button";
import { Plus, Trash } from "lucide-react";
import {
  FieldArray,
  FieldArrayPath,
  FieldValues,
  Path,
  useFieldArray,
  UseFormReturn,
} from "react-hook-form";

export interface CustomFieldArrayProps<T extends FieldValues> {
  name: FieldArrayPath<T>;
  inputs: Omit<InputConfig<T>, "form">[];
  form: UseFormReturn<T>;
  defaultValue: FieldArray<T>;
}

export default function CustomFieldArray<T extends FieldValues>({
  name,
  inputs,
  form,
  defaultValue,
}: CustomFieldArrayProps<T>) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name,
  });

  return fields.map((_, i) => (
    <div key={i} className="space-y-4">
      {inputs.map(({ name: nameInput, ...input }) => (
        <CustomInput
          key={nameInput}
          form={form}
          name={`${name}.${i}.${nameInput.split(".").at(-1)}` as Path<T>}
          {...input}
        />
      ))}
      <div className="flex items-center gap-3">
        <Button variant={"destructive"} onClick={() => remove(i)}>
          حذف
          <Trash />
        </Button>
        {fields.length - 1 === i && (
          <Button variant={"outline"} onClick={() => append(defaultValue)}>
            اضافة
            <Plus />
          </Button>
        )}
      </div>
    </div>
  ));
}
