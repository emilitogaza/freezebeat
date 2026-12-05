import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  reducePadding,
}: {
  children: React.ReactNode;
  className?: string;
  reducePadding?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-360 px-4 md:px-6 lg:px-8 2xl:max-w-400 3xl:max-w-440",
        className,
        reducePadding && "px-2"
      )}
    >
      {children}
    </div>
  );
}
