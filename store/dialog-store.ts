import { create } from "zustand";
import type { ReactNode } from "react";

interface DialogStore {
  content: ReactNode | null;
  isLoading: boolean;
  openDialog: (content: ReactNode, maxWidth?: string, height?: string) => void;
  closeDialog: () => void;
  setLoading: (isLoading: boolean) => void;
}

export const useDialogStore = create<DialogStore>((set) => ({
  content: null,
  maxWidth: "max-w-lg",
  height: "h-fit",
  isLoading: false,

  openDialog: (content) => set({ content }),

  closeDialog: () =>
    set((state) => (state.isLoading ? state : { content: null })),

  setLoading: (isLoading) => set({ isLoading }),
}));
