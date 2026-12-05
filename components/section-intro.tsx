"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/button";
import { Overline } from "@/components/overline";
import { useInView } from "@/lib/use-in-view";
import { cn, type SectionIntroFields } from "@/lib/utils";

interface SectionIntroProps extends SectionIntroFields {
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  overlineClassName?: string;
  textBalance?: boolean;
  titleAs?: "h1" | "h2" | "h3";
  animate?: boolean;
}

// Per-element + per-word stagger timings for the entrance animation
const ENTER_BASE_DELAY_MS = 10;
const ENTER_WORD_STEP_MS = 70;
const ENTER_TAIL_GAP_MS = 120;

function enterStyle(delayMs: number): CSSProperties {
  return { animationDelay: `${delayMs}ms` };
}

export function SectionIntro({
  overline,
  overlineClassName,
  title,
  description,
  children,
  buttons,
  align = "center",
  className,
  textBalance = false,
  titleAs: TitleTag = "h2",
  animate = false,
}: SectionIntroProps) {
  const isLeftAligned = align === "left";

  const [rootRef, inView] = useInView<HTMLDivElement>(0.1);
  const animateNow = animate && inView;
  const pendingClass = animate && !animateNow ? "opacity-0" : undefined;
  const runningClass = animateNow ? "animate-fade-up" : undefined;

  const titleWords = animate && title ? title.split(/\s+/).filter(Boolean) : [];
  const descriptionDelay =
    ENTER_BASE_DELAY_MS + titleWords.length * ENTER_WORD_STEP_MS + ENTER_TAIL_GAP_MS;
  const buttonsDelay = descriptionDelay + ENTER_TAIL_GAP_MS;

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex max-w-4xl flex-col gap-4 md:gap-5 xl:max-w-5xl",
        isLeftAligned ? "text-left" : "mx-auto items-center text-center",
        className
      )}
    >
      {overline && (
        <Overline
          className={cn("max-w-full", pendingClass, runningClass, overlineClassName)}
          style={animateNow ? enterStyle(0) : undefined}
        >
          <span className="min-w-0 truncate">{overline}</span>
        </Overline>
      )}

      <div
        className={cn(
          "flex w-full flex-col gap-0.5 md:gap-1.5",
          isLeftAligned ? "items-start" : "items-center"
        )}
      >
        {title && (
          <div
            className={cn(
              "prose max-w-4xl text-ink-dim transition-colors xl:max-w-5xl",
              textBalance ? "text-balance" : "text-pretty"
            )}
          >
            <TitleTag>
              {animate
                ? titleWords.map((word, i) => (
                    <span key={`${i}-${word}`}>
                      <span
                        className={cn(
                          "wrap-anywhere inline-block max-w-full",
                          pendingClass,
                          runningClass
                        )}
                        style={
                          animateNow
                            ? enterStyle(ENTER_BASE_DELAY_MS + i * ENTER_WORD_STEP_MS)
                            : undefined
                        }
                      >
                        {word}
                      </span>
                      {i < titleWords.length - 1 ? " " : ""}
                    </span>
                  ))
                : title}
            </TitleTag>
          </div>
        )}

        {description?.length ? (
          <div
            className={cn(
              "prose max-w-xl text-pretty text-ink-dim xl:max-w-2xl",
              pendingClass,
              runningClass
            )}
            style={animateNow ? enterStyle(descriptionDelay) : undefined}
          >
            {[description].flat().map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        ) : null}
      </div>

      {children}

      {buttons?.length ? (
        <div
          className={cn(
            "mt-2 flex w-full flex-col flex-wrap gap-2 sm:w-auto sm:flex-row md:gap-3",
            isLeftAligned ? "items-start" : "sm:justify-center md:w-auto",
            pendingClass,
            runningClass
          )}
          style={animateNow ? enterStyle(buttonsDelay) : undefined}
        >
          {buttons.map((button) => (
            <Button key={button.href} size="lg" asChild>
              <Link href={button.href}>{button.label}</Link>
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
