"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useDialogStore } from "@/store/dialog-store";

export default function CustomDialog() {
  const content = useDialogStore((state) => state.content);
  const isLoading = useDialogStore((state) => state.isLoading);
  const closeDialog = useDialogStore((state) => state.closeDialog);

  return (
    <Dialog
      open={content !== null}
      onOpenChange={(open) => {
        if (!open && !isLoading) closeDialog();
      }}
    >
      <DialogContent
        className="max-h-11/12 overflow-y-auto p-0"
        showCloseButton={false}
        onEscapeKeyDown={(e) => {
          if (isLoading) e.preventDefault();
        }}
        onInteractOutside={(e) => {
          if (isLoading) e.preventDefault();
        }}
      >
        {content}
      </DialogContent>
    </Dialog>
  );
}