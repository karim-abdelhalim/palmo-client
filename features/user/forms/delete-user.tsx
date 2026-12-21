"use client";
import CustomForm from "@/components/form/custom-form";
import { InputType } from "@/components/form/custom-input";
import { DeleteUserSchema } from "../user.validation";
import z from "zod";
import { deleteUser } from "../user.service";
import { User } from "../user.types";

interface DeleteUserFormProps {
  user: User;
  onSuccess?: () => void;
}

export default function DeleteUserForm({
  user,
  onSuccess,
}: DeleteUserFormProps) {
  return (
    <CustomForm
      storageKey="delete-user-form"
      title="حذف المستخدم"
      description={`هل أنت متأكد من حذف المستخدم ${user.name}؟ اكتب كلمة حذف للتأكيد.`}
      submitText="حذف المستخدم"
      schema={DeleteUserSchema.extend({
        confirmation: z.string().refine((value) => value === "حذف", {
          message: "يجب كتابة كلمة حذف للتأكيد",
        }),
      })}
      defaultValues={{
        userId: user.id,
        confirmation: "",
      }}
      inputs={[
        {
          name: "confirmation",
          label: "تأكيد الحذف",
          type: InputType.TEXT,
          placeholder: "اكتب حذف",
        },
      ]}
      onSubmit={() => deleteUser(user.id)}
      onSuccess={onSuccess}
    />
  );
}
