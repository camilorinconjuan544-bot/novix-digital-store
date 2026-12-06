"use client";

import { useTransition } from "react";
import type { ReactNode } from "react";

export function ConfirmSubmit({
  children,
  message,
  action,
  className,
  fields,
}: {
  children: ReactNode;
  message: string;
  action: (formData: FormData) => Promise<void>;
  className?: string;
  fields: Record<string, string>;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        if (!window.confirm(message)) return;
        startTransition(() => {
          void action(formData);
        });
      }}
    >
      {Object.entries(fields).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <button type="submit" disabled={pending} className={className}>
        {children}
      </button>
    </form>
  );
}
