import type * as React from "react";
import { Slot } from "@/lib/slot";
import { cn } from "@/lib/utils";

// Tokens only. Inside a themed card the surface-* utilities remap them, so one set of classes fits every card
const variantClasses = {
  default: "bg-brand text-brand-ink hover:bg-brand/90 outline-brand/70 selection-light",
  secondary:
    "bg-fill-raised text-ink hover:bg-fill-raised/70 outline-brand/70 selection-brand",
  outline: "border border-border text-ink hover:bg-fill-raised outline-brand/70",
  ghost: "text-ink hover:bg-fill-raised outline-brand/70",
  link: "text-brand underline underline-offset-4 hover:underline-offset-5 outline-brand/70",
  destructive: "bg-error text-ink-flip hover:bg-error/90 outline-error",
  dark: "bg-fill-dark text-ink-flip outline-fill-dark/10 hover:outline-8 duration-300 ease-out selection-brand",
} as const;

const sizeClasses = {
  default:
    "h-12 gap-1.5 rounded-5 px-5 [&>svg:first-child]:-ml-0.5 [&>svg:last-child]:-mr-0.5 [&_svg:not([class*='size-']):not([class*='icon-'])]:icon-5",
  sm: "h-10 gap-1 rounded-4 px-4 text-sm [&_svg:not([class*='size-']):not([class*='icon-'])]:icon-4",
  lg: "h-14 gap-1.5 rounded-6 px-7 [&>svg:first-child]:-ml-1 [&>svg:last-child]:-mr-1 [&_svg:not([class*='size-']):not([class*='icon-'])]:icon-5",
  icon: "size-12 rounded-5 px-0 [&_svg:not([class*='size-']):not([class*='icon-'])]:icon-5",
  link: "h-auto rounded-2 px-0 py-1 [&_svg:not([class*='size-']):not([class*='icon-'])]:icon-5",
} as const;

const baseClasses =
  "inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap font-[700] " +
  "transition-all duration-200 ease-in-out active:opacity-50 " +
  "outline-0 outline-offset-0 focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 hover:[&_svg]:[animation:var(--animate-wiggle-grow)]";

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      {...(props as object)}
    />
  );
}
