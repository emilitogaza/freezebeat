import { Music } from "lucide-react";
import { Container } from "@/components/layout/container";
import { cardTheme, Section } from "@/components/layout/section";
import { SectionIntro } from "@/components/section-intro";
import { cn, hasSectionIntroContent, type SectionIntroFields } from "@/lib/utils";

type Song = { title: string; style: string };

export type StatsStackProps = SectionIntroFields & {
  songs?: Song[];
  stats?: { number: string; description: string; chips?: string[] }[];
  credit?: string;
};

function SongRow({ songs, reverse = false }: { songs: Song[]; reverse?: boolean }) {
  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {songs.map((song) => (
        <li
          key={song.title}
          className={cn(
            "flex shrink-0 items-center gap-3 rounded-6 py-3 pr-6 pl-3 md:rounded-8 md:py-4 md:pr-8",
            reverse ? "bg-brand text-brand-ink" : "bg-fill-raised text-ink"
          )}
        >
          <span
            className={cn(
              "flex size-10 items-center justify-center rounded-4 md:size-12 md:rounded-5",
              reverse ? "bg-fill-raised text-ink" : "bg-brand text-brand-ink"
            )}
          >
            <Music className="icon-5 icon-bold" />
          </span>
          <span className="whitespace-nowrap font-[750] text-xl tracking-[-0.02em] md:text-3xl">
            {song.title}
          </span>
          <span className="whitespace-nowrap font-[500] text-sm md:text-base">
            {song.style}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "flex w-max animate-marquee-x-slow motion-reduce:animate-none",
        reverse && "[animation-direction:reverse]"
      )}
    >
      {list(false)}
      {list(true)}
    </div>
  );
}

export function StatsStack(props: StatsStackProps) {
  const { overline, title, description, buttons, songs, stats, credit } = props;
  const all = songs ?? [];
  const half = Math.ceil(all.length / 2);

  return (
    <Section
      data-slice-type="stats"
      data-slice-variation="stack"
      className="overflow-hidden"
    >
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
      </Container>

      {all.length > 0 && (
        <div className="mt-10 flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] md:mt-14">
          <SongRow songs={all.slice(0, half)} />
          <SongRow songs={all.slice(half)} reverse />
        </div>
      )}

      <Container>
        {(stats ?? []).length > 0 && (
          <div className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-3 lg:gap-4">
            {(stats ?? []).map((stat, index) => (
              <div
                key={stat.number}
                className={cn(
                  "flex flex-col gap-3 rounded-7 p-6 md:p-8",
                  cardTheme(index % 2 ? "Brand" : "Base")
                )}
              >
                <span className="font-[800] text-7xl leading-[0.9] tracking-[-0.05em] lg:text-6xl xl:text-7xl 2xl:text-8xl">
                  {stat.number}
                </span>
                <span className="font-[650] text-xl">{stat.description}</span>
                {stat.chips?.length ? (
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {stat.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-3 bg-fill px-3 py-1 font-[600] text-sm"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        )}
        {credit && (
          <p className="mx-auto mt-6 max-w-2xl text-balance text-center text-ink-dim text-sm md:mt-8">
            {credit}
          </p>
        )}
      </Container>
    </Section>
  );
}
