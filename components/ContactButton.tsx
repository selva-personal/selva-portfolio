"use client";

import { opensDialog } from "@/lib/opens-dialog";
import { openContact } from "./contact-event";

export function ContactButton({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      {...opensDialog("contact-dialog")}
      aria-haspopup="dialog"
      onClick={(event) => {
        // Safari doesn't focus a clicked button, and closing returns focus here.
        event.currentTarget.focus();
        openContact();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
