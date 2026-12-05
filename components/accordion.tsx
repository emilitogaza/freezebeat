"use client";

import { Plus } from "lucide-react";
import { m } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export function Accordion({
  question,
  answer,
  className,
}: {
  question: string;
  answer: string | string[];
  className?: string;
}) {
  const [isActive, setIsActive] = useState(false);
  const panelId = useId();

  return (
    <div
      className={cn(
        "overflow-hidden rounded-6 transition-colors duration-800 ease-in-out",
        className
      )}
    >
      <button
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-3 pr-3 pl-5 text-left lg:gap-6 lg:pl-8"
        onClick={() => setIsActive(!isActive)}
        type="button"
        aria-expanded={isActive}
        aria-controls={panelId}
      >
        <h4 className="text-pretty text-lg lg:text-xl">{question}</h4>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-5 bg-fill lg:size-14 lg:rounded-6">
          <m.span
            className="flex"
            initial={{ rotate: 0 }}
            animate={{ rotate: isActive ? -45 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <Plus className="icon-6 icon-bold" />
          </m.span>
        </span>
      </button>

      <m.div
        id={panelId}
        inert={!isActive}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.5, 0, 0.1, 1] }}
        className="overflow-hidden"
      >
        <div className="prose text-pretty pt-1 pr-5 pb-5 pl-5 text-ink-dim lg:pr-20 lg:pl-8">
          {[answer].flat().map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </m.div>
    </div>
  );
}
