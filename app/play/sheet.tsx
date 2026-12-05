"use client";

import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: a click on the backdrop closes it, Escape already does for keyboards
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fb-sheet fixed inset-x-0 top-auto bottom-0 m-0 max-h-[92dvh] w-full max-w-none rounded-t-8 bg-fill p-0 text-ink backdrop:bg-fill-dark/60 sm:inset-0 sm:m-auto sm:h-fit sm:max-w-lg sm:rounded-8"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-center justify-between gap-4 px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
          <h2 className="text-3xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-11 shrink-0 place-items-center rounded-4 bg-fill-raised transition-colors hover:bg-fill-raised/60"
          >
            <X className="icon-5 icon-bold" />
          </button>
        </header>
        <div className="flex flex-col gap-3 overflow-y-auto px-5 pb-8 *:shrink-0 sm:px-6">
          {children}
        </div>
      </div>
    </dialog>
  );
}
