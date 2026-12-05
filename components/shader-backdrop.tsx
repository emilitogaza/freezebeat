"use client";

import type { MeshGradientProps } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { CardTheme } from "@/components/layout/section";
import { cn } from "@/lib/utils";

const MeshGradient = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.MeshGradient),
  { ssr: false }
);

// WebGL cannot read CSS variables so the palettes live here
// Paper only parses whole numbers in the comma form, hsl(195, 62%, 92%)
// Keep each palette inside the lightness band its card text can sit on
const palettes: Record<CardTheme, string[]> = {
  Base: [
    "hsl(195, 62%, 92%)",
    "hsl(195, 60%, 95%)",
    "hsl(195, 58%, 89%)",
    "hsl(200, 60%, 90%)",
    "hsl(190, 60%, 94%)",
    "hsl(195, 62%, 87%)",
  ],
  Brand: [
    "hsl(337, 100%, 59%)",
    "hsl(337, 100%, 64%)",
    "hsl(330, 100%, 68%)",
    "hsl(345, 100%, 62%)",
    "hsl(337, 100%, 59%)",
    "hsl(320, 90%, 66%)",
  ],
};

export function ShaderBackdrop({
  theme,
  className,
  speed = 0.24,
  ...props
}: Omit<MeshGradientProps, "colors"> & { theme?: string | null }) {
  const reduceMotion = useReducedMotion();
  // A random start time and angle so no two loads show the same gradient
  const [seed] = useState(() => ({
    frame: Math.random() * 1_000_000,
    rotation: Math.random() * 360,
  }));

  return (
    <MeshGradient
      aria-hidden
      colors={palettes[theme && theme in palettes ? (theme as CardTheme) : "Base"]}
      distortion={1}
      swirl={1}
      scale={1.48}
      // A soft gradient upscales cleanly so it renders small to spare the GPU
      minPixelRatio={1}
      maxPixelCount={250_000}
      {...seed}
      {...props}
      speed={reduceMotion ? 0 : speed}
      className={cn(
        // Gecko hands a bare canvas to the GPU compositor and skips the rounded clip
        // The mask keeps it in the page so the card can round it
        "pointer-events-none absolute inset-0 -z-10 animate-fade-in rounded-[inherit] [animation-duration:5000ms] [mask-image:linear-gradient(#000_0_0)]",
        className
      )}
    />
  );
}
