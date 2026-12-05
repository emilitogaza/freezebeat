import { Play } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { cardTheme, Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/section-intro";
import { ShaderBackdrop } from "@/components/shader-backdrop";
import { cn, type SectionIntroFields } from "@/lib/utils";

export type CalloutSplitProps = SectionIntroFields & {
  section_theme?: string;
  animate_background?: boolean;
};

export function CalloutSplit({
  overline,
  title,
  description,
  buttons,
  section_theme,
  animate_background,
}: CalloutSplitProps) {
  return (
    <Section
      data-slice-type="callout"
      data-slice-variation="split"
      className="py-0 md:py-0 lg:py-0"
    >
      <div
        className={cn(
          "relative isolate overflow-hidden py-16 md:py-24 lg:py-28",
          cardTheme(section_theme)
        )}
      >
        {animate_background && <ShaderBackdrop theme={section_theme} />}
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <SectionIntro
            overline={overline}
            overlineClassName="bg-fill"
            title={title}
            description={description}
            align="left"
            textBalance
            className="[&_p]:text-lg md:[&_p]:text-xl"
            animate
          />
          {buttons?.length ? (
            <div className="flex flex-wrap justify-center gap-6">
              {buttons.map((button) => (
                <Link
                  key={button.href}
                  href={button.href}
                  className="flex size-60 flex-col items-center justify-center gap-2 rounded-16 bg-fill text-ink ring-14 ring-fill/30 transition-transform duration-300 ease-spring-bounce hover:scale-105 active:scale-95 motion-reduce:transition-none md:size-72"
                >
                  <Play className="icon-14 fill-current md:icon-16" />
                  <span className="font-[800] text-2xl tracking-[-0.02em] md:text-3xl">
                    {button.label}
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </Container>
      </div>
    </Section>
  );
}
