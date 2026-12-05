import { ListMusic, Pause, Play, SkipForward, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

function Screen({ frozen = false, className }: { frozen?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col px-[5.1cqw] pt-[4.1cqw] pb-[7.2cqw]",
        frozen ? "bg-fill text-ink" : "bg-brand text-brand-ink",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="font-[750] text-[5.1cqw] tracking-[-0.01em]">Freezebeat</span>
        <span className="flex gap-[2cqw]">
          {[ListMusic, SlidersHorizontal].map((Icon, index) => (
            <span
              key={index}
              className="flex size-[11.3cqw] items-center justify-center rounded-3 border-2 border-current/25"
            >
              <Icon className="icon-3.5 lg:icon-4" />
            </span>
          ))}
        </span>
      </div>

      <div className="mt-[10.3cqw] flex flex-col gap-[2.6cqw]">
        <p
          className={cn(
            "origin-left font-[800] text-[23.6cqw] leading-[0.9] tracking-[-0.045em]",
            !frozen && "animate-beat motion-reduce:animate-none"
          )}
        >
          {frozen ? "Freeze!" : "Dance!"}
        </p>
        <p className="font-[500] text-[4.6cqw] leading-[1.4]">
          {frozen
            ? "Nobody moves. Anyone who wobbles is out."
            : "Keep moving. The music stops when you least expect it."}
        </p>
      </div>

      <div className="grid flex-1 place-items-center">
        <div
          className={cn(
            "flex size-[62.6cqw] flex-col items-center justify-center gap-[1.6cqw] rounded-12 ring-[length:3.6cqw]",
            frozen
              ? "bg-brand text-brand-ink ring-brand/20"
              : "bg-fill-raised text-ink ring-fill-raised/30"
          )}
        >
          {frozen ? (
            <Play className="icon-10 fill-current xl:icon-11" />
          ) : (
            <Pause className="icon-11 fill-current lg:icon-12" />
          )}
          <span className="font-[800] text-[7.2cqw] leading-none">
            {frozen ? "Resume" : "Stop now"}
          </span>
          {frozen && (
            <span className="font-[600] text-[4.1cqw] tabular-nums">Frozen 0:04</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-[3cqw] rounded-5 bg-fill-raised py-[3.6cqw] pr-[3.6cqw] pl-[4.6cqw] text-ink">
        <div className="flex min-w-0 flex-1 flex-col gap-[1.5cqw]">
          <span className="truncate font-[750] text-[4.4cqw]">Disco con Tutti</span>
          <span className="truncate text-[3.6cqw] text-ink-dim">
            Disco · 115 BPM · 1:12 / 3:56
          </span>
          <span className="h-[1.5cqw] overflow-hidden rounded-1 bg-brand/25">
            <span className="block h-full w-[30%] rounded-1 bg-brand" />
          </span>
        </div>
        <span className="flex size-[12.3cqw] shrink-0 items-center justify-center rounded-3 bg-fill-dark text-ink-flip">
          {frozen ? (
            <Play className="icon-3.5 fill-current lg:icon-4" />
          ) : (
            <Pause className="icon-3.5 fill-current lg:icon-4" />
          )}
        </span>
        <span className="flex size-[12.3cqw] shrink-0 items-center justify-center rounded-3 border-2 border-border bg-fill-raised">
          <SkipForward className="icon-3.5 lg:icon-4" />
        </span>
      </div>
    </div>
  );
}

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative w-72 shrink-0 select-none rounded-14 bg-fill-dark p-2 shadow-float lg:w-76 xl:w-80",
        className
      )}
    >
      <div className="@container relative aspect-[390/844] overflow-hidden rounded-12">
        <Screen />
        <Screen frozen className="animate-freeze-flip motion-reduce:hidden" />
      </div>
    </div>
  );
}
