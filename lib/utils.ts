import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge our numeric radius scale so rounded-* conflicts resolve
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: [
        "0",
        "1",
        "1_5",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13",
        "14",
        "15",
        "16",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type LinkValue = { label: string; href: string };

export type SectionIntroFields = {
  overline?: string;
  title?: string;
  description?: string | string[];
  buttons?: LinkValue[];
};

// True if any section intro field has content, each renders on its own
export function hasSectionIntroContent(fields: SectionIntroFields) {
  const { overline, title, description, buttons } = fields;
  return Boolean(overline || title || description?.length || buttons?.length);
}
