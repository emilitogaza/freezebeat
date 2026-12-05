import { cn } from "@/lib/utils";

export type CardTheme = "Base" | "Brand";

// A card sets its own surface, the surface-* utilities in globals.css re-theme what is inside
const cardThemeClasses: Record<CardTheme, string> = {
  Base: "bg-fill-raised text-ink",
  Brand: "surface-brand bg-fill-raised text-ink",
};

export function cardTheme(value?: string | null) {
  return cardThemeClasses[
    value && value in cardThemeClasses ? (value as CardTheme) : "Base"
  ];
}

export function Section({
  children,
  className,
  removeTopPadding = false,
  removeBottomPadding = false,
  ...props
}: React.ComponentProps<"section"> & {
  removeTopPadding?: boolean | null;
  removeBottomPadding?: boolean | null;
  "data-slice-type"?: string;
  "data-slice-variation"?: string;
}) {
  const sliceName = [props["data-slice-type"], props["data-slice-variation"]]
    .filter(Boolean)
    .join("-");

  return (
    <section
      {...props}
      className={cn(
        "bg-fill py-8 text-ink selection-brand md:py-12 lg:py-16",
        removeTopPadding && "pt-0 md:pt-0 lg:pt-0",
        removeBottomPadding && "pb-0 md:pb-0 lg:pb-0",
        className
      )}
    >
      {children}

      {process.env.NODE_ENV !== "production" && sliceName && (
        <div className="pointer-events-none sticky bottom-4 z-50 h-0">
          <span className="absolute right-16 bottom-1 flex h-8 items-center rounded-2 bg-fill-dark/70 px-2.5 font-medium text-ink-flip text-xs backdrop-blur-md">
            {sliceName}
          </span>
        </div>
      )}
    </section>
  );
}
