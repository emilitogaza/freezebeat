import type * as React from "react";
import { Slot } from "@/lib/slot";
import { cn } from "@/lib/utils";

const baseClasses =
  "inline-flex h-10 w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-4 px-4 text-base font-[600] " +
  "bg-fill-raised text-ink transition-colors duration-200 ease-in-out " +
  "[&>svg]:-ml-0.5 [&>svg]:pointer-events-none [&>svg]:icon-4.5";

export function Overline({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="overline"
      className={cn(baseClasses, className)}
      {...(props as object)}
    >
      {children}
    </Comp>
  );
}
