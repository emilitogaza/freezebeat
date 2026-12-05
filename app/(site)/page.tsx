import type { Metadata } from "next";
import landing from "@/content/landing.json";
import { CalloutSplit, type CalloutSplitProps } from "@/sections/callout-split";
import { FAQList, type FAQListProps } from "@/sections/faq-list";
import { HeroSplit, type HeroSplitProps } from "@/sections/hero-split";
import { ProcessLinear, type ProcessLinearProps } from "@/sections/process-linear";
import { StatsStack, type StatsStackProps } from "@/sections/stats-stack";

type Section = HeroSplitProps &
  ProcessLinearProps &
  StatsStackProps &
  FAQListProps &
  CalloutSplitProps;

// A JSON import types every string as plain string, so the switch checks "type".
// UnknownKeys rejects a field no section has, plain assignment lets it through.
type Keys<T> = T extends unknown ? keyof T : never;
type UnknownKeys = Exclude<
  Keys<(typeof landing.sections)[number]>,
  keyof Section | "type"
>;

const sections: (Section & { type: string } & Record<UnknownKeys, never>)[] =
  landing.sections;

export const metadata: Metadata = landing.metadata;

export default function Home() {
  return sections.map((section, index) => {
    switch (section.type) {
      case "hero-split":
        return <HeroSplit key={index} {...section} />;
      case "process-linear":
        return <ProcessLinear key={index} {...section} />;
      case "stats-stack":
        return <StatsStack key={index} {...section} />;
      case "faq-list":
        return <FAQList key={index} {...section} />;
      case "callout-split":
        return <CalloutSplit key={index} {...section} />;
      default:
        throw new Error(`Unknown section type "${section.type}" in content/landing.json`);
    }
  });
}
