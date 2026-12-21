import { ReactNode } from "react";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <section className="flex min-h-dvh items-center justify-center p-2">
      <main className="w-full max-w-sm">{children}</main>
    </section>
  );
}
