"use client";
import { DefaultValues, FieldValues, useForm, useWatch } from "react-hook-form";
import CustomInput, { InputConfig } from "@/components/form/custom-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ReactNode, useEffect } from "react";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { useDialogStore } from "@/store/dialog-store";
import { ZodType } from "zod";
import handleApiError from "@/lib/handle-api-error";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomFieldArray, {
  CustomFieldArrayProps,
} from "@/components/form/custom-field-array";
import { getDefaultValues } from "./get-default-values";

export interface CustomFormProps<T extends FieldValues, R = void> {
  defaultValues?: DefaultValues<T>;
  storageKey: string;
  useStorage?: boolean;
  title?: string;
  description?: string;
  submitText?: string;
  dir?: "rtl" | "ltr";
  inputs?: Omit<InputConfig<T>, "form">[];
  fieldArray?: Omit<CustomFieldArrayProps<T>, "form">[];
  first?: "fieldArray" | "inputs";
  cardAction?: ReactNode;
  onCancel?: () => void;
  onSuccess?: (data: Awaited<R>) => void;
  onSubmit: (data: T) => R | Promise<R>;
  schema?: ZodType<T, T>;
}

export default function CustomForm<T extends FieldValues, R = void>({
  inputs,
  fieldArray,
  first = "inputs",
  onSubmit,
  description,
  dir,
  onCancel,
  onSuccess,
  submitText,
  title,
  cardAction,
  defaultValues,
  schema,
  storageKey,
  useStorage,
}: CustomFormProps<T, R>) {
  const { setLoading, closeDialog } = useDialogStore();

  const defaultValuesStorage = getDefaultValues({
    storageKey,
    defaultValues,
    inputs,
    useStorage,
  });

  const form = useForm<T>({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues: defaultValuesStorage,
  });

  const watchedValues = useWatch({
    control: form.control,
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(watchedValues));
  }, [watchedValues, storageKey]);

  const handleFormSubmit = async (values: T) => {
    try {
      setLoading(true);
      const res: Awaited<R> = await onSubmit(values);
      if (onSuccess) {
        onSuccess(res);
      }
      setLoading(false);
      localStorage.removeItem(storageKey);
      closeDialog();
    } catch (error) {
      setLoading(false);
      handleApiError(error);
    }
  };

  return (
    <Card>
      <CardHeader dir={dir}>
        {title && <CardTitle>{title}</CardTitle>}
        {description && <CardDescription>{description}</CardDescription>}
        {cardAction && <CardAction>{cardAction}</CardAction>}
      </CardHeader>
      <form
        dir={dir}
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="space-y-6"
      >
        <CardContent>
          <FieldGroup>
            {first === "fieldArray" ? (
              <>
                {fieldArray?.map((array) => (
                  <CustomFieldArray key={array.name} form={form} {...array} />
                ))}
                {inputs?.map((input) => (
                  <CustomInput form={form} key={input.name} {...input} />
                ))}
              </>
            ) : (
              <>
                {inputs?.map((input) => (
                  <CustomInput form={form} key={input.name} {...input} />
                ))}
                {fieldArray?.map((array) => (
                  <CustomFieldArray key={array.name} form={form} {...array} />
                ))}
              </>
            )}
          </FieldGroup>
        </CardContent>

        <CardFooter className="grid grid-cols-2">
          {onCancel && (
            <Button
              type="button"
              variant="destructive"
              onClick={onCancel}
              disabled={form.formState.isSubmitting}
            >
              إلغاء
            </Button>
          )}

          <Button
            className={onCancel ? "col-span-1" : "col-span-2"}
            type="submit"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <div className="flex items-center gap-1">
                <Spinner />
                {`جاري ${submitText}...`}
              </div>
            ) : (
              (submitText ?? "حفظ")
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
