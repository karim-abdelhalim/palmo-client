
import type { DefaultValues, FieldValues, Path } from "react-hook-form";
import type { InputConfig } from "./custom-input";

export const getDefaultValues = <T extends FieldValues>({
  useStorage = true,
  storageKey,
  defaultValues,
  inputs,
}: {
  storageKey: string;
  defaultValues?: DefaultValues<T>;
  inputs?: Omit<InputConfig<T>, "form">[];
  useStorage?: boolean;
}): DefaultValues<T> | undefined => {
  if (
    !useStorage ||
    !storageKey ||
    typeof window === "undefined"
  ) {
    return defaultValues;
  }

  try {
    const savedValues = localStorage.getItem(storageKey);

    if (!savedValues) return defaultValues;

    const parsedValues: Record<string, unknown> = JSON.parse(savedValues);

    const inputNames = new Set(
      inputs?.map((input) => input.name) ?? [],
    );

    const filteredValues = Object.fromEntries(
      Object.entries(parsedValues).filter(([key]) =>
        inputNames.has(key as Path<T>),
      ),
    );

    return {
      ...defaultValues,
      ...filteredValues,
    } as DefaultValues<T>;
  } catch {
    return defaultValues;
  }
};