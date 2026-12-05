import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/button";
import { type IconName, iconMap } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Overline } from "@/components/overline";
import { PhoneMockup } from "@/components/phone-mockup";
import type { SectionIntroFields } from "@/lib/utils";

export type HeroSplitProps = SectionIntroFields & {
  highlight?: string;
  facts?: { icon: string; text: string }[];
};

const enter = (delay: number) => ({ animationDelay: `${delay}ms` });

export function HeroSplit({
  overline,
  title = "",
  highlight,
  description,
  buttons,
  facts,
}: HeroSplitProps) {
  const at = highlight ? title.indexOf(highlight) : -1;

  return (
    <Section
      data-slice-type="hero"
      data-slice-variation="split"
      className="overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16 lg:pt-40 lg:pb-24"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 xl:gap-20">
        <div className="flex flex-col items-start gap-6 md:gap-8">
          {overline && (
            <Overline className="max-w-full animate-fade-up bg-fill-raised">
              <span className="min-w-0 truncate">{overline}</span>
            </Overline>
          )}

          <h1
            className="animate-fade-up text-balance text-[3.25rem] leading-[0.92] sm:text-7xl lg:text-8xl 2xl:text-9xl"
            style={enter(80)}
          >
            {at < 0 ? (
              title
            ) : (
              <>
                {title.slice(0, at)}
                <span className="-rotate-2 inline-block rounded-5 bg-brand px-[0.22em] pb-[0.06em] text-brand-ink">
                  {highlight}
                </span>
                {title.slice(at + (highlight?.length ?? 0))}
              </>
            )}
          </h1>

          {description?.length ? (
            <div
              className="flex max-w-xl animate-fade-up flex-col gap-3 text-pretty text-ink-dim text-lg leading-[1.45] md:text-xl"
              style={enter(200)}
            >
              {[description].flat().map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ) : null}

          {buttons?.length ? (
            <div
              className="flex w-full animate-fade-up flex-col gap-3 sm:w-auto sm:flex-row"
              style={enter(300)}
            >
              {buttons.map((button) => (
                <Button key={button.href} size="lg" asChild>
                  <Link href={button.href}>
                    {button.label}
                    <ArrowRight className="icon-5 icon-bold" />
                  </Link>
                </Button>
              ))}
            </div>
          ) : null}

          {facts?.length ? (
            <ul className="flex animate-fade-up flex-wrap gap-2" style={enter(400)}>
              {facts.map((fact) => {
                const Icon = iconMap[fact.icon as IconName];
                return (
                  <li key={fact.text}>
                    <Overline className="h-9 bg-fill-raised px-3.5 text-sm [&>svg]:icon-4">
                      {Icon && <Icon />}
                      {fact.text}
                    </Overline>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <div className="relative isolate flex justify-center py-6 lg:py-0">
          <div className="-z-10 -translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 aspect-square w-[118%] rounded-16 bg-fill-raised" />
          <PhoneMockup className="rotate-2" />
        </div>
      </Container>
    </Section>
  );
}
