import { type IconName, iconMap } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { cardTheme, Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/section-intro";
import { cn, hasSectionIntroContent, type SectionIntroFields } from "@/lib/utils";

export type ProcessLinearProps = SectionIntroFields & {
  step?: { icon: string; title: string; description: string }[];
};

export function ProcessLinear(props: ProcessLinearProps) {
  const { overline, title, description, buttons, step } = props;
  const steps = step ?? [];

  return (
    <Section data-slice-type="process" data-slice-variation="linear">
      <Container>
        {hasSectionIntroContent(props) && (
          <SectionIntro
            overline={overline}
            overlineClassName="bg-fill-raised"
            title={title}
            description={description}
            buttons={buttons}
            textBalance
          />
        )}
        {steps.length > 0 && (
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 lg:mt-20 lg:grid-cols-4 lg:gap-4 lg:pb-14">
            {steps.map((item, index) => {
              const Icon = iconMap[item.icon as IconName];
              return (
                <li
                  key={item.title}
                  className={cn(
                    "flex min-h-80 flex-col gap-10 rounded-7 p-6 md:p-8 lg:min-h-104",
                    cardTheme(index % 2 ? "Brand" : "Base"),
                    index % 2 && "lg:translate-y-14"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-[800] text-9xl leading-[0.75] tracking-[-0.06em] lg:text-10xl">
                      {index + 1}
                    </span>
                    {Icon && (
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-6 bg-fill">
                        <Icon className="icon-6 icon-bold" />
                      </span>
                    )}
                  </div>
                  <div className="mt-auto flex flex-col gap-2">
                    <h3 className="text-balance text-3xl leading-[1.05]">{item.title}</h3>
                    <p className="text-pretty text-ink-dim text-lg leading-[1.4]">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </Container>
    </Section>
  );
}
